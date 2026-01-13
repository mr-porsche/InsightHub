import { Router } from 'express';
import {
  createMetricHandler,
  getMetricAggregatesHandler,
  getMetricHandler,
} from '../controllers/metricController.js';

export const metricRouter = Router();

metricRouter.get('/aggregates', getMetricAggregatesHandler);
metricRouter.post('/', createMetricHandler);
metricRouter.get('/', getMetricHandler);
