const asyncHandler = require('express-async-handler');
const MenuItem = require('../models/MenuItem');

// @desc    Get scheduled meals for the week
// @route   GET /api/meals
// @access  Public
const getScheduledMeals = asyncHandler(async (req, res) => {
    // Return all menu items grouped by meal type
    const menuItems = await MenuItem.find({ isActive: true });

    // Group by meal type
    const groupedMeals = {
        breakfast: menuItems.filter(item => item.availableFor && item.availableFor.includes('breakfast')),
        lunch: menuItems.filter(item => item.availableFor && item.availableFor.includes('lunch')),
        dinner: menuItems.filter(item => item.availableFor && item.availableFor.includes('dinner'))
    };

    res.json(groupedMeals);
});

// @desc    Get meals for a specific date
// @route   GET /api/meals/:date
// @access  Public
const WeeklyMenu = require('../models/WeeklyMenu');

// @desc    Get meals for a specific date
// @route   GET /api/meals/:date
// @access  Public
const getDailyMeals = asyncHandler(async (req, res) => {
    const { date } = req.params;
    const dateObj = new Date(date);
    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' }); // e.g., 'Monday'

    // Fetch active weekly menu
    const weeklyMenu = await WeeklyMenu.findOne({ isActive: true }).sort({ createdAt: -1 });

    if (weeklyMenu && weeklyMenu.schedule) {
        const daySchedule = weeklyMenu.schedule.find(s => s.day === dayName);

        if (daySchedule) {
            // Helper to convert string "Item1, Item2" to [{name: "Item1"}, {name: "Item2"}]
            const parseItems = (str) => {
                if (!str) return [];
                return str.split(',').map(s => ({ name: s.trim() }));
            };

            return res.json({
                breakfast: parseItems(daySchedule.breakfast),
                lunch: parseItems(daySchedule.lunch),
                dinner: parseItems(daySchedule.dinner),
                // Add snacks if frontend handles it, else ignore or add to other category
            });
        }
    }

    // Fallback behavior (if no schedule found): Return empty or default
    const menuItems = await MenuItem.find({ isActive: true });
    res.json({
        breakfast: menuItems.filter(item => item.availableFor?.includes('breakfast')),
        lunch: menuItems.filter(item => item.availableFor?.includes('lunch')),
        dinner: menuItems.filter(item => item.availableFor?.includes('dinner'))
    });
});

// @desc    Create meal schedule
// @route   POST /api/meals
// @access  Private/Owner
const createMealSchedule = asyncHandler(async (req, res) => {
    res.json({ message: "Meal schedule created" });
});

// @desc    Update meal schedule
// @route   PUT /api/meals/:id
// @access  Private/Owner
const updateMealSchedule = asyncHandler(async (req, res) => {
    res.json({ message: "Meal schedule updated" });
});

// @desc    Delete meal schedule
// @route   DELETE /api/meals/:id
// @access  Private/Owner
const deleteMealSchedule = asyncHandler(async (req, res) => {
    res.json({ message: "Meal schedule deleted" });
});

module.exports = {
    getScheduledMeals,
    getDailyMeals,
    createMealSchedule,
    updateMealSchedule,
    deleteMealSchedule
};
