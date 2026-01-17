const mongoose = require('mongoose');

const menuItemSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
        },
        category: {
            type: String,
            enum: ['main', 'side', 'beverage', 'dessert'],
            required: true,
        },
        isVeg: {
            type: Boolean,
            required: true,
        },
        imageUrl: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        availableFor: [
            {
                type: String,
                enum: ['breakfast', 'lunch', 'dinner'],
            },
        ],
        isActive: {
            type: Boolean,
            default: true,
        },
        averageRating: {
            type: Number,
            default: 0,
        },
        totalRatings: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const MenuItem = mongoose.model('MenuItem', menuItemSchema);

module.exports = MenuItem;
