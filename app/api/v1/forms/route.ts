import { prisma } from "@/lib/db/client";
import { z } from "zod";
import { apiSuccess, withErrorHandler } from "@/lib/api/response";
import { checkRateLimit } from "@/lib/api/security";
import { sendContactNotification, sendRfpNotification, sendConsultationNotification, sendJobApplicationNotification, sendNewsletterConfirmation } from "@/lib/email";

const formSchema = z.object({
  type: z.enum(["contact", "rfp", "consultation", "partner", "investor", "newsletter", "application"]),
  data: z.record(z.string(), z.string()),
});

const emailHandlers: Record<string, (data: Record<string, string>) => Promise<boolean>> = {
  contact: sendContactNotification,
  rfp: sendRfpNotification,
  consultation: sendConsultationNotification,
  application: sendJobApplicationNotification,
  newsletter: (d) => sendNewsletterConfirmation(d.email ?? ""),
};

export const POST = withErrorHandler(async (request: Request) => {
  checkRateLimit(request, 10);
  const body = formSchema.parse(await request.json());

  const submission = await prisma.formSubmission.create({
    data: { type: body.type, data: body.data, status: "new" },
  });

  const handler = emailHandlers[body.type];
  if (handler) await handler(body.data);

  return apiSuccess({ id: submission.id, message: "Submission received" }, 201);
});

export const GET = withErrorHandler(async (request: Request) => {
  checkRateLimit(request);
  const type = new URL(request.url).searchParams.get("type");
  const data = await prisma.formSubmission.findMany({
    where: type ? { type } : undefined,
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return apiSuccess(data);
});
