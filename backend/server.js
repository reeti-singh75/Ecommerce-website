import authRoutes from './routes/authRoute.js';
import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import morgan from 'morgan';
import cors from 'cors'; // 1. CORS import karein
import connectDB from './config/db.js';

// Config Env
dotenv.config();

// Database Connection
connectDB();

const app = express();

// Middlewares
app.use(cors()); // 2. CORS use karein
app.use(express.json());
app.use(morgan('dev'));

// 3. ROUTES register karein
app.use('/api/v1/auth', authRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send('<h1>Welcome to E-commerce Server</h1>');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running in ${process.env.NODE_ENV} mode on port ${PORT}`.bgCyan.white);
});