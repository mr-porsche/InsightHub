import { Request, Response } from 'express';
import { createMetric, getMetrics } from '../services/metricService.js';
import { createMetricSchema } from '../validators/metricSchema.js';
import { AppError } from '../utils/appError.js';

export async function createMetricHandler(req: Request, res: Response) {
  const parsed = createMetricSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new AppError('Invalid metric payload', 400);
  }

  const metric = await createMetric({ ...parsed.data, timestamp: new Date(parsed.data.timestamp) });

  res.status(201).json(metric);
}

export async function getMetricHandler(_req: Request, res: Response) {
  const metrics = await getMetrics();
  res.json(metrics);
}
