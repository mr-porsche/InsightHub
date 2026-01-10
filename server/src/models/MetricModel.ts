import mongoose, { Schema } from 'mongoose';
import { Metric } from '../types/metric.js';

const metricSchema = new Schema<Metric>(
  {
    name: { type: String, required: true },
    value: { type: Number, required: true },
    unit: { type: String, required: true },
    timestamp: { type: Date, required: true },
  },
  { timestamps: true }
);

export const MetricModel = mongoose.model<Metric>('Metric', metricSchema);
