import { prisma } from "@/lib/db/client";
import type {
  CMSApplication,
  CMSFormSubmission,
  CMSJob,
  CMSMedia,
  CMSNews,
  CMSPage,
  CMSProject,
  CMSService,
  CMSStore,
  CMSUser,
  AuditLog,
  TranslationEntry,
  WebsiteSettings,
} from "@/lib/cms/types";
import { getDefaultStore } from "@/lib/cms/store/seed";

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function mapUser(u: {
  id: string; email: string; name: string; passwordHash: string; role: string;
  customPermissions: string[]; avatar: string | null; active: boolean;
  createdAt: Date; updatedAt: Date; lastLogin: Date | null;
}): CMSUser {
  return {
    id: u.id, email: u.email, name: u.name, passwordHash: u.passwordHash,
    role: u.role as CMSUser["role"],
    customPermissions: u.customPermissions as CMSUser["customPermissions"],
    avatar: u.avatar ?? undefined, active: u.active,
    createdAt: u.createdAt.toISOString(), updatedAt: u.updatedAt.toISOString(),
    lastLogin: u.lastLogin?.toISOString(),
  };
}

function mapPage(p: {
  id: string; slug: string; title: string; content: string; status: string;
  locale: string; seoTitle: string | null; seoDescription: string | null;
  seoKeywords: string[]; ogImage: string | null; authorId: string | null;
  createdAt: Date; updatedAt: Date; publishedAt: Date | null;
}): CMSPage {
  return {
    id: p.id, slug: p.slug, title: p.title, content: p.content,
    status: p.status as CMSPage["status"], locale: p.locale as CMSPage["locale"],
    seo: { title: p.seoTitle ?? p.title, description: p.seoDescription ?? "", keywords: p.seoKeywords, ogImage: p.ogImage ?? undefined },
    authorId: p.authorId ?? "", createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(), publishedAt: p.publishedAt?.toISOString(),
  };
}

function mapService(s: {
  id: string; slug: string; title: string; shortTitle: string | null;
  category: string | null; description: string; icon: string | null;
  heroImage: string | null; status: string; locale: string;
  seoTitle: string | null; seoDescription: string | null; seoKeywords: string[];
  createdAt: Date; updatedAt: Date;
}): CMSService {
  return {
    id: s.id, slug: s.slug, title: s.title, shortTitle: s.shortTitle ?? s.title,
    category: s.category ?? "", description: s.description, icon: s.icon ?? "technology",
    heroImage: s.heroImage ?? "", status: s.status as CMSService["status"],
    locale: s.locale as CMSService["locale"],
    seo: { title: s.seoTitle ?? s.title, description: s.seoDescription ?? "", keywords: s.seoKeywords },
    createdAt: s.createdAt.toISOString(), updatedAt: s.updatedAt.toISOString(),
  };
}

function mapProject(p: {
  id: string; slug: string; title: string; client: string | null;
  category: string | null; description: string; location: string | null;
  heroImage: string | null; gallery: unknown; timeline: unknown; downloads: unknown;
  status: string; featured: boolean; locale: string;
  seoTitle: string | null; seoDescription: string | null; seoKeywords: string[];
  createdAt: Date; updatedAt: Date;
}): CMSProject {
  return {
    id: p.id, slug: p.slug, title: p.title, client: p.client ?? "",
    category: p.category ?? "", description: p.description, location: p.location ?? "",
    heroImage: p.heroImage ?? "", gallery: p.gallery as CMSProject["gallery"],
    timeline: p.timeline as CMSProject["timeline"], downloads: p.downloads as CMSProject["downloads"],
    status: p.status as CMSProject["status"], featured: p.featured,
    locale: p.locale as CMSProject["locale"],
    seo: { title: p.seoTitle ?? p.title, description: p.seoDescription ?? "", keywords: p.seoKeywords },
    createdAt: p.createdAt.toISOString(), updatedAt: p.updatedAt.toISOString(),
  };
}

function mapNews(n: {
  id: string; slug: string; title: string; excerpt: string | null; content: string;
  category: string | null; tags: string[]; featuredImage: string | null;
  authorId: string | null; authorName: string | null; status: string; featured: boolean;
  locale: string; seoTitle: string | null; seoDescription: string | null; seoKeywords: string[];
  publishDate: Date | null; scheduledDate: Date | null; createdAt: Date; updatedAt: Date;
}): CMSNews {
  return {
    id: n.id, slug: n.slug, title: n.title, excerpt: n.excerpt ?? "",
    content: n.content, category: n.category ?? "", tags: n.tags,
    featuredImage: n.featuredImage ?? "", authorId: n.authorId ?? "",
    authorName: n.authorName ?? "", status: n.status as CMSNews["status"],
    featured: n.featured, locale: n.locale as CMSNews["locale"],
    seo: { title: n.seoTitle ?? n.title, description: n.seoDescription ?? "", keywords: n.seoKeywords, ogImage: n.featuredImage ?? undefined },
    publishDate: n.publishDate?.toISOString() ?? n.createdAt.toISOString(),
    scheduledDate: n.scheduledDate?.toISOString(),
    createdAt: n.createdAt.toISOString(), updatedAt: n.updatedAt.toISOString(),
  };
}

