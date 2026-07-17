# Architecture

## Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js App Router                    │
├──────────────┬──────────────────┬───────────────────────┤
│  Public Site │   Admin CMS      │   REST API (/api/v1)  │
│  (Static +   │   (/admin/*)     │   Prisma + Zod        │
│   SSG)       │   Server Actions │                       │
├──────────────┴──────────────────┴───────────────────────┤
│                    lib/ (shared services)                │
│  auth · cms · db · api · email · storage · seo          │
├─────────────────────────────────────────────────────────┤
│              Data Layer (Hybrid)                         │
│  PostgreSQL (Prisma 7)  ←→  File Store (JSON fallback)  │
└─────────────────────────────────────────────────────────┘
```

## Layers

### Presentation

- **Public pages** — Server components + client orchestrators; content from `config/` modules
- **Admin portal** — Dynamic routes with RBAC guards, glassmorphism UI, dark/light mode
- **API routes** — RESTful handlers with Zod validation, pagination, error handling

### Application

| Module | Path | Responsibility |
|--------|------|----------------|
| Auth | `lib/auth/` | Auth.js credentials, JWT sessions, edge-safe config split |
| CMS | `lib/cms/` | Store, permissions, server actions, audit logging |
| API | `lib/api/` | Response helpers, pagination, rate limiting, auth guards |
| Email | `lib/email/` | Nodemailer SMTP abstraction |
| Storage | `lib/storage/` | File uploads with Sharp optimization |
| SEO | `lib/seo.ts` | Metadata, JSON-LD, OpenGraph |

### Data

**Prisma schema** (`prisma/schema.prisma`): Users, Roles (string enum), Pages, Services, Projects, Categories, News, Media, Jobs, Applications, FormSubmissions, Offices, Partners, InvestorDocuments, FAQ, Translations, Settings, AuditLogs, Notifications.

**Hybrid store** (`lib/cms/store/index.ts`):

- **Read**: Prisma when `DATABASE_URL` is set and users exist; else `data/cms/store.json`
- **Write**: File store (admin works offline); API routes write directly to Prisma

### Security

- Middleware applies security headers and protects `/admin/*`
- Dual auth: Auth.js (PostgreSQL) + legacy JWT (file store dev)
- Rate limiting per IP on all API routes
- RBAC with 8 roles and granular permissions

## Key Design Decisions

1. **No public page rewrites** — Sprint 10 adds backend only; public UI unchanged
2. **Config-driven content** — Static `config/` modules seed both file store and database
3. **Prisma 7 + pg adapter** — Driver adapter pattern with generated client at `prisma/generated/`
4. **Standalone Docker output** — Optimized production container

## Directory Structure

```
app/           Next.js routes (public, admin, api)
components/    UI components (public, admin, layout)
config/        Static content definitions
lib/           Business logic and services
prisma/        Schema, seed, generated client
data/cms/      Runtime file store
uploads/       Media files
docs/          Documentation
```

## Request Flow (Admin Login)

```
POST /admin/login (Server Action)
  → verify password (file store or DB)
  → signIn("credentials") if DB configured
  → create legacy JWT cookie (fallback)
  → redirect /admin
```

## Request Flow (API)

```
GET /api/v1/pages?page=1&search=about
  → rate limit check
  → parse pagination (Zod)
  → Prisma query with filters
  → paginated JSON response
```
