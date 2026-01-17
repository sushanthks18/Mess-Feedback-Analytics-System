const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createTestUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mess_feedback');
        console.log('MongoDB Connected');

        // Check if user already exists
        const existingUser = await User.findOne({ email: 'student@test.com' });
        if (existingUser) {
            console.log('Test user already exists');
            process.exit(0);
        }

        // Create test student
        const testStudent = await User.create({
            name: 'Test Student',
            email: 'student@test.com',
            password: 'password',
            role: 'student',
            rollNumber: 'CS2024001',
            hostelName: 'H1'
        });

        console.log('✅ Created test student:', testStudent.email);
        console.log('   Email: student@test.com');
        console.log('   Password: password');

        // Create test owner
        const testOwner = await User.create({
            name: 'Test Owner',
            email: 'owner@test.com',
            password: 'password',
            role: 'owner'
        });

        console.log('✅ Created test owner:', testOwner.email);
        console.log('   Email: owner@test.com');
        console.log('   Password: password');

        process.exit(0);
    } catch (error) {
        console.error('Error creating test users:', error);
        process.exit(1);
    }
};

createTestUser();
