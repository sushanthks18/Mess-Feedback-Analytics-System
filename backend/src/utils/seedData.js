const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');
const Feedback = require('../models/Feedback');
const MenuItem = require('../models/MenuItem');

dotenv.config();

connectDB();

const seedData = async () => {
    try {
        await User.deleteMany();
        await Feedback.deleteMany();
        await MenuItem.deleteMany();

        const studentsFull = [
            { name: 'Arjun Kumar', email: 'student1@college.edu', password: 'Student@123', role: 'student', rollNumber: 'CS2023001', hostelName: 'H1' },
            { name: 'Priya Sharma', email: 'student2@college.edu', password: 'Student@123', role: 'student', rollNumber: 'CS2023002', hostelName: 'H2' },
            { name: 'Rahul Patel', email: 'student3@college.edu', password: 'Student@123', role: 'student', rollNumber: 'CS2023003', hostelName: 'H1' },
            { name: 'Sneha Reddy', email: 'student4@college.edu', password: 'Student@123', role: 'student', rollNumber: 'CS2023004', hostelName: 'H3' },
            { name: 'Vikram Singh', email: 'student5@college.edu', password: 'Student@123', role: 'student', rollNumber: 'CS2023005', hostelName: 'H1' }
        ];

        for (const student of studentsFull) {
            await User.create(student);
        }

        await User.create({
            name: 'Ramesh Verma',
            email: 'owner@college.edu',
            password: 'Owner@123',
            role: 'owner'
        });

        // Seed Menu Items
        const menuItems = [
            // Breakfast
            { name: 'Masala Dosa', category: 'main', isVeg: true, price: 40, availableFor: ['breakfast'], imageUrl: 'https://images.unsplash.com/photo-1668236543090-d2f896b8c43c?w=800&auto=format&fit=crop' },
            { name: 'Idli Vada', category: 'main', isVeg: true, price: 30, availableFor: ['breakfast'], imageUrl: 'https://images.unsplash.com/photo-1589301760576-416bfbebc3e5?w=800&auto=format&fit=crop' },
            { name: 'Poha', category: 'main', isVeg: true, price: 25, availableFor: ['breakfast'], imageUrl: 'https://images.unsplash.com/photo-1588645068228-4443bdba4a30?q=80&w=2663&auto=format&fit=crop' },
            // Lunch
            { name: 'Veg Thali', category: 'main', isVeg: true, price: 70, availableFor: ['lunch'], imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop' },
            { name: 'Chicken Biryani', category: 'main', isVeg: false, price: 120, availableFor: ['lunch'], imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop' },
            { name: 'Paneer Butter Masala', category: 'side', isVeg: true, price: 100, availableFor: ['lunch', 'dinner'], imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop' },
            // Dinner
            { name: 'Roti & Dal', category: 'main', isVeg: true, price: 60, availableFor: ['dinner'], imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356f36?w=800&auto=format&fit=crop' },
            { name: 'Egg Curry', category: 'side', isVeg: false, price: 90, availableFor: ['dinner'], imageUrl: 'https://images.unsplash.com/photo-1599314488970-dcc2113279c9?w=800&auto=format&fit=crop' },
        ];

        await MenuItem.insertMany(menuItems);

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await User.deleteMany();
        await Feedback.deleteMany();
        await MenuItem.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    seedData();
}
