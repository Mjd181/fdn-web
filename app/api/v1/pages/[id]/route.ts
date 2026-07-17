import { prisma } from "@/lib/db/client";
import { apiSuccess, ApiError, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";
import { requireApiAuth } from "@/lib/api/auth-guard";

type Ctx = { params: Promise<{ id: string }> };

export const GET = withErrorHandler(async (_request: Request, context: Ctx) => {
  checkRateLimit(_request);
  const { id } = await context.params;
  const page = await prisma.page.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!page) throw new ApiError(404, "Page not found", "NOT_FOUND");
  return apiSuccess(page);
});

export const PUT = withErrorHandler(async (request: Request, context: Ctx) => {
  await requireApiAuth("pages.write");
  const { id } = await context.params;
  const body = await request.json();
  const page = await prisma.page.update({
    where: { id },
    data: {
      slug: body.slug,
      title: body.title,
      content: body.content,
      status: body.status,
      locale: body.locale,
      seoTitle: body.seo?.title,
      seoDescription: body.seo?.description,
      seoKeywords: body.seo?.keywords,
      ogImage: body.seo?.ogImage,
      publishedAt: body.status === "published" ? new Date() : undefined,
    },
  });
  return apiSuccess(page);
});

export const PATCH = PUT;

export const DELETE = withErrorHandler(async (_request: Request, context: Ctx) => {
  await requireApiAuth("pages.delete");
  const { id } = await context.params;
  await prisma.page.delete({ where: { id } });
  return apiSuccess({ deleted: true });
});
