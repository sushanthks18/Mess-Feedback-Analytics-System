const express = require('express');
const cors = require('cors');

const app = express();

// CORS
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
}));

// Body parser
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
    console.log('✅ Root route hit!');
    res.json({ message: 'Server is working!' });
});

app.post('/api/auth/register', (req, res) => {
    console.log('✅ Register route hit!', req.body);
    res.json({ message: 'Registration endpoint working', data: req.body });
});

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`🚀 Test server running on port ${PORT}`);
});
