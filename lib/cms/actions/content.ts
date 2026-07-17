"use server";

import { redirect } from "next/navigation";
import { logAudit } from "../audit";
import { requirePermission, requireSession } from "./auth";
import { generateId, readStore, updateStore } from "../store";
import type {
  CMSFormSubmission,
  CMSJob,
  CMSMedia,
  CMSNews,
  CMSPage,
  CMSProject,
  CMSService,
  ContentStatus,
  InterviewStatus,
  Locale,
  Permission,
} from "../types";

async function audit(session: Awaited<ReturnType<typeof requireSession>>, action: Parameters<typeof logAudit>[0]["action"], resource: string, resourceId?: string, details?: string) {
  await logAudit({ userId: session.id, userName: session.name, action, resource, resourceId, details });
}

export async function savePage(formData: FormData) {
  const session = await requirePermission("pages.write");
  const id = formData.get("id") as string | null;
  const now = new Date().toISOString();

  await updateStore((store) => {
    const data: CMSPage = {
      id: id ?? generateId(),
      slug: formData.get("slug") as string,
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      status: formData.get("status") as ContentStatus,
      locale: formData.get("locale") as Locale,
      seo: {
        title: formData.get("seoTitle") as string,
        description: formData.get("seoDescription") as string,
        keywords: (formData.get("seoKeywords") as string).split(",").map((k) => k.trim()).filter(Boolean),
        ogImage: (formData.get("ogImage") as string) || undefined,
      },
      authorId: session.id,
      createdAt: id ? store.pages.find((p) => p.id === id)?.createdAt ?? now : now,
      updatedAt: now,
      publishedAt: formData.get("status") === "published" ? now : undefined,
    };

    if (id) {
      const idx = store.pages.findIndex((p) => p.id === id);
      if (idx >= 0) store.pages[idx] = data;
    } else {
      store.pages.push(data);
    }
  });

  await audit(session, id ? "edit" : "create", "pages", id ?? undefined);
  redirect("/admin/pages");
}

export async function saveService(formData: FormData) {
  const session = await requirePermission("services.write");
  const id = formData.get("id") as string | null;
  const now = new Date().toISOString();

  await updateStore((store) => {
    const data: CMSService = {
      id: id ?? generateId(),
      slug: formData.get("slug") as string,
      title: formData.get("title") as string,
      shortTitle: formData.get("shortTitle") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
      icon: formData.get("icon") as string,
      heroImage: formData.get("heroImage") as string,
      status: formData.get("status") as ContentStatus,
      locale: formData.get("locale") as Locale,
      seo: {
        title: formData.get("seoTitle") as string,
        description: formData.get("seoDescription") as string,
        keywords: (formData.get("seoKeywords") as string).split(",").map((k) => k.trim()).filter(Boolean),
      },
      createdAt: id ? store.services.find((s) => s.id === id)?.createdAt ?? now : now,
      updatedAt: now,
    };

    if (id) {
      const idx = store.services.findIndex((s) => s.id === id);
      if (idx >= 0) store.services[idx] = data;
    } else {
      store.services.push(data);
    }
  });

  await audit(session, id ? "edit" : "create", "services", id ?? undefined);
  redirect("/admin/services");
}

export async function saveProject(formData: FormData) {
  const session = await requirePermission("projects.write");
  const id = formData.get("id") as string | null;
  const now = new Date().toISOString();

  await updateStore((store) => {
    const data: CMSProject = {
      id: id ?? generateId(),
      slug: formData.get("slug") as string,
      title: formData.get("title") as string,
      client: formData.get("client") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
      location: formData.get("location") as string,
      heroImage: formData.get("heroImage") as string,
      gallery: id ? store.projects.find((p) => p.id === id)?.gallery ?? [] : [],
      timeline: id ? store.projects.find((p) => p.id === id)?.timeline ?? [] : [],
      downloads: id ? store.projects.find((p) => p.id === id)?.downloads ?? [] : [],
      status: formData.get("status") as ContentStatus,
      featured: formData.get("featured") === "on",
      locale: formData.get("locale") as Locale,
      seo: {
        title: formData.get("seoTitle") as string,
        description: formData.get("seoDescription") as string,
        keywords: (formData.get("seoKeywords") as string).split(",").map((k) => k.trim()).filter(Boolean),
      },
      createdAt: id ? store.projects.find((p) => p.id === id)?.createdAt ?? now : now,
      updatedAt: now,
    };

    if (id) {
      const idx = store.projects.findIndex((p) => p.id === id);
      if (idx >= 0) store.projects[idx] = data;
    } else {
      store.projects.push(data);
    }
  });

  await audit(session, id ? "edit" : "create", "projects", id ?? undefined);
  redirect("/admin/projects");
}

export async function saveNews(formData: FormData) {
  const session = await requirePermission("news.write");
  const id = formData.get("id") as string | null;
  const now = new Date().toISOString();

  await updateStore((store) => {
    const data: CMSNews = {
      id: id ?? generateId(),
      slug: formData.get("slug") as string,
      title: formData.get("title") as string,
      excerpt: formData.get("excerpt") as string,
      content: formData.get("content") as string,
      category: formData.get("category") as string,
      tags: (formData.get("tags") as string).split(",").map((t) => t.trim()).filter(Boolean),
      featuredImage: formData.get("featuredImage") as string,
      authorId: session.id,
      authorName: session.name,
      status: formData.get("status") as ContentStatus,
      featured: formData.get("featured") === "on",
      locale: formData.get("locale") as Locale,
      seo: {
        title: formData.get("seoTitle") as string,
        description: formData.get("seoDescription") as string,
        keywords: (formData.get("seoKeywords") as string).split(",").map((k) => k.trim()).filter(Boolean),
        ogImage: (formData.get("featuredImage") as string) || undefined,
      },
      publishDate: formData.get("publishDate") as string,
      scheduledDate: (formData.get("scheduledDate") as string) || undefined,
      createdAt: id ? store.news.find((n) => n.id === id)?.createdAt ?? now : now,
      updatedAt: now,
    };

    if (id) {
      const idx = store.news.findIndex((n) => n.id === id);
      if (idx >= 0) store.news[idx] = data;
    } else {
      store.news.push(data);
    }
  });

  await audit(session, formData.get("status") === "published" ? "publish" : id ? "edit" : "create", "news", id ?? undefined);
  redirect("/admin/news");
}

