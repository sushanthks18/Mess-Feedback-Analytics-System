const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
    // For development, use a test account or Gmail
    // For production, use a proper SMTP service like SendGrid, AWS SES, etc.

    if (process.env.EMAIL_SERVICE === 'gmail') {
        return nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD // Use App Password for Gmail
            }
        });
    }

    // Default: Use custom SMTP
    return nodemailer.createTransporter({
        host: process.env.SMTP_HOST || 'smtp.ethereal.email',
        port: process.env.SMTP_PORT || 587,
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
};

// Send invitation email
const sendInvitationEmail = async ({ email, token, inviterName }) => {
    try {
        const transporter = createTransporter();

        // For development, if using ethereal, show preview URL
        const isDev = process.env.NODE_ENV === 'development';

        const invitationLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/accept-invitation?token=${token}`;

        const mailOptions = {
            from: `"${process.env.APP_NAME || 'Mess Feedback System'}" <${process.env.EMAIL_FROM || process.env.SMTP_USER || process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Invitation to Join as Owner - Mess Feedback System',
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                        .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
                        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>🎉 You're Invited!</h1>
                        </div>
                        <div class="content">
                            <p>Hello,</p>
                            <p><strong>${inviterName}</strong> has invited you to join the <strong>Mess Feedback & Analytics System</strong> as an <strong>Owner</strong>.</p>
                            <p>Click the button below to accept this invitation and set up your account:</p>
                            <center>
                                <a href="${invitationLink}" class="button">Accept Invitation</a>
                            </center>
                            <p style="color: #666; font-size: 14px;">Or copy and paste this link into your browser:<br>
                            <code style="background: #e0e0e0; padding: 5px; display: inline-block; margin-top: 5px;">${invitationLink}</code></p>
                            <p><strong>Note:</strong> This invitation link will expire in 7 days.</p>
                        </div>
                        <div class="footer">
                            <p>If you didn't expect this invitation, you can safely ignore this email.</p>
                            <p>&copy; ${new Date().getFullYear()} Mess Feedback System. All rights reserved.</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        const info = await transporter.sendMail(mailOptions);

        console.log('✅ Invitation email sent:', info.messageId);

        // For development with Ethereal, log preview URL
        if (isDev && process.env.SMTP_HOST === 'smtp.ethereal.email') {
            console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
        }

        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('❌ Error sending invitation email:', error);
        throw new Error('Failed to send invitation email');
    }
};

module.exports = {
    sendInvitationEmail
};
