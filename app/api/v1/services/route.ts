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
    ...(params.category && { category: params.category }),
    ...(params.search && {
      OR: [
        { title: { contains: params.search, mode: "insensitive" as const } },
        { description: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [data, total] = await Promise.all([
    prisma.service.findMany({ where, ...getSkipTake(params), orderBy: buildOrderBy(params.sort, params.order) }),
    prisma.service.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const service = await prisma.service.create({ data: body });
  return apiSuccess(service, 201);
});
