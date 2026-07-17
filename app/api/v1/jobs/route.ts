import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const params = parsePagination(new URL(request.url).searchParams);
  const where = params.status ? { status: params.status } : {};

  const [data, total] = await Promise.all([
    prisma.job.findMany({ where, ...getSkipTake(params), orderBy: { createdAt: "desc" } }),
    prisma.job.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const body = await request.json();
  const job = await prisma.job.create({ data: body });
  return apiSuccess(job, 201);
});
