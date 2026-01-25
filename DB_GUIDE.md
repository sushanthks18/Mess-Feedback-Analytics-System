# 🗄️ Database Connection Guide (Local Development)

> **Note**: For Production (MongoDB Atlas) setup, please refer to [DEPLOYMENT.md](./DEPLOYMENT.md).

## 1. Connection Details
- **Type**: MongoDB (Local)
- **Host**: `localhost`
- **Port**: `27017`
- **Database Name**: `mess-feedback-app`
- **Full Connection String**: `mongodb://localhost:27017/mess-feedback-app`

## 2. Using MongoDB Compass (GUI)
1. Download [MongoDB Compass](https://www.mongodb.com/try/download/compass).
2. Open the app.
3. Paste the **Full Connection String** above.
4. Click **Connect**.
5. Explore collections like `users`, `feedbacks`, etc.

## 3. Using Terminal (Command Line)
Check if you have `mongosh` installed.

**Connect:**
```bash
mongosh "mongodb://localhost:27017/mess-feedback-app"
```

**Common Commands:**
- Show tables: `show collections`
- Find student users: `db.users.find({role: 'student'})`
- Count feedbacks: `db.feedbacks.countDocuments()`
- Clear notices: `db.notices.deleteMany({})`
