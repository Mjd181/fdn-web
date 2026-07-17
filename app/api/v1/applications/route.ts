import { prisma } from "@/lib/db/client";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const status = new URL(request.url).searchParams.get("status");
  const data = await prisma.application.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return apiSuccess(data);
});

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 10);
  const body = await request.json();
  const app = await prisma.application.create({ data: body });
  return apiSuccess(app, 201);
});
