import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const params = parsePagination(new URL(request.url).searchParams);
  const category = new URL(request.url).searchParams.get("category");

  const where = {
    ...(category && { category }),
    ...(params.search && {
      OR: [
        { name: { contains: params.search, mode: "insensitive" as const } },
        { city: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [data, total] = await Promise.all([
    prisma.office.findMany({ where, ...getSkipTake(params), orderBy: { name: "asc" } }),
    prisma.office.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const office = await prisma.office.create({ data: body });
  return apiSuccess(office, 201);
});
