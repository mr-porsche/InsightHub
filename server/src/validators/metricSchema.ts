import { z } from 'zod';

export const createMetricSchema = z.object({
  name: z.string().min(2),
  value: z.number(),
  unit: z.string().min(1),
  timestamp: z.string().datetime(),
});

export type CreateMetricInput = z.infer<typeof createMetricSchema>;
