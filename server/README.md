# CEOOO server

Express 5 + TypeScript API for CEOOO, using Prisma with PostgreSQL. See the root [README](../README.md) for the full project guide.

```bash
bun install
bun run dev            # API with hot reload
bun test               # unit tests (bun:test)
bun run build          # tsc --noEmit
bun run prisma:generate
bun run migrate
```

Environment variables are listed in `.env.example`. Copy it to `.env` and fill in real values.

Layout:

- `routes/`, `controllers/`, `services/` - feature modules (auth, dashboard, financial, budget, integrations, AI, admin, ...)
- `lib/` - crypto, deployment URL resolution, login guard, logger, token revocation
- `middleware/` - auth, admin, rate limiting, upload, validation, health checks
- `prisma/` - schema, migrations, seeds
