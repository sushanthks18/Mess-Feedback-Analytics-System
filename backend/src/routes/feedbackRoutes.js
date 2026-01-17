const express = require('express');
const {
    getMyFeedback,
    getAllFeedback,
    getFeedbackById,
    createFeedback,
    updateFeedback,
    deleteFeedback,
    uploadFeedbackPhoto,
    replyToFeedback
} = require('../controllers/feedbackController');
const { protect, student, owner } = require('../middleware/authMiddleware');

const router = express.Router();

// Get all feedback (Owner) or Create feedback (Student)
router.route('/')
    .get(protect, owner, getAllFeedback)
    .post(protect, student, createFeedback);

// Get user specific feedback
router.get('/my-feedback', protect, getMyFeedback);
router.get('/all', protect, owner, getAllFeedback);

const { upload } = require('../config/cloudinary');

router.post('/upload-photo', protect, student, upload.single('photo'), uploadFeedbackPhoto);
router.post('/:id/reply', protect, replyToFeedback);

router.route('/:id')
    .get(protect, getFeedbackById)
    .put(protect, student, updateFeedback)
    .delete(protect, student, deleteFeedback);

module.exports = router;
