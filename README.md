# AI Workspace

![Build](https://img.shields.io/badge/build-GitHub%20Actions-blue) ![License](https://img.shields.io/badge/license-MIT-green) ![Node](https://img.shields.io/badge/node-22.x-339933)

AI Workspace is an enterprise-grade AI platform for teams that need to build, orchestrate, and operate AI-powered workflows, knowledge bases, and agentic experiences from a single repository.

## Vision

This repository exists to give product, platform, and AI engineering teams a pragmatic starting point for building production systems that combine:

- modern web experiences
- resilient backend services
- AI inference and orchestration workflows
- shared engineering standards and governance

## Features

- Monorepo-based delivery with shared packages and consistent tooling
- Web application built with Next.js for interactive product experiences
- API and AI services for backend orchestration and model integration
- Docker-based local infrastructure for rapid onboarding
- CI automation and repository standards for collaborative engineering

## Architecture

The platform is organized as a multi-application monorepo so teams can evolve independently while staying aligned on shared contracts and platform primitives.

```text
ai-workspace/
├── apps/
│   ├── web/            # Next.js experience layer
│   ├── api/            # Backend application services
│   └── ai-service/     # AI orchestration and inference entrypoints
├── packages/
│   ├── config/         # Shared environment and runtime configuration
│   ├── database/       # Data access and persistence abstractions
│   ├── logger/         # Structured logging primitives
│   ├── validation/     # Shared Zod schemas and DTO validation
│   ├── auth/           # Token and auth helper primitives
│   ├── ai-core/        # Provider-agnostic AI abstractions
│   ├── ai-providers/   # AI provider adapters
│   ├── rag/            # Retrieval and document pipeline primitives
│   ├── agent-core/     # Agent runtime and workflow primitives
│   ├── ui/             # Reusable UI building blocks
│   ├── shared/         # Cross-cutting utilities
│   └── types/          # Shared domain types
├── docs/               # Product, architecture, engineering, and operations docs
├── infrastructure/     # Deployment and platform supporting assets
├── scripts/            # Repository automation and developer scripts
├── .github/            # Repository governance, automation, and templates
└── turbo.json          # Workspace orchestration config
```

## Tech Stack

- Node.js 22
- pnpm 9
- Turborepo
- TypeScript
- Next.js
- FastAPI / Python
- Docker Compose
- GitHub Actions

## Getting Started

1. Install Node.js 22 and pnpm 9.
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start local infrastructure:
   ```bash
   docker compose up -d
   ```
4. Start the web application:
   ```bash
   pnpm --filter @ai-workspace/web dev
   ```
5. Start the API service:
   ```bash
   pnpm --filter @ai-workspace/api dev
   ```
6. Start the AI service:
   ```bash
   cd apps/ai-service && uvicorn main:app --reload
   ```

## Development Workflow

- Use feature branches and keep commits descriptive.
- Follow the repository standards in the documentation set.
- Keep application dependencies flowing downward into core packages rather than back upward.
- Run quality checks before opening a pull request.
- Use the provided PR and issue templates for consistent collaboration.
- Format and lint automatically on save in VS Code, and run the repository hooks before each commit.

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm format:check
```

## Repository Structure

The repository is intentionally organized so new engineers can navigate the system quickly:

- [docs](docs) contains product, architecture, engineering, and operations guidance.
- [apps](apps) contains the user-facing and service-oriented applications.
- [packages](packages) contains reusable platform components and contracts.
- [.github](.github) contains security, automation, and contribution workflows.

## Roadmap

- Foundation and repository standards
- Developer environment and tooling hardening
- Shared authentication and authorization
- AI orchestration workflows and observability
- Production deployment and governance maturity

## Contributing

Contributions are welcome. Please review the engineering documentation before making changes, open issues with the relevant template, and submit pull requests that include context, testing notes, and any architectural considerations.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
