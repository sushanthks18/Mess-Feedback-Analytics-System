const asyncHandler = require('express-async-handler');
const Feedback = require('../models/Feedback');
const User = require('../models/User');
const MenuItem = require('../models/MenuItem');

// @desc    Get analytics overview for dashboard
// @route   GET /api/analytics/overview
// @access  Private/Owner
const getAnalyticsOverview = asyncHandler(async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);

        const lastWeekStart = new Date(weekAgo);
        lastWeekStart.setDate(lastWeekStart.getDate() - 7);

        // Total feedback today
        const todayFeedback = await Feedback.countDocuments({
            createdAt: { $gte: today }
        });

        // Yesterday feedback for comparison
        const yesterdayFeedback = await Feedback.countDocuments({
            createdAt: { $gte: yesterday, $lt: today }
        });

        // This week feedback
        const thisWeekFeedback = await Feedback.countDocuments({
            createdAt: { $gte: weekAgo }
        });

        // Average rating this week
        const weekRatings = await Feedback.aggregate([
            { $match: { createdAt: { $gte: weekAgo } } },
            { $group: { _id: null, avgRating: { $avg: '$overallRating' } } }
        ]);

        // Last week average for comparison
        const lastWeekRatings = await Feedback.aggregate([
            { $match: { createdAt: { $gte: lastWeekStart, $lt: weekAgo } } },
            { $group: { _id: null, avgRating: { $avg: '$overallRating' } } }
        ]);

        const avgRating = weekRatings[0]?.avgRating || 0;
        const lastWeekAvg = lastWeekRatings[0]?.avgRating || 0;
        const ratingChange = (avgRating - lastWeekAvg).toFixed(1);

        // Active students (students who gave feedback in last 30 days)
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const activeStudents = await Feedback.distinct('student', {
            createdAt: { $gte: thirtyDaysAgo }
        });

        // Total registered students
        const totalStudents = await User.countDocuments({ role: 'student' });

        // Critical items (rating < 3.0)
        const criticalItems = await MenuItem.countDocuments({
            averageRating: { $lt: 3.0, $gt: 0 }
        });

        // Percentage change
        const feedbackChange = yesterdayFeedback > 0
            ? (((todayFeedback - yesterdayFeedback) / yesterdayFeedback) * 100).toFixed(0)
            : 0;

        res.json({
            todayFeedback,
            yesterdayFeedback,
            feedbackChangePercent: feedbackChange,
            thisWeekFeedback,
            avgRating: parseFloat(avgRating.toFixed(1)),
            lastWeekAvg: parseFloat(lastWeekAvg.toFixed(1)),
            ratingChange: parseFloat(ratingChange),
            activeStudents: activeStudents.length,
            totalStudents,
            criticalItems
        });
    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('Server Error fetching analytics overview');
    }
});

// @desc    Get daily trend data (last 7 days)
// @route   GET /api/analytics/daily-trend
// @access  Private/Owner
const getDailyTrend = asyncHandler(async (req, res) => {
    try {
        const days = [];
        const today = new Date();

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);

            const nextDay = new Date(date);
            nextDay.setDate(nextDay.getDate() + 1);

            const dayData = await Feedback.aggregate([
                {
                    $match: {
                        createdAt: { $gte: date, $lt: nextDay }
                    }
                },
                {
                    $group: {
                        _id: '$mealType',
                        avgRating: { $avg: '$overallRating' }
                    }
                }
            ]);

            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const breakfast = dayData.find(d => d._id === 'breakfast')?.avgRating || 0;
            const lunch = dayData.find(d => d._id === 'lunch')?.avgRating || 0;
            const dinner = dayData.find(d => d._id === 'dinner')?.avgRating || 0;

            days.push({
                name: dayName,
                Breakfast: parseFloat(breakfast.toFixed(1)),
                Lunch: parseFloat(lunch.toFixed(1)),
                Dinner: parseFloat(dinner.toFixed(1))
            });
        }

        res.json(days);
    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('Server Error fetching daily trend');
    }
});

