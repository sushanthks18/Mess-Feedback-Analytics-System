const express = require('express');
const {
    getAnalyticsOverview,
    getDailyTrend,
    getMealTypeAnalysis,
    getRatingDistribution,
    getTopItems,
    getBottomItems,
    getSentimentAnalysis,
    exportAnalytics,
    getTopStudents
} = require('../controllers/analyticsController');
const { protect, owner } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Public/Student + Owner routes
router.get('/top-items', getTopItems);

// Owner only routes
router.get('/overview', owner, getAnalyticsOverview);
router.get('/daily-trend', owner, getDailyTrend);
router.get('/meal-analysis', owner, getMealTypeAnalysis);
router.get('/rating-distribution', owner, getRatingDistribution);
router.get('/bottom-items', owner, getBottomItems);
router.get('/sentiment', owner, getSentimentAnalysis);
router.get('/top-students', owner, getTopStudents);
router.get('/export', owner, exportAnalytics);

module.exports = router;
