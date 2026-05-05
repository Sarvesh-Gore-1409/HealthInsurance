import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import caseRoutes from './routes/caseRoutes.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const app = express();

app.use(cors({
  origin: "https://your-frontend-url.vercel.app"
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is connected successfully!' });
});

// Root route
app.get('/', (req, res) => {
  res.send('<h1>AI Insurance Pre-Authorization Backend</h1><p>The server is running. Use /api/test to verify API connectivity.</p>');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', caseRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
