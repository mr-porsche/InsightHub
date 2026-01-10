import { Request, Response } from 'express';
import { generateMetrics } from '../utils/metricGenerator.js';
import { MetricModel } from '../models/MetricModel.js';

export async function seedMetricsHandler(req: Request, res: Response) {
  if (process.env.MODE !== 'development') {
    return res.status(403).json({
      message: 'Seeding is disabled outside development mode.',
    });
  }

  const count = Number(req.query.count ?? 50);

  const metrics = generateMetrics(count);
  const inserted = await MetricModel.insertMany(metrics);

  res.json({
    inserted: inserted.length,
  });
}
