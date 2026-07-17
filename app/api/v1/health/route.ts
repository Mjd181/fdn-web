import { prisma } from "@/lib/db/client";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 30);

  const dbOk = await prisma.$queryRaw`SELECT 1`.then(() => true).catch(() => false);

  return apiSuccess({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version ?? "1.0.0",
    services: {
      database: dbOk ? "connected" : "disconnected",
      email: process.env.SMTP_HOST ? "configured" : "not_configured",
    },
  });
});
