const express = require('express');
const {
    getScheduledMeals,
    getDailyMeals,
    createMealSchedule,
    updateMealSchedule,
    deleteMealSchedule
} = require('../controllers/mealController');
const { protect, owner } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getScheduledMeals);
router.get('/:date', getDailyMeals);

router.post('/', protect, owner, createMealSchedule);
router.put('/:id', protect, owner, updateMealSchedule);
router.delete('/:id', protect, owner, deleteMealSchedule);

module.exports = router;