// @desc    Get meal type analysis for today
// @route   GET /api/analytics/meal-analysis
// @access  Private/Owner
const getMealTypeAnalysis = asyncHandler(async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const mealData = await Feedback.aggregate([
            {
                $match: {
                    createdAt: { $gte: today }
                }
            },
            {
                $group: {
                    _id: '$mealType',
                    avgRating: { $avg: '$overallRating' },
                    count: { $sum: 1 }
                }
            }
        ]);

        const meals = ['breakfast', 'lunch', 'dinner'].map(type => {
            const data = mealData.find(m => m._id === type);
            return {
                type,
                avgRating: data ? parseFloat(data.avgRating.toFixed(1)) : 0,
                count: data ? data.count : 0
            };
        });

        res.json(meals);
    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('Server Error fetching meal analysis');
    }
});

// @desc    Get rating distribution
// @route   GET /api/analytics/rating-distribution
// @access  Private/Owner
const getRatingDistribution = asyncHandler(async (req, res) => {
    try {
        const distribution = await Feedback.aggregate([
            {
                $group: {
                    _id: '$overallRating',
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { _id: -1 }
            }
        ]);

        const result = [5, 4, 3, 2, 1].map(rating => {
            const data = distribution.find(d => d._id === rating);
            return {
                name: `${rating} Star${rating !== 1 ? 's' : ''}`,
                value: data ? data.count : 0,
                color: rating === 5 ? '#22c55e' :
                    rating === 4 ? '#84cc16' :
                        rating === 3 ? '#eab308' :
                            rating === 2 ? '#f97316' : '#ef4444'
            };
        });

        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('Server Error fetching rating distribution');
    }
});

// @desc    Get top rated items
// @route   GET /api/analytics/top-items
// @access  Private
const getTopItems = asyncHandler(async (req, res) => {
    try {
        const topItems = await Feedback.aggregate([
            // Unwind items array to process each rated item individually
            { $unwind: '$items' },
            // Group by menuItem and calculate average rating and count
            {
                $group: {
                    _id: '$items.menuItem',
                    averageRating: { $avg: '$items.rating' },
                    totalRatings: { $sum: 1 }
                }
            },
            // Filter out items with very few ratings to avoid skew (optional, e.g. at least 2 ratings)
            // { $match: { totalRatings: { $gte: 2 } } }, 
            // Sort by average rating descending
            { $sort: { averageRating: -1, totalRatings: -1 } },
            // Limit to top 10
            { $limit: 10 },
            // Lookup menu item details
            {
                $lookup: {
                    from: 'menuitems', // Ensure this matches your collection name (usually lowercase plural)
                    localField: '_id',
                    foreignField: '_id',
                    as: 'details'
                }
            },
            // Unwind details to make it a single object instead of array
            { $unwind: '$details' },
            // Project final shape
            {
                $project: {
                    _id: 1,
                    name: '$details.name',
                    imageUrl: '$details.imageUrl',
                    category: '$details.category',
                    isVeg: '$details.isVeg',
                    averageRating: { $round: ['$averageRating', 1] },
                    totalRatings: 1
                }
            }
        ]);

        res.json(topItems);
    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('Server Error fetching top items');
    }
});

// @desc    Get bottom rated items
// @route   GET /api/analytics/bottom-items
// @access  Private/Owner
const getBottomItems = asyncHandler(async (req, res) => {
    try {
        const bottomItems = await MenuItem.find({
            averageRating: { $gt: 0, $lt: 3.5 }
        })
            .select('name averageRating')
            .sort({ averageRating: 1 })
            .limit(3);

        res.json(bottomItems);
    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('Server Error fetching bottom items');
    }
});

// @desc    Get top active students by points
// @route   GET /api/analytics/top-students
// @access  Private/Owner
const getTopStudents = asyncHandler(async (req, res) => {
    try {
        const students = await User.find({ role: 'student' })
            .select('name email points totalFeedbackSubmitted avatar rollNumber')
            .sort({ points: -1 }) // Descending order of points
            .limit(10); // Top 10

        res.json(students);
    } catch (error) {
        console.error(error);
        res.status(500);
        throw new Error('Server Error fetching top students');
    }
});

module.exports = {
    getAnalyticsOverview,
    getDailyTrend,
    getMealTypeAnalysis,
    getRatingDistribution,
    getTopItems,
    getBottomItems,
    getTopStudents,
    getSentimentAnalysis: asyncHandler(async (req, res) => res.json({})),
    exportAnalytics: asyncHandler(async (req, res) => res.json({ url: "http://example.com" }))
};
