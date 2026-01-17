const asyncHandler = require('express-async-handler');
const Feedback = require('../models/Feedback');
const MenuItem = require('../models/MenuItem');
const Notification = require('../models/Notification');
const User = require('../models/User');

// @desc    Get my feedbacks
// @route   GET /api/feedback/my-feedback
// @access  Private
const getMyFeedback = asyncHandler(async (req, res) => {
    const feedbacks = await Feedback.find({ student: req.user._id })
        .populate('items.menuItem', 'name category')
        .populate('replies.user', 'name role')
        .sort({ createdAt: -1 });

    res.status(200).json(feedbacks);
});

// @desc    Get all feedbacks
// @route   GET /api/feedback
// @access  Private (Owner)
const getAllFeedback = asyncHandler(async (req, res) => {
    const feedbacks = await Feedback.find({})
        .populate('items.menuItem', 'name category')
        .populate('student', 'name email avatar')
        .populate('replies.user', 'name role')
        .sort({ date: -1 });

    res.status(200).json(feedbacks);
});

// @desc    Get feedback by ID
// @route   GET /api/feedback/:id
// @access  Private
const getFeedbackById = asyncHandler(async (req, res) => {
    const feedback = await Feedback.findById(req.params.id)
        .populate('items.menuItem', 'name category')
        .populate('student', 'name email');

    if (!feedback) {
        res.status(404);
        throw new Error('Feedback not found');
    }

    // Check if user owns this feedback or is an owner
    if (feedback.student._id.toString() !== req.user._id.toString() && req.user.role !== 'owner') {
        res.status(403);
        throw new Error('Not authorized to view this feedback');
    }

    res.status(200).json(feedback);
});

// @desc    Create new feedback
// @route   POST /api/feedback
// @access  Private (Student)
const createFeedback = asyncHandler(async (req, res) => {
    const { mealType, items, overallRating, generalComment, photos, isAnonymous } = req.body;

    // Validate required fields
    if (!mealType || !items || !overallRating) {
        res.status(400);
        throw new Error('Please provide mealType, items, and overallRating');
    }

    // Create feedback
    const feedback = await Feedback.create({
        student: req.user._id,
        mealType: mealType.toLowerCase(),
        items, // Expecting [{ menuItem, rating, comment }]
        overallRating,
        generalComment,
        photos: photos || [],
        isAnonymous: isAnonymous || false,
        date: new Date()
    });

    // Update ratings for each menu item
    if (items && items.length > 0) {
        for (const item of items) {
            if (item.menuItem && item.rating) {
                const menuItem = await MenuItem.findById(item.menuItem);
                if (menuItem) {
                    // Update running average
                    const total = menuItem.totalRatings || 0;
                    const oldAvg = menuItem.averageRating || 0;
                    const newTotal = total + 1;
                    const newAvg = ((oldAvg * total) + Number(item.rating)) / newTotal;

                    menuItem.averageRating = newAvg;
                    menuItem.totalRatings = newTotal;
                    await menuItem.save();
                }
            }
        }
    }

    // Notify Owners
    const owners = await User.find({ role: 'owner' });
    if (owners.length > 0) {
        const notifications = owners.map(owner => ({
            recipient: owner._id,
            title: 'New Feedback Received',
            message: `A student submitted feedback for ${mealType}. Rating: ${overallRating}/5.`,
            type: 'info',
            relatedId: feedback._id
        }));
        await Notification.insertMany(notifications);
    }

    // Award points to student
    try {
        const POINTS_PER_FEEDBACK = 10;
        const student = await User.findById(req.user._id);
        if (student) {
            student.points = (student.points || 0) + POINTS_PER_FEEDBACK;
            student.totalFeedbackSubmitted = (student.totalFeedbackSubmitted || 0) + 1;
            await student.save();
        }

        const populatedFeedback = await Feedback.findById(feedback._id)
            .populate('items.menuItem', 'name category');

        res.status(201).json({
            feedback: populatedFeedback,
            pointsEarned: POINTS_PER_FEEDBACK,
            totalPoints: student?.points || POINTS_PER_FEEDBACK,
            totalFeedbackSubmitted: student?.totalFeedbackSubmitted || 1
        });
    } catch (pointsError) {
        console.error('Error awarding points:', pointsError);
        // Still return feedback even if points fail
        const populatedFeedback = await Feedback.findById(feedback._id)
            .populate('items.menuItem', 'name category');

        res.status(201).json({
            feedback: populatedFeedback,
            pointsEarned: 0,
            totalPoints: 0
        });
    }
});

