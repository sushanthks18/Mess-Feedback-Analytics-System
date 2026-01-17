# 📧 Email Invitation System - Setup Guide

## Overview
This system allows existing Owner accounts to invite new Owners via email. The invited person receives a secure link to set up their account.

## 🚀 Quick Start

### 1. Configure Email Service

Add these variables to your `backend/.env` file:

```env
# For Gmail (easiest for testing)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password

# Email display settings
EMAIL_FROM=noreply@messfeedback.com
APP_NAME=Mess Feedback System

# Your frontend URL
FRONTEND_URL=http://localhost:5173
```

### 2. Get Gmail App Password

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable "2-Step Verification"
3. Go to "App Passwords"
4. Select "Mail" and "Other (Custom name)"
5. Copy the 16-character password
6. Paste it in `EMAIL_PASSWORD`

### 3. Restart Backend Server

```bash
cd backend
npm run dev
```

## 📖 How to Use

### For Existing Owners:

1. **Log in** to the Owner Dashboard
2. Navigate to **Settings** or **User Management**
3. Click **"Invite New Owner"**
4. Enter the new owner's email address
5. Click **"Send Invitation"**
6. The email will be sent instantly!

### For New Owners:

1. **Check email** for invitation (check spam if not found)
2. **Click the link** in the email
3. **Enter your name** and create a password
4. **Click "Create Account"**
5. You'll be automatically logged in!

## 🔧 API Endpoints

### Send Invitation
```
POST /api/invitations/send
Authorization: Bearer {token} (Owner only)
Body: { "email": "newowner@example.com" }
```

### Verify Token
```
GET /api/invitations/verify/:token
Public access
```

### Accept Invitation
```
POST /api/invitations/accept
Body: {
  "token": "abc123...",
  "name": "John Doe",
  "password": "securepassword"
}
```

### Get Pending Invitations
```
GET /api/invitations
Authorization: Bearer {token} (Owner only)
```

### Cancel Invitation
```
DELETE /api/invitations/:id
Authorization: Bearer {token} (Owner only)
```

## 🎨 Frontend Routes

- **Public:** `/accept-invitation?token=xxx` - Invitation acceptance page
- **Owner:** `/owner/invite` - Send invitation page

## 🔐 Security Features

- ✅ Tokens expire after 7 days
- ✅ One-time use tokens (marked as used after acceptance)
- ✅ Email validation
- ✅ Duplicate prevention
- ✅ Owner-only access to send invitations

## 📧 Email Services Supported

### 1. Gmail (Recommended for Development)
```env
EMAIL_SERVICE=gmail
EMAIL_USER=youremail@gmail.com
EMAIL_PASSWORD=your-app-password
```

### 2. Custom SMTP (For Production)
```env
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your-smtp-password
```

### 3. Ethereal (For Testing)
```env
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
```
Preview URLs will be logged in console!

## 🛠 Troubleshooting

### "Failed to send email"
- Check EMAIL_USER and EMAIL_PASSWORD are correct
- For Gmail, use App Password, not regular password
- Check your internet connection

### "Invitation already exists"
- The email already has a pending invitation
- Cancel the old one from the pending invitations list

### "Invalid or expired invitation"
- Link is older than 7 days
- Link was already used
- Request a new invitation

### Email not receiving
- Check spam/junk folder
- Verify EMAIL_FROM is set correctly
- For Gmail, ensure "Less secure app access" is OFF (use App Passwords instead)

## 📝 Notes

- First owner account must be created manually using `node src/createOwner.js`
- Students cannot be invited (they self-register)
- Invitations can be cancelled before acceptance
- Email template includes beautiful HTML design 🎨

## 🚀 Production Recommendations

1. Use a professional SMTP service (SendGrid, AWS SES, etc.)
2. Use a custom domain email (noreply@yourdomain.com)
3. Set up SPF, DKIM, and DMARC records
4. Monitor email delivery rates
5. Add rate limiting to prevent spam

---

Need help? Check the code or create an issue!
