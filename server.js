import 'dotenv/config';
import express from 'express';
import connectDB from './src/config/db.js';
import webhookRouter from './src/routes/webhook.js';

const app  = express();
const PORT = process.env.PORT || 3000;

// Validate required env vars on startup
const required = ['VERIFY_TOKEN', 'PAGE_ACCESS_TOKEN', 'MONGODB_URI'];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`❌ FATAL: Missing environment variable: ${key}`);
    process.exit(1);
  }
}

app.use(express.json());
app.use('/webhook', webhookRouter);

// Health check
app.get('/', (req, res) => res.json({ status: 'DMfinity is running 🚀' }));

// Connect DB then start server
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});