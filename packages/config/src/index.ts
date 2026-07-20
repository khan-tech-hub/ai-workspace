export const appConfig = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001',
  aiServiceUrl: process.env.FASTAPI_URL ?? 'http://localhost:8000',
};
