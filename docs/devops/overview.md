# DevOps Overview

## CI/CD Baseline

- Use GitHub Actions for pull request validation and branch-level automation.
- Keep build, lint, typecheck, and test steps consistent across environments.
- Use containerized infrastructure for local parity with expected runtime dependencies.

## Development Environment

The repository now includes a production-ready local engineering setup:

- pnpm workspaces for apps and packages
- Turborepo task pipelines for build, lint, typecheck, and test execution
- Shared TypeScript base configuration with strict mode
- ESLint and Prettier configured for consistent code quality
- Husky and lint-staged hooks to enforce quality checks before commits
- Commitlint for Conventional Commits
- VS Code workspace settings for formatting and linting on save
- Docker Compose services for PostgreSQL, Redis, MinIO, and Mailpit
- Environment variables documented through .env.example
