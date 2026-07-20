import Fastify from 'fastify';
import { createTokenSubject, isTokenExpired } from '@ai-workspace/auth';
import { appConfig } from '@ai-workspace/config';
import { createLogger } from '@ai-workspace/logger';
import { platformInfo } from '@ai-workspace/shared';
import { healthCheckSchema } from '@ai-workspace/validation';

const logger = createLogger('api');
const app = Fastify({ logger: false });

app.get('/health', async (request, reply) => {
  const payload = {
    status: 'ok' as const,
    service: 'api',
  };

  const parsed = healthCheckSchema.safeParse(payload);
  if (!parsed.success) {
    reply.code(500);
    return { error: parsed.error.flatten() };
  }

  return {
    ...parsed.data,
    platform: platformInfo.name,
    apiBaseUrl: appConfig.apiBaseUrl,
    tokenSubject: createTokenSubject('demo-user'),
  };
});

app.get('/ready', async () => ({
  status: 'ok',
  service: 'api',
  tokenExpired: isTokenExpired({
    sub: 'demo-user',
    role: 'user',
    exp: Math.floor(Date.now() / 1000) - 60,
  }),
}));

const start = async () => {
  try {
    await app.listen({ port: 3001, host: '0.0.0.0' });
    logger.info('API server listening', { port: 3001 });
  } catch (error) {
    logger.error('Failed to start API server', { error });
    process.exit(1);
  }
};

start();
