import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const { searchParams } = new URL(request.url);
  const params = parsePagination(searchParams);
  const folder = searchParams.get("folder");
  const type = searchParams.get("type");

  const where = {
    ...(folder && { folder }),
    ...(type && { type }),
    ...(params.search && { name: { contains: params.search, mode: "insensitive" as const } }),
  };

  const [data, total] = await Promise.all([
    prisma.media.findMany({ where, ...getSkipTake(params), orderBy: { createdAt: "desc" } }),
    prisma.media.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});
