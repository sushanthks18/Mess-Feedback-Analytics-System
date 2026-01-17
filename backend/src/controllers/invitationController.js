const asyncHandler = require('express-async-handler');
const Invitation = require('../models/Invitation');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const { sendInvitationEmail } = require('../services/emailService');

// @desc    Send invitation to a new owner
// @route   POST /api/invitations/send
// @access  Private/Super Admin or Owner
const sendInvitation = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        res.status(400);
        throw new Error('Email is required');
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        res.status(400);
        throw new Error('User with this email already exists');
    }

    // Check if invitation already exists and is still valid
    const existingInvitation = await Invitation.findOne({ email, isUsed: false });
    if (existingInvitation && existingInvitation.isValid()) {
        res.status(400);
        throw new Error('An active invitation already exists for this email');
    }

    // Delete old/expired invitations for this email
    await Invitation.deleteMany({ email });

    // Create new invitation
    const invitation = new Invitation({
        email,
        role: 'owner',
        invitedBy: req.user._id
    });

    invitation.generateToken();
    await invitation.save();

    // Send email
    try {
        await sendInvitationEmail({
            email,
            token: invitation.token,
            inviterName: req.user.name
        });

        res.status(201).json({
            message: 'Invitation sent successfully',
            email: invitation.email,
            expiresAt: invitation.expiresAt
        });
    } catch (error) {
        // If email fails, delete the invitation
        await invitation.deleteOne();
        res.status(500);
        throw new Error('Failed to send invitation email. Please try again.');
    }
});

// @desc    Verify invitation token
// @route   GET /api/invitations/verify/:token
// @access  Public
const verifyInvitation = asyncHandler(async (req, res) => {
    const { token } = req.params;

    const invitation = await Invitation.findOne({ token });

    if (!invitation) {
        res.status(404);
        throw new Error('Invalid invitation token');
    }

    if (!invitation.isValid()) {
        res.status(400);
        throw new Error('Invitation has expired or already been used');
    }

    res.json({
        email: invitation.email,
        role: invitation.role,
        expiresAt: invitation.expiresAt
    });
});

// @desc    Accept invitation and create account
// @route   POST /api/invitations/accept
// @access  Public
const acceptInvitation = asyncHandler(async (req, res) => {
    const { token, name, password } = req.body;

    if (!token || !name || !password) {
        res.status(400);
        throw new Error('Token, name, and password are required');
    }

    const invitation = await Invitation.findOne({ token });

    if (!invitation) {
        res.status(404);
        throw new Error('Invalid invitation token');
    }

    if (!invitation.isValid()) {
        res.status(400);
        throw new Error('Invitation has expired or already been used');
    }

    // Check if user already exists (shouldn't happen, but safety check)
    const existingUser = await User.findOne({ email: invitation.email });
    if (existingUser) {
        res.status(400);
        throw new Error('User already exists');
    }



    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        name,
        email: invitation.email,
        password: hashedPassword,
        role: invitation.role
    });

    // Mark invitation as used
    invitation.isUsed = true;
    invitation.usedAt = new Date();
    await invitation.save();

    // Generate token for immediate login
    const jwt = require('jsonwebtoken');
    const authToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    });

    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: authToken,
        message: 'Account created successfully'
    });
});

// @desc    Get all pending invitations (for admin)
// @route   GET /api/invitations
// @access  Private/Owner
const getInvitations = asyncHandler(async (req, res) => {
    const invitations = await Invitation.find({ isUsed: false })
        .populate('invitedBy', 'name email')
        .sort({ createdAt: -1 });

    res.json(invitations);
});

// @desc    Delete/cancel invitation
// @route   DELETE /api/invitations/:id
// @access  Private/Owner
const deleteInvitation = asyncHandler(async (req, res) => {
    const invitation = await Invitation.findById(req.params.id);

    if (!invitation) {
        res.status(404);
        throw new Error('Invitation not found');
    }

    await invitation.deleteOne();
    res.json({ message: 'Invitation cancelled' });
});

module.exports = {
    sendInvitation,
    verifyInvitation,
    acceptInvitation,
    getInvitations,
    deleteInvitation
};
