const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./src/models/User');
const Invitation = require('./src/models/Invitation');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

const fixInvite = async () => {
    await connectDB();

    const email = 'sushanthks804@gmail.com';

    // 1. Delete the broken user
    const deletedUser = await User.findOneAndDelete({ email });
    if (deletedUser) {
        console.log(`✅ Deleted broken user: ${email}`);
    } else {
        console.log(`User ${email} not found (maybe already deleted?)`);
    }

    // 2. Reset the invitation
    const invitation = await Invitation.findOne({ email });
    if (invitation) {
        invitation.isUsed = false;
        invitation.usedAt = null;
        invitation.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // Extend expiry 24h
        await invitation.save();
        console.log(`✅ Reset invitation for ${email}. You can use the link again!`);
    } else {
        console.log(`Invitation for ${email} not found.`);
    }

    process.exit();
};

fixInvite();
