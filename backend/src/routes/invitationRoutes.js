const express = require('express');
const router = express.Router();
const {
    sendInvitation,
    verifyInvitation,
    acceptInvitation,
    getInvitations,
    deleteInvitation
} = require('../controllers/invitationController');
const { protect, owner } = require('../middleware/authMiddleware');

// Public routes
router.get('/verify/:token', verifyInvitation);
router.post('/accept', acceptInvitation);

// Protected routes (Owner only)
router.use(protect);
router.use(owner);

router.post('/send', sendInvitation);
router.get('/', getInvitations);
router.delete('/:id', deleteInvitation);

module.exports = router;
