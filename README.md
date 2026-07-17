# FDN Enterprise Platform

Production-ready enterprise website and CMS for **Future Dimensions Network (FDN)** — built with Next.js 16, TypeScript, Prisma, PostgreSQL, and Auth.js.

## Features

- **Public site** — 85+ routes: services, projects, news, careers, contact, offices, partners, investors, FAQ
- **Admin CMS** — Full content management portal with RBAC, audit logs, media library, forms inbox
- **REST API** — Versioned `/api/v1/*` endpoints with pagination, filtering, search, validation
- **Authentication** — Auth.js credentials + legacy JWT fallback; role-based access control
- **Database** — Prisma ORM 7 + PostgreSQL with hybrid file/DB store for local dev
- **Uploads** — Image optimization (Sharp), PDF/Word/video/resume storage abstraction
- **Email** — Nodemailer SMTP for contact, RFP, consultation, applications, password reset, newsletter
- **SEO** — Sitemap, robots.txt, JSON-LD, OpenGraph, canonical URLs
- **Security** — Rate limiting, security headers, input validation, CSRF via Auth.js
- **Docker** — Production Dockerfile + docker-compose with PostgreSQL
- **CI/CD** — GitHub Actions: lint, type-check, build

## Quick Start

```bash
cp .env.example .env
npm install
npx prisma generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin portal: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

**Demo credentials:** `admin@fdn.org` / `Admin@12345`

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run type-check` | TypeScript check |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed database from config |

## Documentation

| Document | Description |
|----------|-------------|
| [INSTALL.md](docs/INSTALL.md) | Installation and local setup |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Production deployment guide |
| [API.md](docs/API.md) | REST API reference |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System architecture |
| [SECURITY.md](docs/SECURITY.md) | Security practices |
| [CONTRIBUTING.md](docs/CONTRIBUTING.md) | Contribution guidelines |
| [CHANGELOG.md](docs/CHANGELOG.md) | Version history |
| [PROJECT_COMPLETED.md](docs/PROJECT_COMPLETED.md) | v1.0.0 release summary |

## Tech Stack

Next.js 16 · React 19 · TypeScript · Prisma 7 · PostgreSQL · Auth.js · Zod · Tailwind CSS v4 · Framer Motion · Leaflet · Sharp · Nodemailer

## License

Proprietary — Future Dimensions Network
