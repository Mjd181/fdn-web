import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const params = parsePagination(new URL(request.url).searchParams);
  const type = new URL(request.url).searchParams.get("type");
  const where = type ? { type } : {};

  const [data, total] = await Promise.all([
    prisma.investorDocument.findMany({ where, ...getSkipTake(params), orderBy: { createdAt: "desc" } }),
    prisma.investorDocument.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const doc = await prisma.investorDocument.create({ data: body });
  return apiSuccess(doc, 201);
});
