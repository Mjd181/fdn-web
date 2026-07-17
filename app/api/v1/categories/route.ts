import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const { searchParams } = new URL(request.url);
  const params = parsePagination(searchParams);
  const type = searchParams.get("type");

  const where = {
    ...(type && { type }),
    ...(params.locale && { locale: params.locale }),
  };

  const [data, total] = await Promise.all([
    prisma.category.findMany({ where, ...getSkipTake(params), orderBy: { name: "asc" } }),
    prisma.category.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const category = await prisma.category.create({ data: body });
  return apiSuccess(category, 201);
});
