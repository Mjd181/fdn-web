import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? "localhost",
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: process.env.SMTP_USER
    ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    : undefined,
});

type EmailOptions = {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
};

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  if (!process.env.SMTP_HOST && process.env.NODE_ENV === "production") {
    console.warn("[Email] SMTP not configured");
    return false;
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? "FDN <noreply@fdn.org>",
      to: Array.isArray(options.to) ? options.to.join(", ") : options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
      replyTo: options.replyTo,
    });
    return true;
  } catch (error) {
    console.error("[Email] Send failed:", error);
    return false;
  }
}

export async function sendContactNotification(data: Record<string, string>) {
  return sendEmail({
    to: process.env.CONTACT_EMAIL ?? "hello@fdn.org",
    subject: `New Contact: ${data.name ?? "Unknown"}`,
    html: `<h2>New Contact Message</h2><pre>${JSON.stringify(data, null, 2)}</pre>`,
    replyTo: data.email,
  });
}

export async function sendJobApplicationNotification(data: Record<string, string>) {
  return sendEmail({
    to: process.env.HR_EMAIL ?? "careers@fdn.org",
    subject: `New Application: ${data.jobTitle ?? "Position"}`,
    html: `<h2>New Job Application</h2><pre>${JSON.stringify(data, null, 2)}</pre>`,
    replyTo: data.email,
  });
}

export async function sendRfpNotification(data: Record<string, string>) {
  return sendEmail({
    to: process.env.SALES_EMAIL ?? "sales@fdn.org",
    subject: `New RFP: ${data.company ?? "Unknown"}`,
    html: `<h2>New Request for Proposal</h2><pre>${JSON.stringify(data, null, 2)}</pre>`,
    replyTo: data.contactEmail ?? data.email,
  });
}

export async function sendConsultationNotification(data: Record<string, string>) {
  return sendEmail({
    to: process.env.SALES_EMAIL ?? "sales@fdn.org",
    subject: `Consultation Request: ${data.service ?? "General"}`,
    html: `<h2>New Consultation Request</h2><pre>${JSON.stringify(data, null, 2)}</pre>`,
    replyTo: data.email,
  });
}

export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  return sendEmail({
    to: email,
    subject: "Reset your FDN CMS password",
    html: `<p>Click the link below to reset your password:</p><p><a href="${resetUrl}">${resetUrl}</a></p><p>This link expires in 1 hour.</p>`,
  });
}

export async function sendNewsletterConfirmation(email: string) {
  return sendEmail({
    to: email,
    subject: "Welcome to FDN Newsletter",
    html: `<p>Thank you for subscribing to FDN updates.</p>`,
  });
}
