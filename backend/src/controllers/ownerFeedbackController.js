const asyncHandler = require('express-async-handler');

const getAllFeedback = asyncHandler(async (req, res) => res.json([]));
const getFeedbackDetails = asyncHandler(async (req, res) => res.json({}));
const replyToFeedback = asyncHandler(async (req, res) => res.json({ message: "Replied" }));
const updateFeedbackStatus = asyncHandler(async (req, res) => res.json({ message: "Updated" }));

module.exports = {
    getAllFeedback,
    getFeedbackDetails,
    replyToFeedback,
    updateFeedbackStatus
};
