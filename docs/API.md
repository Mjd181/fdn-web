# API Reference

Base URL: `/api/v1`

All responses follow:

```json
{ "success": true, "data": { ... } }
```

Errors:

```json
{ "success": false, "error": "Message", "code": "ERROR_CODE" }
```

## Authentication

Protected endpoints require an Auth.js session cookie (admin login) or legacy `fdn_admin_session` JWT.

| Permission | Endpoints |
|------------|-----------|
| `pages.write` | POST/PUT/PATCH/DELETE pages |
| `users.read` | GET users |
| `settings.write` | PUT settings |
| `audit.read` | GET audit-logs |

## Common Query Parameters

| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (max: 100, default: 20) |
| `sort` | string | Sort field |
| `order` | asc\|desc | Sort direction |
| `search` | string | Full-text search |
| `status` | string | Filter by status |
| `locale` | string | Filter by locale (en, ar) |
| `category` | string | Filter by category |
| `type` | string | Filter by type |

## Endpoints

### Health

```
GET /api/v1/health
```

### Pages

```
GET    /api/v1/pages
POST   /api/v1/pages          [auth: pages.write]
GET    /api/v1/pages/:id
PUT    /api/v1/pages/:id      [auth: pages.write]
PATCH  /api/v1/pages/:id      [auth: pages.write]
DELETE /api/v1/pages/:id      [auth: pages.delete]
```

### Services

```
GET  /api/v1/services
POST /api/v1/services
```

### Projects

```
GET  /api/v1/projects
POST /api/v1/projects
```

### News

```
GET  /api/v1/news
POST /api/v1/news
```

### Jobs & Applications

```
GET  /api/v1/jobs
POST /api/v1/jobs
GET  /api/v1/applications
POST /api/v1/applications
```

### Forms

```
GET  /api/v1/forms?type=contact
POST /api/v1/forms
```

POST body:

```json
{
  "type": "contact",
  "data": { "name": "John", "email": "john@example.com", "message": "Hello" }
}
```

Types: `contact`, `rfp`, `consultation`, `partner`, `investor`, `newsletter`, `application`

### Offices

```
GET    /api/v1/offices
POST   /api/v1/offices
GET    /api/v1/offices/:id
PUT    /api/v1/offices/:id
PATCH  /api/v1/offices/:id
DELETE /api/v1/offices/:id
```

### Partners, Investors, FAQ, Categories

```
GET  /api/v1/partners
POST /api/v1/partners
GET  /api/v1/investors
POST /api/v1/investors
GET  /api/v1/faq
POST /api/v1/faq
GET  /api/v1/categories
POST /api/v1/categories
```

### Media

```
GET  /api/v1/media?folder=uploads&type=image
POST /api/v1/media/upload   (multipart/form-data, field: file)
```

### Search

```
GET /api/v1/search?q=technology&types=pages,services,news
```

### Users, Settings, Audit Logs

```
GET /api/v1/users           [auth: users.read]
GET /api/v1/settings?key=website
PUT /api/v1/settings        [auth: settings.write]
GET /api/v1/audit-logs      [auth: audit.read]
```

## Rate Limiting

Default: 100 requests/minute per IP. Form submissions: 10/minute. Uploads: 20/minute.

429 response when exceeded.

## Auth Endpoints

```
GET/POST /api/auth/[...nextauth]
```

Handles Auth.js sign-in, sign-out, and session management.
