import { Router } from 'express';
import { seedMetricsHandler } from '../controllers/seed.js';

const seedRouter = Router();

seedRouter.post('/metrics', seedMetricsHandler);

export default seedRouter;
