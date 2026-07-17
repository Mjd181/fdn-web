# Changelog

All notable changes to the FDN website project are documented in this file.

## [1.0.0] - 2026-07-04 — Sprint 11 Final QA & Production Ready

### Fixed

- Footer Privacy/Terms links now point to dedicated `/privacy` and `/terms` pages
- Mobile navigation missing on tablet/phone — hamburger menu with ARIA and Escape dismiss
- Navbar contact CTA on inner pages routes to `/contact`
- Missing skip-to-content link for keyboard accessibility
- Missing `main-content` landmark IDs on page shells
- Empty alt text on events, publications, video thumbnails, and job hero images
- SEO canonical/OG URLs hardcoded to `fdn.org` — now use `NEXT_PUBLIC_SITE_URL`
- Root layout missing `metadataBase`, viewport, and default OpenGraph/Twitter metadata
- Global focus-visible styles for keyboard navigation (WCAG AA)
- `.sr-only` CSS utility for screen reader-only text
- Font loading optimized with `display: swap` for LCP
- Prisma client not loading `.env` during seed/scripts
- Docker PostgreSQL port conflict on port 5432 — mapped to `15432`
- Turbopack upload path build trace warning mitigated

### Verified

- 87 public routes return HTTP 200
- 6 core API endpoints tested and functional
- ESLint, TypeScript, and production build pass with zero errors
- All navigation and footer links resolve correctly
- Forms render with validation across contact, RFP, consultation, careers

## [1.0.0] - 2026-07-04 — Sprint 10 Production Release

### Added

- Production-ready enterprise backend with Prisma ORM 7 + PostgreSQL
- Complete Prisma schema: Users, Pages, Services, Projects, Categories, News, Media, Jobs, Applications, FormSubmissions, Offices, Partners, InvestorDocuments, FAQ, Translations, Settings, AuditLogs, Notifications
- Auth.js (NextAuth v5) credentials authentication with Prisma adapter and JWT sessions
- REST API v1: pages, services, projects, news, jobs, applications, forms, offices, partners, investors, FAQ, categories, media, users, settings, audit-logs, search, health
- API infrastructure: Zod validation, pagination, filtering, sorting, search, rate limiting, auth guards
- File upload abstraction with Sharp image optimization (images, PDF, Word, video, resume, certificates)
- Nodemailer SMTP integration: contact, RFP, consultation, job application, password reset, newsletter
- Global search API with full-text search across content types
- SEO: dynamic sitemap.xml, robots.txt, security headers in next.config.ts
- Error boundary component and global error page
- Docker production setup: Dockerfile (standalone) + docker-compose.yml with PostgreSQL
- GitHub Actions CI: lint, type-check, build
- Hybrid CMS store: Prisma read path with file-store fallback for local dev
- Database seed script from existing config content
- Documentation: INSTALL, DEPLOYMENT, API, ARCHITECTURE, SECURITY, CONTRIBUTING, PROJECT_COMPLETED

### Changed

- Middleware upgraded: Auth.js session + legacy JWT fallback, security headers, CORS
- Admin auth: NextAuth signIn integration when database configured
- Package version bumped to 1.0.0
- Prisma 7 migration: prisma.config.ts, pg driver adapter, generated client

### Dependencies

- prisma, @prisma/client, @prisma/adapter-pg, pg, next-auth, @auth/prisma-adapter
- zod, react-hook-form, @hookform/resolvers, sharp, nodemailer, dotenv, tsx

## [Sprint 9] - 2026-07-04

### Added

