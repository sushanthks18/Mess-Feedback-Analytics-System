const asyncHandler = require('express-async-handler');
const WeeklyMenu = require('../models/WeeklyMenu');

// @desc    Get the current active weekly menu
// @route   GET /api/weekly-menu
// @access  Public (Student/Owner)
const getWeeklyMenu = asyncHandler(async (req, res) => {
    // Find the most recent active menu
    const menu = await WeeklyMenu.findOne({ isActive: true }).sort({ createdAt: -1 });

    if (menu) {
        res.json(menu);
    } else {
        // Return an empty structure if no menu exists
        res.json({
            schedule: [
                { day: 'Monday', breakfast: '', lunch: '', snacks: '', dinner: '' },
                { day: 'Tuesday', breakfast: '', lunch: '', snacks: '', dinner: '' },
                { day: 'Wednesday', breakfast: '', lunch: '', snacks: '', dinner: '' },
                { day: 'Thursday', breakfast: '', lunch: '', snacks: '', dinner: '' },
                { day: 'Friday', breakfast: '', lunch: '', snacks: '', dinner: '' },
                { day: 'Saturday', breakfast: '', lunch: '', snacks: '', dinner: '' },
                { day: 'Sunday', breakfast: '', lunch: '', snacks: '', dinner: '' },
            ]
        });
    }
});

// @desc    Update or Create Weekly Menu
// @route   POST /api/weekly-menu
// @access  Private (Owner)
const updateWeeklyMenu = asyncHandler(async (req, res) => {
    const { schedule, weekStartDate } = req.body;

    // Deactivate all old menus
    await WeeklyMenu.updateMany({}, { isActive: false });

    const menu = await WeeklyMenu.create({
        weekStartDate: weekStartDate || new Date(),
        schedule,
        isActive: true
    });

    res.status(201).json(menu);
});

module.exports = {
    getWeeklyMenu,
    updateWeeklyMenu
};
