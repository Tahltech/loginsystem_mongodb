
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const protect = require('./middleware/authMiddleware');

const connectDB = require('./database/mongo');
const authRoutes = require('./routes/auth');

const app = express();


app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Backend is running!');
});


app.use('/api/auth', authRoutes);

app.get('/api/dashboard', protect, (req, res) => {
    res.json({
        message: 'Welcome! You are authenticated.',
        userId: req.userId
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

startServer();
