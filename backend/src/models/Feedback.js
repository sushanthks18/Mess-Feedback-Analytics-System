const mongoose = require('mongoose');

const feedbackSchema = mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        mealType: {
            type: String,
            required: true,
            enum: ['breakfast', 'lunch', 'dinner'],
        },
        date: {
            type: Date,
            required: true,
            default: Date.now,
        },
        items: [
            {
                menuItem: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'MenuItem',
                    required: true,
                },
                rating: {
                    type: Number,
                    required: true,
                    min: 1,
                    max: 5,
                },
                comment: {
                    type: String,
                    maxLength: 200,
                },
            },
        ],
        overallRating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        generalComment: {
            type: String,
            maxLength: 500,
        },
        photos: [
            {
                type: String,
            },
        ],
        replies: [
            {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'User',
                    required: true
                },
                text: {
                    type: String,
                    required: true
                },
                createdAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ],
        timestamp: {
            type: Date,
            default: Date.now,
        },
        isAnonymous: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Limit photos array length to 3
feedbackSchema.path('photos').validate(function (val) {
    return val.length <= 3;
}, 'You can upload a maximum of 3 photos');

const Feedback = mongoose.model('Feedback', feedbackSchema);

module.exports = Feedback;
