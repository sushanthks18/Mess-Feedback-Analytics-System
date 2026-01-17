const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Run Configuration Check
require('../checkConfig');

// Connect to database (non-blocking)
connectDB().catch(err => console.error('DB Connection Error:', err));

const app = express();

// Debug logging middleware - MOVED TO TOP
app.use((req, res, next) => {
    console.log(`🔵 ${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.use(cors({
    origin: true, // Allow all origins for debugging
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
}));

// Body parser
app.use(express.json()); // Removed limit
app.use(cookieParser());

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/feedback', require('./routes/feedbackRoutes'));
app.use('/api/owner', require('./routes/ownerRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/weekly-menu', require('./routes/weeklyMenuRoutes'));
app.use('/api/meals', require('./routes/mealRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/invitations', require('./routes/invitationRoutes'));
app.use('/api/notices', require('./routes/noticeRoutes'));
// app.use('/api/users', require('./routes/userRoutes'));

app.get('/', (req, res) => {
    res.send('API is running...');
});

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
