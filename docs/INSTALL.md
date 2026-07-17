# Installation Guide

## Prerequisites

- **Node.js** 20.19+ (22.x recommended)
- **npm** 10+
- **PostgreSQL** 16+ (optional for local dev — file store fallback works without DB)
- **Docker** (optional, for containerized setup)

## 1. Clone and Install

```bash
git clone <repository-url>
cd fdn-website
cp .env.example .env
npm install
```

## 2. Environment Variables

Edit `.env` with your values:

```env
DATABASE_URL="postgresql://fdn:fdn@localhost:5432/fdn?schema=public"
AUTH_SECRET="your-random-32-char-secret"
AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Generate a secure `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

## 3. Database Setup (Production / Full Backend)

### Option A: Docker

```bash
docker compose up -d db
npm run db:push
npm run db:seed
```

### Option B: Local PostgreSQL

```bash
createdb fdn
npm run db:push
npm run db:seed
```

## 4. Generate Prisma Client

```bash
npm run db:generate
```

This runs automatically on `npm install` via `postinstall`.

## 5. Start Development

```bash
npm run dev
```

## 6. Verify Installation

| Check | URL / Command |
|-------|---------------|
| Public site | http://localhost:3000 |
| Admin login | http://localhost:3000/admin/login |
| Health API | http://localhost:3000/api/v1/health |
| Sitemap | http://localhost:3000/sitemap.xml |

## Development Without Database

The CMS falls back to a file-based JSON store (`data/cms/store.json`) when:

- `DATABASE_URL` is not set, or
- The database has no users

Admin CRUD works immediately without PostgreSQL. REST API routes require a configured database.

## SMTP (Optional)

Configure email in `.env`:

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-user
SMTP_PASS=your-password
SMTP_FROM="FDN <noreply@fdn.org>"
CONTACT_EMAIL=hello@fdn.org
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Prisma generate fails | Ensure `DATABASE_URL` is set in `.env` or use the default in `prisma.config.ts` |
| Admin login fails | Default: `admin@fdn.org` / `Admin@12345`. Run `npm run db:seed` if using PostgreSQL |
| Build errors | Run `npm run type-check` and `npm run lint` for details |
