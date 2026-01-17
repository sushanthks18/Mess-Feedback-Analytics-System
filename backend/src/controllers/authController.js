const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password, rollNumber, hostelName } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // MANUALLY hash password to bypass pre-save hook bug
    const bcrypt = require('bcrypt');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user (Force role to be 'student' for public registration)
    // Pass the already-hashed password to avoid triggering the hook
    const user = new User({
        name,
        email,
        password: hashedPassword, // Already hashed!
        role: 'student',
        rollNumber,
        hostelName
    });

    // Save without triggering password hash (since it's already hashed)
    await user.save({ validateBeforeSave: true });

    if (user) {
        // Set cookie
        const token = generateToken(user._id);
        res.cookie('jwt', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            points: user.points || 0,
            totalFeedbackSubmitted: user.totalFeedbackSubmitted || 0,
            token: token
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {


        // Set cookie
        const token = generateToken(user._id);
        res.cookie('jwt', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            points: user.points || 0,
            totalFeedbackSubmitted: user.totalFeedbackSubmitted || 0,
            token: token
        });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = asyncHandler(async (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({ message: 'Logged out successfully' });
});

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
    const user = {
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        avatar: req.user.avatar,
        points: req.user.points || 0,
        totalFeedbackSubmitted: req.user.totalFeedbackSubmitted || 0,
        rollNumber: req.user.rollNumber,
        hostelName: req.user.hostelName,
    };
    res.status(200).json(user);
});

// Placeholders for now
const updateProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        // user.email = req.body.email || user.email; // Usually don't allow email update easily

        if (req.body.password) {
            user.password = req.body.password;
        }

        // Student fields
        if (req.body.rollNumber) {
            user.rollNumber = req.body.rollNumber;
        }
        if (req.body.hostelName) {
            user.hostelName = req.body.hostelName;
        }

        // Owner fields can be added here if needed

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            rollNumber: updatedUser.rollNumber,
            hostelName: updatedUser.hostelName,
            avatar: updatedUser.avatar,
            token: generateToken(updatedUser._id) // Optional: issue new token
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

const forgotPassword = asyncHandler(async (req, res) => res.json({ message: "Forgot Password" }));
const resetPassword = asyncHandler(async (req, res) => res.json({ message: "Reset Password" }));

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getMe,
    updateProfile,
    forgotPassword,
    resetPassword
};
