# FDN Website Roadmap

Strategic development plan for the FDN corporate website.

## Completed

### Sprint 1–9 — Frontend & CMS (Jul 2026)
- Foundation, homepage, corporate identity, services, projects, careers, media, contact, enterprise CMS

### Sprint 10 — Production Release v1.0.0 (Jul 2026) ✅
- Prisma + PostgreSQL backend
- Auth.js authentication
- REST API v1
- Uploads, email, search
- Docker, CI/CD, documentation

## v1.1 — CMS Integration (Q3 2026)

- Connect CMS store writes to Prisma (bidirectional sync)
- ISR revalidation when admin publishes content
- Public site reads from database instead of static config
- Mobile navigation menu with hamburger drawer
- Redis-based rate limiting for production scale

## v1.2 — Deployment & Performance (Q3 2026)

- Vercel/cloud production deployment
- Cloud storage adapter (S3/R2) for uploads
- Core Web Vitals optimization (Lighthouse 95+)
- Analytics integration (GA4, Plausible)
- Automated E2E test suite (Playwright)

## v1.3 — Localization (Q4 2026)

- Arabic (RTL) public site rendering from CMS translations
- Locale-aware API endpoints
- Blog editorial workflow with draft previews

## v2.0 — Enterprise Extensions (2027)

- Multi-tenant support
- Webhook notifications for form submissions
- Advanced audit analytics dashboard
- GraphQL API layer
- Real-time collaboration in CMS

## Quality Targets

Design benchmarks: Apple, G42, Presight, Byanat, NEOM, Accenture, Jacobs, Bechtel, Microsoft, Deloitte, McKinsey

## Technical Standards

- Zero TypeScript and ESLint errors on every build
- Schema.org structured data on all pages
- Framer Motion for scroll reveal and page transitions
- Next.js Image with lazy loading and responsive sizes
