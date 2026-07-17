import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const params = parsePagination(new URL(request.url).searchParams);
  const category = new URL(request.url).searchParams.get("category");
  const where = category ? { category } : {};

  const [data, total] = await Promise.all([
    prisma.partner.findMany({ where, ...getSkipTake(params), orderBy: { name: "asc" } }),
    prisma.partner.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const partner = await prisma.partner.create({ data: body });
  return apiSuccess(partner, 201);
});
