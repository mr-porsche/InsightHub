export type Metric = {
  name: string;
  value: number;
  unit: string;
  timestamp: Date;
};

export type MetricQuery = {
  limit?: number;
  sort?: 'asc' | 'desc';
};
