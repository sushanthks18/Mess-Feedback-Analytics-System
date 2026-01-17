const express = require('express');
const {
    getAllFeedback,
    getFeedbackDetails,
    replyToFeedback,
    updateFeedbackStatus
} = require('../controllers/ownerFeedbackController');
const { protect, owner } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(owner);

router.get('/feedback', getAllFeedback);
router.get('/feedback/:id', getFeedbackDetails);
router.post('/feedback/:id/reply', replyToFeedback);
router.put('/feedback/:id/status', updateFeedbackStatus);

module.exports = router;
