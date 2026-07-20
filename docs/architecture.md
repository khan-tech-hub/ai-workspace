# Architecture Overview

This repository now provides a production-oriented engineering foundation for an AI platform.

## Monorepo layout

- apps/web: Next.js application shell
- apps/api: Fastify API entrypoint
- apps/ai-service: FastAPI health endpoint
- packages/shared: shared TypeScript utilities
- packages/types: shared domain and service types
- packages/config: environment-driven configuration helpers

## Development workflow

1. Install dependencies with pnpm install.
2. Start infrastructure services with docker compose up -d.
3. Run the web app with pnpm --filter @ai-workspace/web dev.
4. Run the API with pnpm --filter @ai-workspace/api dev.
5. Run the AI service with uvicorn main:app --reload in apps/ai-service.
