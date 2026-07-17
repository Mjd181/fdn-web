# Security

## Authentication

- **Auth.js (NextAuth v5)** — Credentials provider with bcrypt password hashing (cost factor 12)
- **JWT sessions** — 8-hour max age, HTTP-only cookies
- **Legacy fallback** — Jose-signed JWT for file-store dev mode
- **Password reset** — Time-limited tokens stored in `PasswordResetToken` table

## Authorization

Role-based access control with 8 roles:

Super Admin · Administrator · Editor · HR · Marketing · Sales · Project Manager · Viewer

Permissions are checked at:

- Admin server actions (`requirePermission`)
- API routes (`requireApiAuth`)
- Middleware (route-level protection)

## Input Validation

- **Zod schemas** on all API POST/PUT bodies
- **React Hook Form + Zod** on admin forms (where integrated)
- Prisma parameterized queries (SQL injection protection)

## Rate Limiting

In-memory rate limiter (`lib/api/security.ts`):

| Endpoint type | Limit |
|---------------|-------|
| Default API | 100 req/min/IP |
| Form submissions | 10 req/min/IP |
| Uploads / writes | 20 req/min/IP |

For production at scale, replace with Redis-based limiting.

## Security Headers

Applied via `next.config.ts` and middleware:

- `Strict-Transport-Security`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

## CORS

Production API responses include `Access-Control-Allow-Origin` from `ALLOWED_ORIGIN` env var.

## XSS Protection

- React auto-escaping for rendered content
- `X-XSS-Protection` header on API responses
- No `dangerouslySetInnerHTML` on user-generated content in admin

## CSRF

- Auth.js built-in CSRF token validation on auth endpoints
- Server Actions use Next.js built-in CSRF protection

## Secrets Management

| Secret | Purpose |
|--------|---------|
| `AUTH_SECRET` | Auth.js session signing |
| `CMS_SESSION_SECRET` | Legacy JWT signing |
| `DATABASE_URL` | PostgreSQL credentials |
| `SMTP_PASS` | Email credentials |

Never commit `.env` files. Use `.env.example` as template.

## Audit Logging

All admin mutations log to `AuditLog` table / file store:

- User ID, action, resource, resource ID, IP, timestamp

## Reporting Vulnerabilities

Email security concerns to the FDN engineering team. Do not disclose publicly before patch.
