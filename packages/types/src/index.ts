export type AppEnvironment = 'development' | 'staging' | 'production';

export interface ServiceHealth {
  service: string;
  status: 'ok' | 'degraded' | 'down';
}
