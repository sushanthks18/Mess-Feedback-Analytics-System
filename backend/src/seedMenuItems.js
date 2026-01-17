const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
require('dotenv').config();

const sampleMenuItems = [
    {
        name: 'Idli Sambar',
        category: 'main',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
        description: 'Soft steamed rice cakes with lentil soup',
        availableFor: ['breakfast'],
        isActive: true
    },
    {
        name: 'Masala Dosa',
        category: 'main',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400',
        description: 'Crispy rice crepe with spiced potato filling',
        availableFor: ['breakfast', 'dinner'],
        isActive: true
    },
    {
        name: 'Poha',
        category: 'main',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
        description: 'Flattened rice with vegetables and spices',
        availableFor: ['breakfast'],
        isActive: true
    },
    {
        name: 'Dal Tadka',
        category: 'main',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
        description: 'Yellow lentils tempered with spices',
        availableFor: ['lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Paneer Butter Masala',
        category: 'main',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400',
        description: 'Cottage cheese in rich tomato gravy',
        availableFor: ['lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Chicken Curry',
        category: 'main',
        isVeg: false,
        imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
        description: 'Spicy chicken curry with aromatic spices',
        availableFor: ['lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Jeera Rice',
        category: 'side',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400',
        description: 'Basmati rice flavored with cumin',
        availableFor: ['lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Chapati',
        category: 'side',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400',
        description: 'Whole wheat flatbread',
        availableFor: ['lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Raita',
        category: 'side',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=400',
        description: 'Yogurt with cucumber and spices',
        availableFor: ['lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Gulab Jamun',
        category: 'dessert',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400',
        description: 'Sweet milk dumplings in sugar syrup',
        availableFor: ['lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Tea',
        category: 'beverage',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
        description: 'Hot Indian tea with milk',
        availableFor: ['breakfast', 'lunch', 'dinner'],
        isActive: true
    },
    {
        name: 'Coffee',
        category: 'beverage',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
        description: 'Fresh brewed coffee',
        availableFor: ['breakfast', 'lunch', 'dinner'],
        isActive: true
    }
];

const seedMenuItems = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mess_feedback');
        console.log('MongoDB Connected');

        // Clear existing menu items
        await MenuItem.deleteMany({});
        console.log('Cleared existing menu items');

        // Insert sample data
        const items = await MenuItem.insertMany(sampleMenuItems);
        console.log(`✅ Inserted ${items.length} menu items`);

        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedMenuItems();
