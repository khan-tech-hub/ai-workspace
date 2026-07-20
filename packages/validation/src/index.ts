import { z } from 'zod';

export const healthCheckSchema = z.object({
  status: z.enum(['ok', 'degraded', 'down']),
  service: z.string().min(1),
});

export type HealthCheck = z.infer<typeof healthCheckSchema>;

export const createServiceHealthSchema = (service: string) =>
  healthCheckSchema.extend({
    service: z.literal(service),
  });
