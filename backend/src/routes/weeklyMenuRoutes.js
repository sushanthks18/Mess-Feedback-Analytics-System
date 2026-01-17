const express = require('express');
const { getWeeklyMenu, updateWeeklyMenu } = require('../controllers/weeklyMenuController');
const { protect, owner } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getWeeklyMenu);
router.post('/', protect, owner, updateWeeklyMenu);

module.exports = router;
