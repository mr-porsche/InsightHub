import { MetricModel } from '../models/MetricModel.js';
import { Metric, MetricQuery } from '../types/metric.js';

type MetricAggregate = {
  name: string;
  avgValue: number;
  count: number;
};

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

export async function getMetricAggregates(): Promise<MetricAggregate[]> {
  const result = await MetricModel.aggregate<MetricAggregate>([
    {
      $group: {
        _id: '$name',
        avgValue: { $avg: '$value' },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        name: '$_id',
        avgValue: 1,
        count: 1,
      },
    },
  ]);

  return result;
}
