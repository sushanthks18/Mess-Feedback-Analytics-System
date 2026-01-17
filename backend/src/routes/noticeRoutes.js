const express = require('express');
const router = express.Router();
const {
    createNotice,
    getAllNotices,
    getActiveNotices,
    markNoticeRead,
    updateNotice,
    deleteNotice,
    getNoticeAnalytics
} = require('../controllers/noticeController');
const { protect, owner, student } = require('../middleware/authMiddleware');

// Student routes
router.get('/active', protect, getActiveNotices);
router.patch('/:id/mark-read', protect, markNoticeRead);

// Owner routes
router.route('/')
    .post(protect, owner, createNotice)
    .get(protect, owner, getAllNotices);

router.route('/:id')
    .put(protect, owner, updateNotice)
    .delete(protect, owner, deleteNotice);

router.get('/:id/analytics', protect, owner, getNoticeAnalytics);

module.exports = router;
