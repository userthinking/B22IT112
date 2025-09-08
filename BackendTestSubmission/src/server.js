import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import urlRoutes from './routes/urlRoutes.js';
import { loggingMiddleware } from '../../LoggingMiddleware/middlewares/loggingMiddleware.js';
import Url from './models/Url.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(loggingMiddleware); 

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  }
};
connectDB();

// API Routes
app.use('/api/url', urlRoutes);

// Redirect route for short URLs
app.get('/:code', async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });
    if (!url) {
      Log("backend", "error", "server", "Short URL not found");
      return res.status(404).json({ message: "URL not found" });
    }

    url.clicks += 1;
    await url.save();

    Log("backend", "info", "server", `Redirecting short URL ${req.params.code} to ${url.originalUrl}`);
    res.redirect(url.originalUrl);
  } catch (err) {
    Log("backend", "error", "server", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
