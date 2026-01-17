const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const dotenv = require('dotenv');

dotenv.config();

const testAvailableFor = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Clean up test item
        await MenuItem.deleteOne({ name: 'Test Dosa' });

        // Create item for Breakfast Only
        const item = await MenuItem.create({
            name: 'Test Dosa',
            category: 'main',
            isVeg: true,
            imageUrl: 'http://example.com',
            availableFor: ['breakfast'] // Valid enum
        });

        console.log('Created item with availableFor:', item.availableFor);

        // Simulate Meal Controller grouped logic
        const menuItems = await MenuItem.find({ name: 'Test Dosa', isActive: true });

        const groupedMeals = {
            breakfast: menuItems.filter(item => item.availableFor && item.availableFor.includes('breakfast')),
            lunch: menuItems.filter(item => item.availableFor && item.availableFor.includes('lunch')),
            dinner: menuItems.filter(item => item.availableFor && item.availableFor.includes('dinner'))
        };

        console.log('Check Breakfast:', groupedMeals.breakfast.length === 1 ? 'PASS' : 'FAIL');
        console.log('Check Lunch:', groupedMeals.lunch.length === 0 ? 'PASS' : 'FAIL');
        console.log('Check Dinner:', groupedMeals.dinner.length === 0 ? 'PASS' : 'FAIL');

        await MenuItem.deleteOne({ name: 'Test Dosa' });
        await mongoose.disconnect();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

testAvailableFor();
