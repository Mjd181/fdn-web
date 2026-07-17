"use server";

import { redirect } from "next/navigation";
import { logAudit } from "../audit";
import { verifyPassword, hashPassword, validatePassword } from "../auth/password";
import { createSession, clearSession, setSessionCookie } from "../auth/session";
import { getSession } from "../auth/get-session";
import { signIn } from "@/lib/auth";
import { isDatabaseConfigured } from "../store";
import { hasPermission } from "../permissions";
import { readStore, updateStore, generateId } from "../store";
import type { Permission, Role } from "../types";

export async function loginAction(formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  const store = await readStore();
  const user = store.users.find((u) => u.email === email && u.active);

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Invalid email or password" };
  }

  if (isDatabaseConfigured()) {
    try {
      await signIn("credentials", { email, password, redirect: false });
    } catch {
      // fall through to legacy session
    }
  }

  const now = new Date().toISOString();
  await updateStore((s) => {
    const u = s.users.find((x) => x.id === user.id);
    if (u) u.lastLogin = now;
  });

  const sessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    customPermissions: user.customPermissions,
    avatar: user.avatar,
    active: user.active,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    lastLogin: user.lastLogin,
  };
  const token = await createSession(sessionUser);
  await setSessionCookie(token);

  await logAudit({
    userId: user.id,
    userName: user.name,
    action: "login",
    resource: "auth",
  });

  redirect("/admin");
}

export async function logoutAction() {
  const session = await getSession();
  if (session) {
    await logAudit({
      userId: session.id,
      userName: session.name,
      action: "logout",
      resource: "auth",
    });
  }
  await clearSession();
  redirect("/admin/login");
}

export async function forgotPasswordAction(formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  if (!email) return { error: "Email is required" };

  const store = await readStore();
  const user = store.users.find((u) => u.email === email);
  if (!user) return { success: true }; // Don't reveal if email exists

  const token = generateId();
  const expiresAt = new Date(Date.now() + 3600000).toISOString();

  await updateStore((s) => {
    s.passwordResetTokens = s.passwordResetTokens.filter((t) => t.userId !== user.id);
    s.passwordResetTokens.push({ token, userId: user.id, expiresAt });
  });

  // Email-ready: in production, send email with reset link
  return { success: true, devToken: token };
}

export async function resetPasswordAction(formData: FormData) {
  const token = formData.get("token") as string;
  const password = formData.get("password") as string;
  const confirm = formData.get("confirm") as string;

  if (!token || !password) return { error: "All fields are required" };
  if (password !== confirm) return { error: "Passwords do not match" };

  const pwError = validatePassword(password);
  if (pwError) return { error: pwError };

  const store = await readStore();
  const resetToken = store.passwordResetTokens.find(
    (t) => t.token === token && new Date(t.expiresAt) > new Date(),
  );
  if (!resetToken) return { error: "Invalid or expired reset link" };

  const hash = await hashPassword(password);
  await updateStore((s) => {
    const user = s.users.find((u) => u.id === resetToken.userId);
    if (user) {
      user.passwordHash = hash;
      user.updatedAt = new Date().toISOString();
    }
    s.passwordResetTokens = s.passwordResetTokens.filter((t) => t.token !== token);
  });

  return { success: true };
}

export async function changePasswordAction(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: "Not authenticated" };

  const current = formData.get("current") as string;
  const password = formData.get("password") as string;
  const confirm = formData.get("confirm") as string;

  if (!current || !password) return { error: "All fields are required" };
  if (password !== confirm) return { error: "Passwords do not match" };

  const pwError = validatePassword(password);
  if (pwError) return { error: pwError };

  const store = await readStore();
  const user = store.users.find((u) => u.id === session.id);
  if (!user || !(await verifyPassword(current, user.passwordHash))) {
    return { error: "Current password is incorrect" };
  }

  const hash = await hashPassword(password);
  await updateStore((s) => {
    const u = s.users.find((x) => x.id === session.id);
    if (u) {
      u.passwordHash = hash;
      u.updatedAt = new Date().toISOString();
    }
  });

  await logAudit({
    userId: session.id,
    userName: session.name,
    action: "settings_change",
    resource: "auth",
    details: "Password changed",
  });

  return { success: true };
}

export async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function requirePermission(permission: Permission) {
  const session = await requireSession();
  if (!hasPermission(session.role, permission, session.customPermissions)) {
    redirect("/admin");
  }
  return session;
}

export async function getDashboardStats() {
  const store = await readStore();
  return {
    pages: store.pages.length,
    services: store.services.length,
    projects: store.projects.length,
    news: store.news.length,
    jobs: store.jobs.length,
    applications: store.applications.length,
    media: store.media.length,
    users: store.users.length,
    forms: store.formSubmissions.filter((f) => f.status === "new").length,
    publishedNews: store.news.filter((n) => n.status === "published").length,
    draftContent: [
      ...store.pages,
      ...store.services,
      ...store.projects,
      ...store.news,
    ].filter((c) => c.status === "draft").length,
  };
}

export async function getStoreData() {
  return readStore();
}

export async function deleteResource(
  collection: keyof Pick<ReturnType<typeof Object>, never> | "pages" | "services" | "projects" | "news" | "jobs" | "media" | "users",
  id: string,
) {
  const session = await requireSession();
  await updateStore((store) => {
    const arr = store[collection as "pages"] as { id: string }[];
    const idx = arr.findIndex((item) => item.id === id);
    if (idx >= 0) arr.splice(idx, 1);
  });
  await logAudit({
    userId: session.id,
    userName: session.name,
    action: "delete",
    resource: collection,
    resourceId: id,
  });
}

export async function updateUserRole(userId: string, role: Role, customPermissions?: Permission[]) {
  const session = await requirePermission("users.write");
  await updateStore((store) => {
    const user = store.users.find((u) => u.id === userId);
    if (user) {
      user.role = role;
      user.customPermissions = customPermissions;
      user.updatedAt = new Date().toISOString();
    }
  });
  await logAudit({
    userId: session.id,
    userName: session.name,
    action: "role_change",
    resource: "users",
    resourceId: userId,
    details: `Role changed to ${role}`,
  });
}

export async function exportFormsCSV(type?: string) {
  await requirePermission("forms.export");
  const store = await readStore();
  const submissions = type
    ? store.formSubmissions.filter((f) => f.type === type)
    : store.formSubmissions;

  const headers = ["id", "type", "status", "createdAt", "data"];
  const rows = submissions.map((s) =>
    [s.id, s.type, s.status, s.createdAt, JSON.stringify(s.data)].join(","),
  );
  return [headers.join(","), ...rows].join("\n");
}

export async function updateSettings(formData: FormData) {
  const session = await requirePermission("settings.write");
  await updateStore((store) => {
    store.settings.companyName = formData.get("companyName") as string;
    store.settings.email = formData.get("email") as string;
    store.settings.phone = formData.get("phone") as string;
    store.settings.address = formData.get("address") as string;
    store.settings.tagline = formData.get("tagline") as string;
    store.settings.description = formData.get("description") as string;
    store.settings.social.linkedin = formData.get("linkedin") as string;
    store.settings.social.twitter = formData.get("twitter") as string;
    store.settings.analytics.googleAnalyticsId = (formData.get("gaId") as string) || undefined;
  });
  await logAudit({
    userId: session.id,
    userName: session.name,
    action: "settings_change",
    resource: "settings",
  });
  return { success: true };
}
