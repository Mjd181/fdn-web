import { saveUpload } from "@/lib/storage";
import { apiSuccess, withErrorHandler, ApiError } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";
import { requireApiAuth } from "@/lib/api/auth-guard";

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 20);
  const user = await requireApiAuth("media.write").catch(() => null);

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  if (!file) throw new ApiError(400, "No file provided", "NO_FILE");

  const folder = (formData.get("folder") as string) ?? "uploads";
  const category = formData.get("category") as "image" | "document" | "video" | "resume" | "certificate" | null;

  const media = await saveUpload(file, {
    folder,
    category: category ?? undefined,
    uploadedBy: user?.id,
  });

  return apiSuccess(media, 201);
});