export async function saveJob(formData: FormData) {
  const session = await requirePermission("careers.write");
  const id = formData.get("id") as string | null;
  const now = new Date().toISOString();

  await updateStore((store) => {
    const data: CMSJob = {
      id: id ?? generateId(),
      slug: formData.get("slug") as string,
      title: formData.get("title") as string,
      department: formData.get("department") as string,
      location: formData.get("location") as string,
      employmentType: formData.get("employmentType") as string,
      description: formData.get("description") as string,
      status: formData.get("status") as ContentStatus,
      locale: formData.get("locale") as Locale,
      createdAt: id ? store.jobs.find((j) => j.id === id)?.createdAt ?? now : now,
      updatedAt: now,
    };

    if (id) {
      const idx = store.jobs.findIndex((j) => j.id === id);
      if (idx >= 0) store.jobs[idx] = data;
    } else {
      store.jobs.push(data);
    }
  });

  await audit(session, id ? "edit" : "create", "careers", id ?? undefined);
  redirect("/admin/careers");
}

export async function updateApplicationStatus(id: string, status: InterviewStatus) {
  const session = await requirePermission("applications.write");
  await updateStore((store) => {
    const app = store.applications.find((a) => a.id === id);
    if (app) {
      app.status = status;
      app.updatedAt = new Date().toISOString();
    }
  });
  await audit(session, "edit", "applications", id, `Status: ${status}`);
}

export async function updateFormStatus(id: string, status: CMSFormSubmission["status"]) {
  await requirePermission("forms.read");
  await updateStore((store) => {
    const form = store.formSubmissions.find((f) => f.id === id);
    if (form) form.status = status;
  });
}

export async function saveUser(formData: FormData) {
  const session = await requirePermission("users.write");
  const id = formData.get("id") as string | null;
  const now = new Date().toISOString();
  const { hashPassword } = await import("../auth/password");
  const role = formData.get("role") as import("../types").Role;

  const password = formData.get("password") as string;
  let passwordHash: string | undefined;
  if (password) {
    passwordHash = await hashPassword(password);
  } else if (!id) {
    return { error: "Password is required for new users" };
  }

  await updateStore((store) => {
    if (id) {
      const idx = store.users.findIndex((u) => u.id === id);
      if (idx >= 0) {
        store.users[idx] = {
          ...store.users[idx],
          email: (formData.get("email") as string).toLowerCase(),
          name: formData.get("name") as string,
          role,
          active: formData.get("active") === "on",
          updatedAt: now,
          ...(passwordHash ? { passwordHash } : {}),
        };
      }
    } else {
      store.users.push({
        id: generateId(),
        email: (formData.get("email") as string).toLowerCase(),
        name: formData.get("name") as string,
        passwordHash: passwordHash!,
        role,
        active: true,
        createdAt: now,
        updatedAt: now,
      });
    }
  });

  await audit(session, id ? "edit" : "create", "users", id ?? undefined);
  redirect("/admin/users");
}

export async function deleteItem(resource: string, id: string, permission: Permission) {
  const session = await requirePermission(permission);
  await updateStore((store) => {
    const key = resource as keyof typeof store;
    const arr = store[key];
    if (Array.isArray(arr)) {
      const idx = (arr as { id: string }[]).findIndex((item) => item.id === id);
      if (idx >= 0) (arr as { id: string }[]).splice(idx, 1);
    }
  });
  await audit(session, "delete", resource, id);
  redirect(`/admin/${resource}`);
}

export async function saveTranslation(formData: FormData) {
  const session = await requirePermission("translations.write");
  const id = formData.get("id") as string | null;
  const now = new Date().toISOString();

  await updateStore((store) => {
    const entry = {
      id: id ?? generateId(),
      key: formData.get("key") as string,
      locale: formData.get("locale") as Locale,
      value: formData.get("value") as string,
      namespace: formData.get("namespace") as string,
      updatedAt: now,
    };

    if (id) {
      const idx = store.translations.findIndex((t) => t.id === id);
      if (idx >= 0) store.translations[idx] = entry;
    } else {
      store.translations.push(entry);
    }
  });

  await audit(session, id ? "edit" : "create", "translations", id ?? undefined);
  redirect("/admin/translations");
}

export async function uploadMedia(formData: FormData) {
  const session = await requirePermission("media.write");
  const file = formData.get("file") as File | null;
  if (!file) return { error: "No file selected" };

  const media: CMSMedia = {
    id: generateId(),
    name: file.name,
    type: file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "document",
    url: `https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80`,
    folder: (formData.get("folder") as string) || "uploads",
    size: file.size,
    mimeType: file.type,
    createdAt: new Date().toISOString(),
    uploadedBy: session.id,
  };

  await updateStore((store) => {
    store.media.unshift(media);
  });

  await audit(session, "create", "media", media.id);
  return { success: true };
}

export async function getEntityById<T extends { id: string }>(
  collection: "pages" | "services" | "projects" | "news" | "jobs" | "users" | "translations",
  id: string,
): Promise<T | undefined> {
  const store = await readStore();
  const items = store[collection] as unknown as T[];
  return items.find((item) => item.id === id);
}
