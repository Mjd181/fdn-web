# Deployment Guide

## Production Checklist

- [ ] Set strong `AUTH_SECRET` and `CMS_SESSION_SECRET`
- [ ] Configure PostgreSQL with `DATABASE_URL`
- [ ] Run `npm run db:push && npm run db:seed`
- [ ] Configure SMTP for transactional email
- [ ] Set `NEXT_PUBLIC_SITE_URL` and `ALLOWED_ORIGIN`
- [ ] Enable HTTPS (required for secure cookies)
- [ ] Configure persistent volume for `/uploads`

## Docker Deployment (Recommended)

```bash
# Set secrets
export AUTH_SECRET=$(openssl rand -base64 32)

# Build and start
docker compose up -d --build

# Initialize database (first deploy)
docker compose exec app npx prisma db push
docker compose exec app npm run db:seed
```

Services:

| Service | Port | Description |
|---------|------|-------------|
| `app` | 3000 | Next.js application |
| `db` | 5432 | PostgreSQL 16 |

Volumes: `pgdata` (database), `uploads` (media files)

## Vercel Deployment

1. Connect repository to Vercel
2. Set environment variables from `.env.example`
3. Add PostgreSQL (Vercel Postgres, Neon, or Supabase)
4. Build command: `npm run build`
5. Run migrations via CI or one-off: `npx prisma db push`

> Note: File uploads on Vercel require external storage (S3, R2). The current storage abstraction writes to local disk — use Docker/VPS for full upload support, or extend `lib/storage/index.ts` for cloud storage.

## Standalone Node.js

```bash
npm ci
npx prisma generate
npm run build
npm run start
```

The build uses Next.js `output: "standalone"` for minimal production images.

## Environment Variables (Production)

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Auth.js session secret (32+ chars) |
| `AUTH_URL` | Yes | Public URL (e.g. `https://fdn.org`) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL for SEO |
| `SMTP_*` | Recommended | Email delivery |
| `ALLOWED_ORIGIN` | Recommended | CORS origin for API |
| `UPLOAD_DIR` | Optional | Upload path (default: `./uploads`) |

## Health Monitoring

```bash
curl https://your-domain.com/api/v1/health
```

Response:

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2026-07-04T...",
    "version": "1.0.0",
    "services": {
      "database": "connected",
      "email": "configured"
    }
  }
}
```

## CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`) runs on push/PR:

1. `npm ci`
2. `npx prisma generate`
3. `npm run lint`
4. `npm run type-check`
5. `npm run build`

## Rollback

```bash
git checkout v1.0.0
docker compose up -d --build
```

Database migrations are forward-only via `prisma db push`. Back up PostgreSQL before schema changes.