- Enterprise CMS and admin portal at `/admin` with 25+ routes
- Secure authentication: login, logout, forgot password, reset password, change password
- JWT session management with HTTP-only cookies and middleware route protection
- Role-based access control: Super Admin, Administrator, Editor, HR, Marketing, Sales, Project Manager, Viewer
- Custom permissions support with granular resource-level access
- Premium admin dashboard with statistics cards, bar/line charts, activity feed, recent logins, quick actions
- Pages management: CRUD, draft/publish/archive, SEO and OpenGraph fields
- Services management: CRUD with categories, images, icons, SEO
- Projects management: CRUD with gallery, timeline, downloads, featured flag, status
- News management: CRUD with categories, tags, featured image, author, scheduled publishing
- Media library: images, videos, documents, folders, search, bulk upload, drag & drop
- Career management: jobs CRUD, applications inbox, interview status workflow
- Forms management: contact, RFP, consultation, partner, investor submissions with CSV export
- Users management: CRUD, roles, permissions, active status
- Website settings: company info, social links, emails, logos, SEO defaults, analytics IDs
- Localization: English and Arabic translation management
- Audit logs: track login, edit, delete, publish, role changes, settings changes
- Toast notification system and activity feed on dashboard
- Glassmorphism admin design with dark/light mode toggle
- File-based CMS store (`lib/cms/`, `data/cms/`) seeded from existing config content
- Admin components: shell, sidebar, header, stat cards, charts, tables, forms, toast
- Dependencies: bcryptjs, jose, uuid

### Changed

- Root layout: public widgets (LiveChat, FloatingContactCTA) moved to `PublicWidgets` client component, hidden on `/admin` routes
- `.gitignore` updated to exclude runtime CMS store JSON

## [Sprint 8] - 2026-07-04

### Added

- Complete contact & client engagement platform: `/contact`, `/offices`, six office detail pages, `/request-proposal`, `/request-consultation`, `/partners`, `/investors`, and `/faq`
- Premium contact hub with interactive contact method cards (phone, email, WhatsApp, emergency), business hours, department directory, and global office map
- Interactive office directory with HQ, regional, and international office categories and filtering
- Six office detail pages with hero, address, contact details, management contact, gallery, embedded Leaflet map, nearby landmarks, and directions
- Leaflet + OpenStreetMap integration with zoom, markers, clustering, custom marker icons, popup cards, and Google Maps directions links
- Multi-step Request for Proposal form with company details, project scope, industry, budget, timeline, attachments, preferred contact method, validation, progress indicator, and success page
- Multi-step Request Consultation form with service selection, meeting type, preferred date/time, and online/onsite location options
- Partners page with strategic, technology, government, and academic partner tiers, partner benefits, and partnership application form
- Investors page with corporate overview, investment opportunities, financial document downloads (placeholder), and investor contact form
- FAQ page with search, category filters, and animated accordion
- Live chat widget UI with expandable panel, offline mode, typing animation, and integration-ready placeholder
- Sticky floating contact CTA with quick links to proposal, consultation, and contact pages
- Reusable contact section components in `components/sections/contact/`
- Centralized contact content configuration (`config/contact/`) with 6 offices, 6 departments, 15 FAQ items, 12 partners
- SEO: LocalBusiness JSON-LD, Organization schema, FAQ JSON-LD, breadcrumbs, OpenGraph, Twitter cards
- Smooth page transitions via `app/contact/template.tsx`
- `localBusinessJsonLd` helper in `lib/seo.ts`
- Leaflet, react-leaflet, and leaflet.markercluster dependencies

### Changed

- Navigation and footer contact links updated from `/#contact` to `/contact` (`config/site.ts`)
- Root layout includes global LiveChatWidget and FloatingContactCTA via dynamic imports

## [Sprint 7] - 2026-07-04

### Added

