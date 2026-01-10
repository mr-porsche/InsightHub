import { Metric } from '../types/metric.js';

type MetricTemplate = {
  name: string;
  unit: string;
  min: number;
  max: number;
};

const templates: MetricTemplate[] = [
  { name: 'CPU Usage', unit: '%', min: 10, max: 95 },
  { name: 'Memory Usage', unit: '%', min: 20, max: 90 },
  { name: 'Disk IO', unit: 'MB/s', min: 50, max: 500 },
  { name: 'Network Latency', unit: 'ms', min: 5, max: 120 },
];

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function generateMetric(): Metric {
  const template = templates[Math.floor(Math.random() * templates.length)];

  return {
    name: template.name,
    unit: template.unit,
    value: Number(randomBetween(template.min, template.max).toFixed(2)),
    timestamp: new Date(),
  };
}

export function generateMetrics(count: number): Metric[] {
  return Array.from({ length: count }, generateMetric);
}
