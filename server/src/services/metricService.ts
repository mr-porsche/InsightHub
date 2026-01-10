import { MetricModel } from '../models/MetricModel.js';
import { Metric } from '../types/metric.js';

export async function createMetric(payload: Metric): Promise<Metric> {
  const metric = await MetricModel.create(payload);
  return metric.toObject();
}

export async function getMetrics(): Promise<Metric[]> {
  const metrics = await MetricModel.find().sort({ timestamp: -1 }).limit(100).lean();

  return metrics;
}
