const mongoose = require('mongoose');
const crypto = require('crypto');

const invitationSchema = mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ['owner'],
        default: 'owner'
    },
    token: {
        type: String,
        required: true,
        unique: true
    },
    invitedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    },
    isUsed: {
        type: Boolean,
        default: false
    },
    usedAt: {
        type: Date
    }
}, {
    timestamps: true
});

// Generate invitation token
invitationSchema.methods.generateToken = function () {
    this.token = crypto.randomBytes(32).toString('hex');
    return this.token;
};

// Check if invitation is valid
invitationSchema.methods.isValid = function () {
    return !this.isUsed && new Date() < this.expiresAt;
};

module.exports = mongoose.model('Invitation', invitationSchema);
