import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { requireApiAuth } from "@/lib/api/auth-guard";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  await requireApiAuth("audit.read");
  checkRateLimit(request);
  const { searchParams } = new URL(request.url);
  const params = parsePagination(searchParams);
  const resource = searchParams.get("resource");
  const userId = searchParams.get("userId");

  const where = {
    ...(resource && { resource }),
    ...(userId && { userId }),
  };

  const [data, total] = await Promise.all([
    prisma.auditLog.findMany({ where, ...getSkipTake(params), orderBy: { createdAt: "desc" } }),
    prisma.auditLog.count({ where }),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});
