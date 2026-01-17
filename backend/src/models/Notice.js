const mongoose = require('mongoose');

const noticeSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please add a notice title'],
            trim: true,
            maxlength: [100, 'Title cannot be more than 100 characters']
        },
        message: {
            type: String,
            required: [true, 'Please add a message'],
            maxlength: [500, 'Message cannot be more than 500 characters']
        },
        type: {
            type: String,
            enum: ['info', 'warning', 'urgent', 'success'],
            default: 'info'
        },
        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium'
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        },
        startDate: {
            type: Date,
            default: Date.now
        },
        endDate: {
            type: Date
        },
        viewedBy: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }]
    },
    {
        timestamps: true
    }
);

// Indexes for faster queries
noticeSchema.index({ isActive: 1, startDate: 1, endDate: 1 });
noticeSchema.index({ createdBy: 1 });

module.exports = mongoose.model('Notice', noticeSchema);