- Complete news, media & insights center: `/news` hub, twelve article pages, `/press`, `/events`, `/publications`, `/insights`, and `/media`
- Dynamic routing at `/news/[slug]` with static generation for all articles
- Premium news hub: hero, featured news, latest articles, search, category/tag/date filters, trending, popular, newsletter subscription
- Premium article pages: hero, author, reading time, social sharing, table of contents, rich typography, image gallery, embedded video, related articles, PDF download, tags, previous/next navigation
- Press room with release archive, press kit downloads, and media contacts
- Events page with upcoming/past events, registration CTAs, grid and calendar views
- Publications library with type filtering and PDF downloads (reports, whitepapers, brochures, annual reports, company profile)
- Insights hub with topic filtering across AI, technology, cybersecurity, investment, construction, energy, sustainability, digital transformation, and leadership
- Media gallery with photo lightbox, fullscreen gallery, video library, and category filters
- Newsletter subscription component with confirmation and success states
- Sticky media sub-navigation linking all media center pages
- Reusable media section components in `components/sections/media/`
- Centralized media content configuration (`config/media/`) with 12 articles, 8 press releases, 10 events, 10 publications, 12 photos, 4 videos
- SEO: Article JSON-LD, Organization schema, breadcrumbs, OpenGraph article type, Twitter cards
- Smooth page transitions via `app/news/template.tsx`
- `createArticleMetadata` and `articleJsonLd` helpers in `lib/seo.ts`

### Changed

- Navigation updated with News link (`config/site.ts`)
- Footer quick links updated with News

## [Sprint 6] - 2026-07-04

### Added

- Complete careers & recruitment platform: `/careers` hub, twelve job detail pages, and `/careers/apply` application form
- Dynamic routing at `/careers/[slug]` with static generation for all job postings
- Premium careers hub: hero, company culture gallery, life at FDN, benefits, animated statistics, departments, recruitment process timeline, employee testimonials slider, FAQ, and contact HR CTA
- Job listings with search and filters: department, country, employment type, experience level
- Premium job detail pages: hero, responsibilities, requirements, qualifications, benefits, company overview, related jobs, apply button
- Multi-step application form with personal info, education, experience, skills, languages, certificates, links, cover letter, and file uploads
- File upload validation for CV (pdf/doc/docx), cover letter (pdf), certificates (pdf/jpg/png), and portfolio (pdf/zip)
- Reusable careers section components in `components/sections/careers/`
- Centralized careers content configuration (`config/careers/`) with 12 job postings across 10 departments
- `CareersPageContent` and `JobPageContent` orchestrators with dynamic imports for below-the-fold sections
- SEO: JobPosting JSON-LD, breadcrumbs, OpenGraph, Twitter cards, canonical URLs
- Smooth page transitions via `app/careers/template.tsx`
- `jobPostingJsonLd` helper in `lib/seo.ts`

### Changed

- Navigation updated with Careers link (`config/site.ts`)
- Footer quick links updated with Careers

## [Sprint 5] - 2026-07-04

### Added

- Complete projects & portfolio experience: `/projects` hub and twelve case study pages
- Dynamic routing at `/projects/[slug]` with static generation for all projects
- Projects listing with animated category filtering, search, sorting, and grid/list view toggle
- Premium project detail pages: hero, overview, case study, timeline, achievements, gallery, video placeholder, downloads, related projects, CTA
- Interactive animated global project map with pulsing location markers
- Portfolio statistics section with animated counters
- Image lightbox component with fullscreen mode, keyboard navigation, and lazy loading
- Reusable project section components in `components/sections/projects/`
- Centralized project content configuration (`config/projects/`) with 12 projects across 11 categories
- `ProjectPageContent` orchestrator with dynamic imports for below-the-fold sections
- SEO: CreativeWork JSON-LD, breadcrumbs, OpenGraph, Twitter cards, canonical URLs
- Smooth page transitions via `app/projects/template.tsx`

### Changed

- Homepage Featured Projects upgraded with category filter pills, animated transitions, and links to case study pages
- Navigation updated with Projects link (`config/site.ts`)
- Footer quick links updated to `/projects`

## [Sprint 4] - 2026-07-04

### Added

- Complete business divisions experience: `/services` hub and ten division pages
- Dynamic routing at `/services/[slug]` with static generation for all divisions
- Premium full-screen service hero with breadcrumbs, parallax imagery, and dual CTAs
- Ten reusable service section components: Overview, Capabilities, Industries, Solutions, Benefits, Process, Metrics, FAQ, CTA
- `ServicePageContent` orchestrator with dynamic imports for below-the-fold sections
- Centralized service content configuration (`config/services/`) with division-specific capabilities
- Service capability SVG icon library (`lib/service-icons.tsx`)
- Reusable `Breadcrumbs` UI component
- `ServicesPageShell` layout wrapper and smooth page transition template
- SEO: Service schema, FAQ schema, breadcrumbs, OpenGraph, Twitter cards, canonical URLs on all service pages
- Division-specific content for Technology (AI, Cloud, IoT, Smart Cities), Construction (Infrastructure, Roads, Utilities), Oil & Gas, Training, Investment, Building Management, Sustainability, Manpower

