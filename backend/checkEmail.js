require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
    console.log('Testing Email Configuration...');
    console.log('Service:', process.env.EMAIL_SERVICE);
    console.log('User:', process.env.EMAIL_USER);

    // Check if password has spaces and stripped correctly
    const pass = process.env.EMAIL_PASSWORD;
    console.log('Pass:', pass ? `"${pass}"` : 'Missing'); // Quote it to see spaces

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    });

    try {
        console.log('Verifying connection...');
        await transporter.verify();
        console.log('✅ SMTP Connection Verified!');

        console.log('Sending test email...');
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to self
            subject: 'Test Email from Mess Feedback App',
            text: 'If you see this, email configuration is working correctly!'
        });
        console.log('✅ Test Email Sent!', info.messageId);
    } catch (err) {
        console.error('❌ Failed:', err);
    }
}

testEmail();
