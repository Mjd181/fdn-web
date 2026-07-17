import { prisma } from "@/lib/db/client";
import { parsePagination, paginatedResponse, getSkipTake } from "@/lib/api/pagination";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { requireApiAuth } from "@/lib/api/auth-guard";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  await requireApiAuth("users.read");
  checkRateLimit(request);
  const params = parsePagination(new URL(request.url).searchParams);

  const [data, total] = await Promise.all([
    prisma.user.findMany({
      ...getSkipTake(params),
      orderBy: { createdAt: "desc" },
      select: {
        id: true, email: true, name: true, role: true,
        customPermissions: true, avatar: true, active: true,
        lastLogin: true, createdAt: true, updatedAt: true,
      },
    }),
    prisma.user.count(),
  ]);

  return apiSuccess(paginatedResponse(data, total, params));
});
