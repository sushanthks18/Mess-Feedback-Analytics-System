const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['student', 'owner'],
            required: true,
        },
        avatar: {
            type: String,
        },
        rollNumber: {
            type: String,
            required: function () { return this.role === 'student'; },
        },
        hostelName: {
            type: String,
            required: function () { return this.role === 'student'; },
        },
        phoneNumber: {
            type: String,
        },
        joinedDate: {
            type: Date,
            default: Date.now,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        points: {
            type: Number,
            default: 0,
            min: 0
        },
        totalFeedbackSubmitted: {
            type: Number,
            default: 0
        },
    },
    {
        timestamps: true,
    }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// REMOVED PRE-SAVE HOOK DUE TO PERSISTENT BUG
// Password hashing is now done manually in controllers (registerUser, etc.)
// userSchema.pre('save', async function (next) {
//     if (!this.isModified('password')) {
//         return next();
//     }
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
// });

// Remove cached model if it exists (for hot reload issues)
delete mongoose.connection.models['User'];

const User = mongoose.model('User', userSchema);

module.exports = User;
