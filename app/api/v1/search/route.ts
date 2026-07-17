import { prisma } from "@/lib/db/client";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();
  const type = searchParams.get("type");
  const limit = Math.min(Number(searchParams.get("limit") ?? 20), 50);

  if (!q || q.length < 2) {
    return apiSuccess({ results: [], query: q });
  }

  const searchFilter = { contains: q, mode: "insensitive" as const };

  const [pages, services, projects, news, jobs, faqs] = await Promise.all([
    type && type !== "pages" ? [] : prisma.page.findMany({ where: { OR: [{ title: searchFilter }, { content: searchFilter }] }, take: limit, select: { id: true, slug: true, title: true, status: true } }),
    type && type !== "services" ? [] : prisma.service.findMany({ where: { OR: [{ title: searchFilter }, { description: searchFilter }] }, take: limit, select: { id: true, slug: true, title: true, status: true } }),
    type && type !== "projects" ? [] : prisma.project.findMany({ where: { OR: [{ title: searchFilter }, { description: searchFilter }] }, take: limit, select: { id: true, slug: true, title: true, status: true } }),
    type && type !== "news" ? [] : prisma.news.findMany({ where: { OR: [{ title: searchFilter }, { excerpt: searchFilter }] }, take: limit, select: { id: true, slug: true, title: true, status: true } }),
    type && type !== "jobs" ? [] : prisma.job.findMany({ where: { OR: [{ title: searchFilter }, { description: searchFilter }] }, take: limit, select: { id: true, slug: true, title: true, status: true } }),
    type && type !== "faq" ? [] : prisma.fAQ.findMany({ where: { OR: [{ question: searchFilter }, { answer: searchFilter }] }, take: limit, select: { id: true, slug: true, question: true, category: true } }),
  ]);

  return apiSuccess({
    query: q,
    results: [
      ...pages.map((p) => ({ ...p, type: "page", url: `/admin/pages/${p.id}` })),
      ...services.map((s) => ({ ...s, type: "service", url: `/admin/services/${s.id}` })),
      ...projects.map((p) => ({ ...p, type: "project", url: `/admin/projects/${p.id}` })),
      ...news.map((n) => ({ ...n, type: "news", url: `/admin/news/${n.id}` })),
      ...jobs.map((j) => ({ ...j, type: "job", url: `/admin/careers/${j.id}` })),
      ...faqs.map((f) => ({ id: f.id, slug: f.slug, title: f.question, type: "faq", url: `/faq#${f.slug}` })),
    ],
  });
});
