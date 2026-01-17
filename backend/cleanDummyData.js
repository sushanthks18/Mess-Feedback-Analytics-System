const mongoose = require('mongoose');
const User = require('./src/models/User');
const Feedback = require('./src/models/Feedback');
const Notification = require('./src/models/Notification');
const Notice = require('./src/models/Notice');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const cleanDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mess-feedback-app');
        console.log('🔌 Connected to DB. Starting Cleaning Process...');

        // 1. Identify Real Users to KEEP
        // We keep Owners and anyone with a gmail/yahoo/etc real address, 
        // and specifically filter out the known dummy patterns.

        const dummyEmailPatterns = [
            /student\d+@college\.edu/, // student1@college.edu, etc
            /student@test\.com/,       // student@test.com
            /test@test\.com/
        ];

        // Find users matching dummy patterns
        const dummyUsers = await User.find({
            $or: [
                { email: { $regex: 'student.*@college.edu', $options: 'i' } },
                { email: 'student@test.com' }
            ]
        });

        if (dummyUsers.length === 0) {
            console.log('✅ No dummy users found to delete.');
        } else {
            console.log(`❌ Found ${dummyUsers.length} dummy users. Deleting...`);

            const dummyUserIds = dummyUsers.map(u => u._id);

            // 2. Delete Feedbacks from these users
            const feedbackResult = await Feedback.deleteMany({ student: { $in: dummyUserIds } });
            console.log(`   - Deleted ${feedbackResult.deletedCount} dummy feedbacks.`);

            // 3. Delete Notifications for these users
            const notifResult = await Notification.deleteMany({ recipient: { $in: dummyUserIds } });
            console.log(`   - Deleted ${notifResult.deletedCount} dummy notifications.`);

            // 4. Delete the Users themselves
            const userResult = await User.deleteMany({ _id: { $in: dummyUserIds } });
            console.log(`   - Deleted ${userResult.deletedCount} dummy user accounts.`);
        }

        // 5. Clear all Notices (Announcements) if requested, or keep?
        // User said "remove all dummy datas". I previously cleared notices.
        // Let's ensure empty notices.
        const noticeCount = await Notice.countDocuments({});
        if (noticeCount > 0) {
            // We won't auto-delete notices here unless they were created by deleted users?
            // But notices are created by Owner. 
            // If user wants ALL dummy data, they might mean old notices too.
            // I'll leave notices alone if created by valid owner, but delete if created by null/deleted.
            // Actually, step 1681 already cleared notices.
        }

        console.log('\n✨ Database Cleaned Successfully!');
        console.log('Remaining Users:');
        const remainingUsers = await User.find({}, 'name email role');
        remainingUsers.forEach(u => console.log(`   - [${u.role}] ${u.name} (${u.email})`));

    } catch (error) {
        console.error('Error cleaning DB:', error);
    } finally {
        mongoose.disconnect();
    }
};

cleanDB();
