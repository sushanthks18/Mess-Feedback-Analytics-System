# 🍽️ Mess Food Feedback & Analytics System - Project Features

This document provides a comprehensive overview of all features implemented in the Mess Food Feedback & Analytics Full-Stack Application.

---

## 👨‍🎓 Student Features

The student interface is designed for engagement, ease of use, and gamification to encourage regular feedback.

### 1. **Interactive Dashboard**
- **Welcome & Stats**: Personalized welcome message with quick stats (Total Points, Feedback Count).
- **Today's Menu**: Real-time display of Breakfast, Lunch, and Dinner items fetch from the Weekly Schedule.
- **Quick Rate**: "Rate Now" button to quickly jump to feedback submission for the current meal.
- **Trending Dishes**: Highlights the top-rated dishes based on student feedback.
- **Notices Banner**: Auto-scrolling banner showing important announcements from the mess owner.

### 2. **Complete Feedback System**
- **Meal Rating**: Star-based rating for specific meals (Breakfast, Lunch, Dinner).
- **Categorized Feedback**: Separate ratings for:
  - **Taste**: How the food tastes.
  - **Hygiene**: Cleanliness of cutlery and serving area.
  - **Portion**: Quantity of food served.
  - **Staff Behavior**: Service quality.
- **Detailed Comments**: Text area for specific complaints or appreciation.
- **Image Upload**: Ability to attach actual images of food issues (Powered by Cloudinary).

### 3. **Gamification & Rewards**
- **Points System**: Earn 10 points for every feedback submitted.
- **Badges/Ranks**:
  - **✨ Beginner**: 0-4 feedbacks.
  - **🌟 Active**: 5-9 feedbacks.
  - **⭐ Pro**: 10+ feedbacks.
- **Leaderboard**: Top active students are recognized.

### 4. **Weekly Menu View**
- **Full Schedule**: View the complete menu for the entire week (Monday - Sunday).
- **Daily Details**: Detailed breakdown of Breakfast, Lunch, Snacks, and Dinner for each day.
- **Mobile Friendly**: easy-to-read card layout.

### 5. **Profile Management**
- **Personal Details**: View and Edit Name, Email.
- **Student Details**: Manage **Roll Number** and **Hostel Name**.
- **Stats Overview**: Visual cards showing earned points and current rank status.

### 6. **Feedback History**
- **My Feedback**: View a list of all past submitted feedbacks with their ratings and dates.

---

## 👨‍🍳 Owner/Admin Features

The owner interface focuses on actionable insights, menu management, and student engagement.

### 1. **Command Center Dashboard**
- **Live Feedback Feed**: Real-time stream of incoming feedback from students.
- **Key Metrics (KPIs)**:
  - Total Feedback Count (Today, Week).
  - Average Ratings (with trend indicators ↑/↓).
  - Active Student Count.
  - Critical Items Count (Low-rated dishes).
- **Visual Analytics**:
  - **Rating Trends**: Line chart showing rating fluctuation over the week.
  - **Sentiment Pie Chart**: Distribution of 1-5 star ratings.
- **Lowest Rated Dishes**: "Red Alert" box showing items that need immediate improvement.
- **Top Students Leaderboard**: List of top 10 most active students (with Roll Numbers) to identify and reward loyal users.

### 2. **Menu Management**
- **Menu Item Database**: Create, Read, Update, Delete (CRUD) individual dishes.
  - Set attributes: Category (Main, Side, Dessert), Vegetarian status, Image (URL).
- **Weekly Schedule Editor**: **NEW!**
  - A grid-based editor to set the menu for the entire week.
  - Define Breakfast, Lunch, Snacks, and Dinner for every day (Mon-Sun).
  - "Copy" functionality to easily replicate meals across days.
  - Updates reflect immediately on Student Dashboards.

### 3. **Advanced Analytics Page**
- **Deep Dive Metrics**: Detailed breakdown of performance.
- **Meal Type Analysis**: Compare Breakfast vs. Lunch vs. Dinner performance.
- **Top & Bottom Items**: Lists of best and worst performing dishes based on student votes.

### 4. **Notice Board System**
- **Create Notices**: Post announcements about holidays, special feasts, or timing changes.
- **Notice Types**: Categorize notices (Info, Warning, Success, Urgent).
- **Priority Levels**: Set importance (Low, Medium, High).
- **Target Audience**: Notices are visible to all students on their dashboard.
- **Management**: View active notices and delete old ones.

### 5. **Feedback Moderation**
- **All Feedback View**: Searchable and filterable list of every feedback received.
- **Student Details**: See exactly who submitted the feedback (Name, Roll No).

---

## 🛠️ Technical Stack & Highlights

- **Frontend**: React (Vite), TailwindCSS, Framer Motion (Animations), Lucide Icons, Recharts (Charts).
- **Backend**: Node.js, Express, MongoDB (Mongoose).
- **State Management**: Zustand (Global Store for Auth & Theme).
- **Security**: JWT Authentication, Protected Routes, Role-based Access Control (Student vs Owner).
- **Data Integrity**: Real-time synchronization between "Weekly Schedule" input and "Today's Menu" display.
- **Design**: Modern "Glassmorphism" aesthetics, Responsive Mobile-First Layout, Dark/Light Mode support.

---

## 🚀 How to Run

1.  **Backend**:
    ```bash
    cd backend
    npm run dev
    ```
2.  **Frontend**:
    ```bash
    cd frontend
    npm run dev
    ```
3.  **Access**:
    - **Student**: Register a new account or use `sushanthks804@gmail.com`.
    - **Owner**: Login with `owner@college.edu` (or whitelisted owner email).

