const asyncHandler = require('express-async-handler');
const Notice = require('../models/Notice');
const User = require('../models/User');

// @desc    Create new notice
// @route   POST /api/notices
// @access  Private/Owner
const createNotice = asyncHandler(async (req, res) => {
    const { title, message, type, priority, startDate, endDate } = req.body;

    // Validation
    if (!title || !message) {
        res.status(400);
        throw new Error('Title and message are required');
    }

    const notice = await Notice.create({
        title,
        message,
        type: type || 'info',
        priority: priority || 'medium',
        createdBy: req.user._id,
        startDate: startDate || new Date(),
        endDate: endDate || null,
        isActive: true
    });

    res.status(201).json({
        success: true,
        message: 'Notice created successfully',
        notice
    });
});

// @desc    Get all notices (Owner view)
// @route   GET /api/notices
// @access  Private/Owner
const getAllNotices = asyncHandler(async (req, res) => {
    const notices = await Notice.find()
        .sort({ createdAt: -1 })
        .populate('createdBy', 'name');

    res.json(notices);
});

// @desc    Get active notices for students
// @route   GET /api/notices/active
// @access  Private/Student
const getActiveNotices = asyncHandler(async (req, res) => {
    const studentId = req.user._id;
    const currentDate = new Date();

    const notices = await Notice.find({
        isActive: true,
        startDate: { $lte: currentDate },
        $or: [
            { endDate: null },
            { endDate: { $gte: currentDate } }
        ],
        viewedBy: { $ne: studentId } // Not already dismissed
    })
        .sort({ priority: -1, createdAt: -1 }) // High priority first, then newest
        .populate('createdBy', 'name')
        .limit(10);

    res.json({ success: true, notices });
});

// @desc    Mark notice as read/dismissed
// @route   PATCH /api/notices/:id/mark-read
// @access  Private/Student
const markNoticeRead = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const studentId = req.user._id;

    await Notice.findByIdAndUpdate(id, {
        $addToSet: { viewedBy: studentId }
    });

    res.json({ success: true, message: 'Notice marked as read' });
});

// @desc    Update notice
// @route   PUT /api/notices/:id
// @access  Private/Owner
const updateNotice = asyncHandler(async (req, res) => {
    const notice = await Notice.findById(req.params.id);

    if (!notice) {
        res.status(404);
        throw new Error('Notice not found');
    }

    const updatedNotice = await Notice.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json({ success: true, notice: updatedNotice });
});

// @desc    Delete notice
// @route   DELETE /api/notices/:id
// @access  Private/Owner
const deleteNotice = asyncHandler(async (req, res) => {
    const notice = await Notice.findById(req.params.id);

    if (!notice) {
        res.status(404);
        throw new Error('Notice not found');
    }

    await notice.remove();
    res.json({ success: true, message: 'Notice deleted successfully' });
});

// @desc    Get notice analytics
// @route   GET /api/notices/:id/analytics
// @access  Private/Owner
const getNoticeAnalytics = asyncHandler(async (req, res) => {
    const notice = await Notice.findById(req.params.id)
        .populate('viewedBy', 'name email rollNumber')
        .populate('createdBy', 'name');

    if (!notice) {
        res.status(404);
        throw new Error('Notice not found');
    }

    const totalStudents = await User.countDocuments({ role: 'student' });
    const viewCount = notice.viewedBy.length;
    const viewPercentage = totalStudents > 0 ? ((viewCount / totalStudents) * 100).toFixed(1) : 0;

    res.json({
        success: true,
        analytics: {
            notice,
            totalStudents,
            viewCount,
            notViewedCount: Math.max(0, totalStudents - viewCount),
            viewPercentage
        }
    });
});

module.exports = {
    createNotice,
    getAllNotices,
    getActiveNotices,
    markNoticeRead,
    updateNotice,
    deleteNotice,
    getNoticeAnalytics
};
