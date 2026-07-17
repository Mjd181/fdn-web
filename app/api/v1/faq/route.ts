import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const { searchParams } = new URL(request.url);
  const params = parsePagination(searchParams);
  const category = searchParams.get("category");

  const where = {
    ...(category && { category }),
    ...(params.locale && { locale: params.locale }),
    ...(params.search && {
      OR: [
        { question: { contains: params.search, mode: "insensitive" as const } },
        { answer: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [data, total] = await Promise.all([
    prisma.fAQ.findMany({ where, ...getSkipTake(params), orderBy: { sortOrder: "asc" } }),
    prisma.fAQ.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const faq = await prisma.fAQ.create({ data: body });
  return apiSuccess(faq, 201);
});