### Changed

- Homepage division cards now link to `/services/[slug]` detail pages
- Navigation updated with Services link (`config/site.ts`)
- Footer updated with Services column linking to key divisions
- Homepage nav "Divisions" replaced with "Services" linking to `/services`

## [Sprint 3] - 2026-07-04

### Added

- Complete corporate identity section with nine pages: `/about`, `/company`, `/chairman-message`, `/leadership`, `/vision`, `/mission`, `/values`, `/history`, `/certifications`
- About hub page with luxury hero, corporate story, animated statistics, interactive timeline, CEO quote, vision/mission preview, values grid, awards, and explore links
- Chairman's Message page with portrait, animated background, timeline accents, and signature section
- Leadership page with executive cards, hover animations, department overview, and contact links
- Vision page with full-screen premium layout, large typography, and animated interactive graphics
- Mission page with modern objective cards, icons, and illustration section
- Values page with interactive glassmorphism grid and premium hover effects
- History page with animated alternating timeline and company milestones
- Certifications page with premium cards for ISO, cybersecurity, compliance, quality, and training
- Shared `CorporatePageShell` layout wrapper and sticky `AboutSubnav` sub-navigation
- Reusable about section components in `components/sections/about/`
- Centralized about content configuration (`config/about.ts`)
- Page-level SEO helpers: `createPageMetadata`, `breadcrumbJsonLd`, `webPageJsonLd`
- Schema.org BreadcrumbList and WebPage structured data on all corporate pages
- OpenGraph and Twitter card metadata on all corporate pages

### Changed

- About page redesigned from nonprofit foundation content to corporate enterprise positioning
- Navigation links updated for corporate pages (`config/site.ts`)
- Footer company links updated to about section pages
- Navbar contact CTA links to homepage contact section

## [Sprint 2] - 2026-07-04

### Added

- Premium full-screen homepage hero with parallax imagery, animated lighting orbs, grain overlay, and scroll indicator
- About FDN section with animated image, company timeline, and scroll-reveal animations
- Business Divisions grid with 10 interactive cards (icon, image, hover animation, CTA)
- Animated statistics counters (Projects, Clients, Countries, Employees, Years)
- Why FDN timeline cards with interactive hover states
- Featured Projects section with image cards and hover effects
- Partners section with dual-row infinite logo marquee
- Premium call-to-action section with full-bleed imagery
- Corporate footer with social icons, quick links, and contact details
- Framer Motion integration for scroll reveals, parallax, and micro-interactions
- Homepage SEO: OpenGraph, Twitter cards, and Schema.org Organization JSON-LD
- Professional page loading animation
- Dynamic imports for below-the-fold homepage sections
- Unsplash image integration with Next.js Image optimization
- Homepage content configuration (`config/homepage.ts`)
- Motion utilities (`lib/motion.ts`) and division icons (`lib/icons.tsx`)

### Changed

- Navbar upgraded to fixed transparent-to-solid scroll behavior on homepage
- Site config updated for corporate positioning and social links
- Footer redesigned as premium corporate layout
- Homepage assembled with all nine sections

### Removed

- Basic homepage hero replaced by premium `HomeHero` section on index route

## [Sprint 1] - 2026-07-04

### Added

- Next.js App Router foundation with TypeScript strict mode
- Tailwind CSS v4 design system with semantic tokens
- Reusable UI primitives (Button, Card, Section, Typography, Badge, Container)
- Layout components (Navbar, Footer)
- About page with mission, statistics, values, programs, and CTA sections
- Project documentation (`docs/PROJECT_STATUS.md`)
