const mongoose = require('mongoose');
const User = require('./src/models/User');
const Feedback = require('./src/models/Feedback');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' }); // Explicitly load backend .env

const viewData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mess-feedback-app');
        console.log('--- USER STATS ---');
        const users = await User.find({ role: 'student' }).select('name email points totalFeedbackSubmitted');

        for (const user of users) {
            const actualCount = await Feedback.countDocuments({ student: user._id });
            console.log(`Student: ${user.name} (${user.email})`);
            console.log(`   - DB Record Stats: Points=${user.points}, Feedbacks=${user.totalFeedbackSubmitted}`);
            console.log(`   - Actual Feedback Count in DB: ${actualCount}`);

            if (user.totalFeedbackSubmitted !== actualCount) {
                console.log(`   ⚠️ MISMATCH DETECTED! (Record says ${user.totalFeedbackSubmitted}, found ${actualCount})`);
                // Auto-fix option could go here
                user.totalFeedbackSubmitted = actualCount;
                user.points = actualCount * 10; // Assuming 10 points per feedback
                await user.save();
                console.log(`   ✅ FIXED: Updated to ${actualCount} feedbacks & ${actualCount * 10} points.`);
            }
            console.log('-------------------------');
        }

        console.log('\n--- TOTAL FEEDBACKS IN DB ---');
        const totalFeedbacks = await Feedback.countDocuments({});
        console.log(`Total Feedbacks: ${totalFeedbacks}`);

    } catch (error) {
        console.error(error);
    } finally {
        mongoose.disconnect();
    }
};

viewData();
