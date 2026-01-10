import { z } from 'zod';

export const createMetricSchema = z.object({
  name: z.string().min(2),
  value: z.number(),
  unit: z.string().min(1),
  timestamp: z.string().datetime(),
});

export const metricQuerySchema = z.object({
  limit: z.coerce.number().int().positive().max(500).optional(),
  sort: z.enum(['asc', 'desc']).optional(),
});

export type CreateMetricInput = z.infer<typeof createMetricSchema>;
