import { Request, Response } from 'express';
import { Metric } from '../types/metric.js';
import { createMetric, getMetrics } from '../services/metricService.js';

export async function createMetricHandler(req: Request<{}, {}, Metric>, res: Response) {
  const metric = await createMetric(req.body);
  res.status(201).json(metric);
}

export async function getMetricHandler(_req: Request, res: Response) {
  const metrics = await getMetrics();
  res.json(metrics);
}
