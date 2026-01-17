const express = require('express');
const router = express.Router();
const {
    getMyNotifications,
    markAsRead,
    clearAllNotifications
} = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
    .get(getMyNotifications)
    .delete(clearAllNotifications);

router.put('/:id/read', markAsRead);

module.exports = router;
