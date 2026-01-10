import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { connectDB } from './src/config/db.js';
import { metricRouter } from './src/routes/metricRoutes.js';
import { errorMiddleware } from './src/utils/errorMiddleware.js';
import seedRouter from './src/routes/seedRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/seed', seedRouter);
app.use('/api/metrics', metricRouter);
app.use(errorMiddleware);

const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;

await connectDB();

app.listen(PORT, () => {
  console.log(`🍃 Server running on http://localhost:${PORT}`);
});
