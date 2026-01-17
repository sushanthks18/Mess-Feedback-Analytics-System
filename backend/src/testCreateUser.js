const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const user = await User.create({
            name: 'Mohan Test',
            email: 'mohan@test.com',
            password: 'password123',
            role: 'student',
            rollNumber: 'CS2024001',
            hostelName: 'Hostel A'
        });

        console.log('User created successfully:', {
            name: user.name,
            email: user.email,
            points: user.points,
            totalFeedbackSubmitted: user.totalFeedbackSubmitted
        });

        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

createUser();
