require('dotenv').config();
const mongoose = require('mongoose');
const WeeklyMenu = require('./src/models/WeeklyMenu');
const connectDB = require('./src/config/db');

const seedMenu = async () => {
    try {
        await connectDB();

        // Clear existing
        await WeeklyMenu.deleteMany({});

        const schedule = [
            { day: 'Monday', breakfast: 'Idli & Vada', lunch: 'Rice, Sambar, Curd', snacks: 'Tea & Biscuits', dinner: 'Chapati & Veg Curry' },
            { day: 'Tuesday', breakfast: 'Puri Saguk', lunch: 'Lemon Rice, Papd', snacks: 'Coffee & Rusk', dinner: 'Rice & Rasam' },
            { day: 'Wednesday', breakfast: 'Upma', lunch: 'Veg Biryani, Raitha', snacks: 'Bajji', dinner: 'Roti & Dal' },
            { day: 'Thursday', breakfast: 'Dosa', lunch: 'Rice, Dal, Curd', snacks: 'Tea', dinner: 'Veg Pulao' },
            { day: 'Friday', breakfast: 'Pongal', lunch: 'Bisibelebath', snacks: 'Vada', dinner: 'Chapati & Kurma' },
            { day: 'Saturday', breakfast: 'Chow Chow Bath', lunch: 'Rice, Sambar', snacks: 'Coffee', dinner: 'Ghee Rice' },
            { day: 'Sunday', breakfast: 'Masala Dosa', lunch: 'Special Feast', snacks: 'Cake', dinner: 'Light Khichdi' },
        ];

        await WeeklyMenu.create({
            weekStartDate: new Date(),
            schedule,
            isActive: true
        });

        console.log('Weekly Menu Seeded!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedMenu();
