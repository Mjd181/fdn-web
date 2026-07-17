import { prisma } from "@/lib/db/client";
import { apiSuccess, withErrorHandler, ApiError } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";

type Params = { params: Promise<{ id: string }> };

export const GET = withErrorHandler(async (_request: Request, { params }: Params) => {
  const { id } = await params;
  const office = await prisma.office.findUnique({ where: { id } });
  if (!office) throw new ApiError(404, "Office not found", "NOT_FOUND");
  return apiSuccess(office);
});

export const PUT = withErrorHandler(async (request: Request, { params }: Params) => {
  checkRateLimit(request, 20);
  const { id } = await params;
  const body = await request.json();
  const office = await prisma.office.update({ where: { id }, data: body });
  return apiSuccess(office);
});

export const PATCH = withErrorHandler(async (request: Request, { params }: Params) => {
  checkRateLimit(request, 20);
  const { id } = await params;
  const body = await request.json();
  const office = await prisma.office.update({ where: { id }, data: body });
  return apiSuccess(office);
});

export const DELETE = withErrorHandler(async (_request: Request, { params }: Params) => {
  const { id } = await params;
  await prisma.office.delete({ where: { id } });
  return apiSuccess({ deleted: true });
});
