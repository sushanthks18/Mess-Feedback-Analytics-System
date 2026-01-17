# 🌟 Credits/Points System - Complete Guide

## 🎯 What Are Credits?

Credits (also called Points) are a **gamification reward system** that encourages students to actively participate in providing feedback about mess food quality.

## 💰 How to Earn Credits

### Earning Points:
- **Submit Feedback**: +10 points per feedback submission
- **Future bonuses** (can be implemented):
  - Detailed feedback with photos: +5 bonus
  - Streak bonuses: +20 for 7-day streak
  - First feedback of the day: +2 bonus

### Current Implementation:
Every time you submit feedback, you automatically earn **10 points**.

## 📍 Where to See Your Credits

### 1. **Student Dashboard**
- Your total points are displayed in the stats section
- Look for the golden "Points" card
- Shows: Current balance + "10 points per feedback"

### 2. **Student Profile**
- Navigate to **Profile** page
- Your points balance is shown in your profile stats
- Total feedback submitted is also tracked

### 3. **After Feedback Submission**
- You'll see a success toast: "✅ +10 points earned!"
- Updates your total points immediately

## 🎁 What Can You Use Credits For?

### Implemented Features:
1. **Leaderboard** (Coming Soon)
   - Top contributors get recognition
   - Monthly/Weekly rankings
   - Badge system for high scorers

### Future Redemption Options:
1. **Mess Coupons**
   - 100 points = 1 free meal coupon
   - 250 points = 1 week of premium meals

2. **Discounts**
   - 50 points = 10% discount on special meals
   - 150 points = Free dessert voucher

3. **Priority Services**
   - 200 points = Skip the queue pass (1 time)
   - 300 points = Custom meal request

4. **Merchandise**
   - 500 points = College mess T-shirt
   - 1000 points = Premium meal plan upgrade

## 🏆 Benefits of the Points System

### For Students:
- ✅ Feel rewarded for participation
- ✅ Friendly competition with peers
- ✅ Track engagement progress
- ✅ Unlock exclusive rewards

### For Mess Owners:
- ✅ More consistent feedback
- ✅ Better data for improvements
- ✅ Higher student engagement
- ✅ Positive feedback loop

## 🔧 Technical Implementation

### Backend:
- **User Model**: Added `points` and `totalFeedbackSubmitted` fields
- **Feedback Controller**: Awards 10 points on each feedback
- **Response**: Returns `pointsEarned` and `totalPoints` after submission

### Frontend:
- **Auth Store**: User object includes `points` field
- **Dashboard**: Displays current points balance
- **Real-time Updates**: Points update immediately after feedback

## 📊 Points Statistics

### Your Stats Include:
1. **Total Points**: Lifetime accumulated credits
2. **Total Feedback Submitted**: Number of contributions
3. **Implied Streak**: Can be calculated from feedback history

## 🚀 Future Enhancements

1. **Leaderboard Page**
   - Top 10 contributors monthly
   - Hall of fame for consistent feedbackers

2. **Rewards Store**
   - Dedicated page to redeem points
   - Visual catalog of available rewards

3. **Achievement Badges**
   - "First Feedback" - 10 points
   - "Feedback Marathon" - 50+ feedbacks
   - "Critic Pro" - 100+ feedbacks with photos

4. **Point Multipliers**
   - 2x points on weekends
   - Bonus points for detailed reviews

## 🎮 Gamification Strategy

The points system follows proven gamification principles:

1. **Immediate Reward**: Get points instantly after action
2. **Progress Tracking**: See your total growing
3. **Social Proof**: Compare with others (leaderboards)
4. **Tangible Benefits**: Real rewards you can redeem
5. **Achievement Unlocking**: Badges and milestones

## 📱 User Experience

### Feedback Flow:
```
1. Student submits feedback
   ↓
2. Backend saves feedback
   ↓
3. Awards 10 points to student
   ↓
4. Updates user.points
   ↓
5. Returns: feedback + pointsEarned + totalPoints
   ↓
6. Frontend shows: "✅ +10 points! Total: 50"
   ↓
7. Dashboard reflects new balance
```

## 💡 Tips to Maximize Points

1. **Submit feedback regularly** - 10 points each time
2. **Be detailed and helpful** - Better feedback = potential bonus (future)
3. **Maintain streaks** - Consecutive days = streak bonuses (future)
4. **Add photos** - Visual feedback = extra points (future)
5. **Engage consistently** - Monthly rewards for active users (future)

---

## 🎉 Start Earning Today!

Every feedback counts! Your voice helps improve the mess, and you get rewarded for it. Win-win!

**Current Balance**: Check your dashboard to see your points! 

**Goal**: Help us reach 1000 total feedback this month and unlock **Premium Rewards**! 🏆
