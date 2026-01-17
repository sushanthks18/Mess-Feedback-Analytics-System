const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');
const readline = require('readline');

dotenv.config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

const createOwner = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connected');

        console.log('\n--- Create New Owner Account ---');

        const name = await question('Enter Owner Name (e.g., Mess Admin): ');
        const email = await question('Enter Owner Email: ');
        const password = await question('Enter Owner Password: ');

        if (!name || !email || !password) {
            console.log('❌ All fields are required.');
            process.exit(1);
        }

        // Check availability
        const exists = await User.findOne({ email });
        if (exists) {
            console.log('❌ User with this email already exists.');
            process.exit(1);
        }

        // Create
        const owner = await User.create({
            name,
            email,
            password,
            role: 'owner'
        });

        console.log('\n✅ Owner Account Created Successfully!');
        console.log(`Email: ${owner.email}`);
        console.log(`Role: ${owner.role}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

createOwner();
