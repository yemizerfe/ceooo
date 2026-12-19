# CEOOO

**AI-Powered Business Management & Executive Workspace**

<p align="center"><img src="docs/screenshot.jpg" alt="CEOOO home page" /></p>

[**Live Demo**](https://ceooo-git-main-yemizerfes-projects.vercel.app/)

CEOOO is an executive business management platform designed to bring business operations, financial information, analytics, and third-party integrations into one centralized workspace.

It combines interactive dashboards, AI-assisted insights, and business tools to help executives monitor performance, manage information, and make informed decisions.

## Features

- **Executive Dashboard** - Centralized visibility into business activities, performance, and key metrics.
- **Financial Management** - Interactive financial dashboards for reviewing business financial information.
- **AI Assistant** - AI-powered assistance for exploring business data and generating insights.
- **Business Intelligence** - Visual analytics, summaries, and data-driven insights.
- **Third-Party Integrations** - Connect external business platforms and access integrated information.
- **Integration Management** - Manage connected applications and monitor their connection status.

## Integrations

CEOOO is designed to integrate with external business services, including:

- Salesforce
- HubSpot
- Google Sheets
- Trello
- Asana
- Microsoft services

Integration availability depends on implementation status and provider configuration.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI & Styling | Tailwind CSS, shadcn/ui |
| State Management | Zustand |
| Animations | Framer Motion, GSAP |
| Backend | Node.js (bun), Express 5, REST APIs |
| Authentication | OAuth 2.0 |
| Infrastructure | Docker, Kubernetes manifests (`k8s/`) |
| Database | PostgreSQL, Prisma |

## Project Structure

```text
ceooo/
├── client/       # Next.js frontend application
├── server/       # Express backend and API (Prisma, bun)
├── k8s/          # Kubernetes manifests
├── docker-compose.yml
└── README.md
```

The client and server are maintained as independent applications. The frontend communicates with the backend through HTTP APIs.

## Getting Started

### Prerequisites

- Docker
- Docker Compose
- Git
- For local runs: bun 1.3+ and Node.js 20+

### Installation

Clone the repository:

```bash
git clone https://github.com/yemizerfe/ceooo.git
cd ceooo
```

### Environment Configuration

Private environment configuration is not included in the repository.

Before running the application, configure your own:

- Database credentials and connection URLs
- JWT and session secrets
- Frontend and backend URLs
- AI service credentials
- OAuth application credentials
- Third-party integration settings

Do not commit `.env` files, API keys, access tokens, or other sensitive configuration.

### Run locally

```bash
# API (bun 1.3+)
cd server
# create .env and set the database URL, JWT_SECRET, AI and OAuth credentials
bun install
bun run migrate
bun run dev                 # http://localhost:5010 by default

# Web app (second terminal)
cd client
# optional: create .env.local to override defaults such as NEXT_PUBLIC_API_URL
npm ci
npm run dev                 # http://localhost:3000
```

### Run with Docker Compose

Build and start the application:

```bash
docker compose up --build -d
```

View running containers:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f
```

Stop the application:

```bash
docker compose down
```

## Tests and checks

```bash
cd server
bun test                    # bun:test unit tests (deployment URLs, credential encryption)
bun run build               # TypeScript check (tsc --noEmit)
cd ../client
npm run lint                # ESLint (legacy findings are warnings)
NEXT_PUBLIC_API_URL=https://api.example.com npm run build   # production build
```

CI (`.github/workflows/ci.yml`) runs the server tests and type-check, and the client lint and production build on each push and pull request.

## Security & Configuration

- Environment files and private credentials are excluded from the repository.
- Integration credentials stored in the database are encrypted with AES-256-GCM (`server/lib/crypto.ts`).
- OAuth credentials are configured through provider applications.
- Database migrations are managed with Prisma.
- Each deployment uses its own environment configuration.

## License

MIT - see [LICENSE](LICENSE).