function mapMedia(m: {
  id: string; name: string; type: string; url: string; folder: string;
  size: number; mimeType: string | null; alt: string | null; uploadedBy: string | null;
  createdAt: Date;
}): CMSMedia {
  return {
    id: m.id, name: m.name, type: m.type as CMSMedia["type"], url: m.url,
    folder: m.folder, size: m.size, mimeType: m.mimeType ?? "application/octet-stream",
    alt: m.alt ?? undefined, uploadedBy: m.uploadedBy ?? "", createdAt: m.createdAt.toISOString(),
  };
}

function mapJob(j: {
  id: string; slug: string; title: string; department: string | null;
  location: string | null; employmentType: string | null; description: string;
  status: string; locale: string; createdAt: Date; updatedAt: Date;
}): CMSJob {
  return {
    id: j.id, slug: j.slug, title: j.title, department: j.department ?? "",
    location: j.location ?? "", employmentType: j.employmentType ?? "",
    description: j.description, status: j.status as CMSJob["status"],
    locale: j.locale as CMSJob["locale"],
    createdAt: j.createdAt.toISOString(), updatedAt: j.updatedAt.toISOString(),
  };
}

function mapApplication(a: {
  id: string; jobId: string | null; jobTitle: string | null;
  firstName: string; lastName: string; email: string; phone: string | null;
  resumeUrl: string | null; coverLetter: string | null; status: string;
  createdAt: Date; updatedAt: Date;
}): CMSApplication {
  return {
    id: a.id, jobId: a.jobId ?? "", jobTitle: a.jobTitle ?? "",
    firstName: a.firstName, lastName: a.lastName, email: a.email,
    phone: a.phone ?? "", resumeUrl: a.resumeUrl ?? undefined,
    coverLetter: a.coverLetter ?? undefined,
    status: a.status as CMSApplication["status"],
    createdAt: a.createdAt.toISOString(), updatedAt: a.updatedAt.toISOString(),
  };
}

function mapFormSubmission(f: {
  id: string; type: string; data: unknown; status: string; createdAt: Date;
}): CMSFormSubmission {
  return {
    id: f.id, type: f.type as CMSFormSubmission["type"],
    data: f.data as Record<string, string>, status: f.status as CMSFormSubmission["status"],
    createdAt: f.createdAt.toISOString(),
  };
}

function mapAuditLog(a: {
  id: string; userId: string | null; userName: string | null; action: string;
  resource: string; resourceId: string | null; details: string | null; ip: string | null;
  createdAt: Date;
}): AuditLog {
  return {
    id: a.id, userId: a.userId ?? "", userName: a.userName ?? "",
    action: a.action as AuditLog["action"], resource: a.resource,
    resourceId: a.resourceId ?? undefined, details: a.details ?? undefined,
    ip: a.ip ?? undefined, createdAt: a.createdAt.toISOString(),
  };
}

function mapTranslation(t: {
  id: string; key: string; locale: string; value: string; namespace: string; updatedAt: Date;
}): TranslationEntry {
  return {
    id: t.id, key: t.key, locale: t.locale as TranslationEntry["locale"],
    value: t.value, namespace: t.namespace, updatedAt: t.updatedAt.toISOString(),
  };
}

export async function readStoreFromDb(): Promise<CMSStore> {
  const [
    users, pages, services, projects, news, media, jobs,
    applications, formSubmissions, auditLogs, translations, settingsRows, passwordResetTokens,
  ] = await Promise.all([
    prisma.user.findMany(), prisma.page.findMany(), prisma.service.findMany(),
    prisma.project.findMany(), prisma.news.findMany(), prisma.media.findMany(),
    prisma.job.findMany(), prisma.application.findMany(), prisma.formSubmission.findMany(),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 500 }),
    prisma.translation.findMany(), prisma.setting.findMany(), prisma.passwordResetToken.findMany(),
  ]);

  const settingsRow = settingsRows.find((s) => s.key === "website");
  const settings: WebsiteSettings = settingsRow
    ? (settingsRow.value as unknown as WebsiteSettings)
    : getDefaultStore().settings;

  return {
    users: users.map(mapUser), pages: pages.map(mapPage), services: services.map(mapService),
    projects: projects.map(mapProject), news: news.map(mapNews), media: media.map(mapMedia),
    jobs: jobs.map(mapJob), applications: applications.map(mapApplication),
    formSubmissions: formSubmissions.map(mapFormSubmission), auditLogs: auditLogs.map(mapAuditLog),
    translations: translations.map(mapTranslation),
    passwordResetTokens: passwordResetTokens.map((t) => ({
      token: t.token, userId: t.userId, expiresAt: t.expiresAt.toISOString(),
    })),
    settings,
  };
}

export async function logAuditToDb(params: {
  userId?: string; userName?: string; action: string; resource: string;
  resourceId?: string; details?: string; ip?: string;
}) {
  await prisma.auditLog.create({ data: params });
}
