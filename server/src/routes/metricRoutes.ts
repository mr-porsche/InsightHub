import { Router } from 'express';
import { createMetricHandler, getMetricHandler } from '../controllers/metricController.js';

export const metricRouter = Router();

metricRouter.post('/', createMetricHandler);
metricRouter.get('/', getMetricHandler);
