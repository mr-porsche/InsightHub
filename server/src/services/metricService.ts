import { MetricModel } from '../models/MetricModel.js';
import { Metric, MetricQuery } from '../types/metric.js';

export async function createMetric(payload: Metric): Promise<Metric> {
  const metric = await MetricModel.create(payload);
  return metric.toObject();
}

export async function getMetrics(query: MetricQuery): Promise<Metric[]> {
  const limit = query.limit ?? 100;
  const sortOrder = query.sort === 'asc' ? 1 : -1;

  const metrics = await MetricModel.find().sort({ timestamp: sortOrder }).limit(limit).lean();

  return metrics;
}
