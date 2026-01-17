const mongoose = require('mongoose');

const daySchema = new mongoose.Schema({
    day: {
        type: String,
        required: true,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    breakfast: { type: String, default: '' },
    lunch: { type: String, default: '' },
    snacks: { type: String, default: '' },
    dinner: { type: String, default: '' }
});

const weeklyMenuSchema = new mongoose.Schema({
    weekStartDate: {
        type: Date,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    schedule: [daySchema]
}, {
    timestamps: true
});

const WeeklyMenu = mongoose.model('WeeklyMenu', weeklyMenuSchema);

module.exports = WeeklyMenu;
