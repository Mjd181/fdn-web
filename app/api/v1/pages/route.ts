import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake, buildOrderBy } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const { searchParams } = new URL(request.url);
  const params = parsePagination(searchParams);

  const where = {
    ...(params.status && { status: params.status }),
    ...(params.locale && { locale: params.locale }),
    ...(params.search && {
      OR: [
        { title: { contains: params.search, mode: "insensitive" as const } },
        { slug: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [data, total] = await Promise.all([
    prisma.page.findMany({ where, ...getSkipTake(params), orderBy: buildOrderBy(params.sort, params.order) }),
    prisma.page.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const page = await prisma.page.create({
    data: {
      slug: body.slug,
      title: body.title,
      content: body.content ?? "",
      status: body.status ?? "draft",
      locale: body.locale ?? "en",
      seoTitle: body.seo?.title,
      seoDescription: body.seo?.description,
      seoKeywords: body.seo?.keywords ?? [],
      ogImage: body.seo?.ogImage,
      authorId: body.authorId,
      publishedAt: body.status === "published" ? new Date() : null,
    },
  });
  return apiSuccess(page, 201);
});