// @desc    Reply to feedback
// @route   POST /api/feedback/:id/reply
// @access  Private (Owner/Student)
const replyToFeedback = asyncHandler(async (req, res) => {
    const { text } = req.body;
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
        res.status(404);
        throw new Error('Feedback not found');
    }

    // Allow owner or the student who created the feedback to reply
    if (req.user.role !== 'owner' && feedback.student.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to reply to this feedback');
    }

    const reply = {
        user: req.user._id,
        text,
        createdAt: new Date()
    };

    feedback.replies.push(reply);
    await feedback.save();

    // Create Notification
    if (req.user.role === 'owner') {
        // Notify Student
        await Notification.create({
            recipient: feedback.student,
            title: 'New Reply on Feedback',
            message: `Mess Owner replied: "${text.substring(0, 50)}${text.length > 50 ? '...' : ''}"`,
            type: 'info',
            relatedId: feedback._id
        });
    } else {
        // Notify Owners (Student replied)
        const owners = await User.find({ role: 'owner' });
        if (owners.length > 0) {
            const notifications = owners.map(owner => ({
                recipient: owner._id,
                title: 'New Reply from Student',
                message: `Student replied: "${text.substring(0, 50)}${text.length > 50 ? '...' : ''}"`,
                type: 'info',
                relatedId: feedback._id
            }));
            await Notification.insertMany(notifications);
        }
    }

    const updatedFeedback = await Feedback.findById(req.params.id)
        .populate('items.menuItem', 'name category')
        .populate('student', 'name email avatar')
        .populate('replies.user', 'name role');

    res.status(200).json(updatedFeedback);
});

// @desc    Update feedback
// @route   PUT /api/feedback/:id
// @access  Private (Student - own feedback only)
const updateFeedback = asyncHandler(async (req, res) => {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
        res.status(404);
        throw new Error('Feedback not found');
    }

    // Check ownership
    if (feedback.student.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to update this feedback');
    }

    // Update fields
    const { items, overallRating, generalComment, photos, isAnonymous } = req.body;

    if (items) feedback.items = items;
    if (overallRating) feedback.overallRating = overallRating;
    if (generalComment !== undefined) feedback.generalComment = generalComment;
    if (photos) feedback.photos = photos;
    if (isAnonymous !== undefined) feedback.isAnonymous = isAnonymous;

    const updatedFeedback = await feedback.save();
    const populatedFeedback = await Feedback.findById(updatedFeedback._id)
        .populate('items.menuItem', 'name category');

    res.status(200).json(populatedFeedback);
});

// @desc    Delete feedback
// @route   DELETE /api/feedback/:id
// @access  Private (Student - own feedback only)
const deleteFeedback = asyncHandler(async (req, res) => {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
        res.status(404);
        throw new Error('Feedback not found');
    }

    // Check ownership
    if (feedback.student.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to delete this feedback');
    }

    await feedback.deleteOne();

    res.status(200).json({ message: 'Feedback deleted successfully' });
});

// @desc    Upload photo
// @route   POST /api/feedback/upload-photo
// @access  Private
const uploadFeedbackPhoto = asyncHandler(async (req, res) => {
    if (!req.file) {
        res.status(400);
        throw new Error('No image file uploaded');
    }

    res.status(200).json({
        url: req.file.path,
        message: 'Photo uploaded successfully'
    });
});



module.exports = {
    getMyFeedback,
    getAllFeedback,
    getFeedbackById,
    createFeedback,
    updateFeedback,
    deleteFeedback,
    uploadFeedbackPhoto,
    replyToFeedback
};
