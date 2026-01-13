import { NextFunction, Request, Response } from 'express';
import { createMetric, getMetricAggregates, getMetrics } from '../services/metricService.js';
import { createMetricSchema, metricQuerySchema } from '../validators/metricSchema.js';
import { AppError } from '../utils/appError.js';

export async function createMetricHandler(req: Request, res: Response) {
  const parsed = createMetricSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new AppError('Invalid metric payload', 400);
  }

  const metric = await createMetric({ ...parsed.data, timestamp: new Date(parsed.data.timestamp) });

  res.status(201).json(metric);
}

export async function getMetricHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const parsedQuery = metricQuerySchema.parse(req.query);

    const metrics = await getMetrics(parsedQuery);
    res.json(metrics);
  } catch (err) {
    next(err);
  }
}

export async function getMetricAggregatesHandler(_req: Request, res: Response, next: NextFunction) {
  try {
    const aggregates = await getMetricAggregates();
    res.json(aggregates);
  } catch (err) {
    next(err);
  }
}
