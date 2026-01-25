# Mess Food Feedback & Analytics System 🚀


An advanced full-stack platform for gathering student feedback, analyzing food quality trends, and managing mess menus efficiently.

## 🚀 Features

### For Students
- **Real-time Feedback**: Quick submission of ratings and comments for daily meals.
- **Visual History**: View past feedback with detailed rating breakdowns.
- **Photo Upload**: Attach images to feedback for evidence (Cloudinary integration).
- **Mobile Responsive**: Smooth experience on all devices.

### For Mess Owners
- **Analytics Dashboard**: Comprehensive charts & KPIs for monitoring food quality.
- **Menu Management**: Drag-and-drop weekly meal planner.
- **Feedback Moderation**: Reply to, flag, or resolve student feedback.
- **Sentiment Analysis**: Automated positive/negative comment categorization.

## 🛠️ Tech Stack

**Frontend:**
- React + TypeScript + Vite
- Tailwind CSS + Framer Motion
- Recharts for analytics
- Lucide React for icons

**Backend:**
- Node.js + Express
- MongoDB (Atlas) + Mongoose
- JWT Authentication
- Cloudinary for image storage

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mess-feedback-app.git
   cd mess-feedback-app
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env file with your credentials
   npm run dev
   ```

## 🔒 Environment Variables (.env)

```
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

## 📷 Screenshots

*(Add screenshots of Dashboard, Feedback Form, and Analytics here)*

## 📄 License
Copyright (c) 2026 Sushanth K S. All Rights Reserved.
This project is proprietary and confidential. Unauthorized copying or distribution is strictly prohibited.

