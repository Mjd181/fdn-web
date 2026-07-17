import { prisma } from "@/lib/db/client";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { requireApiAuth } from "@/lib/api/auth-guard";
import { checkRateLimit } from "@/lib/api/security";

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const key = new URL(request.url).searchParams.get("key");

  if (key) {
    const setting = await prisma.setting.findUnique({ where: { key } });
    return apiSuccess(setting ?? null);
  }

  const settings = await prisma.setting.findMany();
  return apiSuccess(settings);
});

export const PUT = withErrorHandler(async (request: Request) => {
  await requireApiAuth("settings.write");
  checkRateLimit(request, 20);
  const body = await request.json();
  const setting = await prisma.setting.upsert({
    where: { key: body.key },
    update: { value: body.value },
    create: { key: body.key, value: body.value },
  });
  return apiSuccess(setting);
});
