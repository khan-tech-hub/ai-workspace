export interface LogContext {
  service?: string;
  requestId?: string;
  [key: string]: unknown;
}

export interface Logger {
  info(message: string, context?: LogContext): void;
  warn(message: string, context?: LogContext): void;
  error(message: string, context?: LogContext): void;
}

export const createLogger = (service: string): Logger => ({
  info: (message, context) => {
    console.info(JSON.stringify(formatLogEntry('info', service, message, context)));
  },
  warn: (message, context) => {
    console.warn(JSON.stringify(formatLogEntry('warn', service, message, context)));
  },
  error: (message, context) => {
    console.error(JSON.stringify(formatLogEntry('error', service, message, context)));
  },
});

export const formatLogEntry = (
  level: 'info' | 'warn' | 'error',
  service: string,
  message: string,
  context?: LogContext,
) => ({
  timestamp: new Date().toISOString(),
  level,
  service,
  message,
  ...context,
});
