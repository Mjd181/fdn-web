import type { Permission, Role } from "./types";

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  administrator: "Administrator",
  editor: "Editor",
  hr: "HR",
  marketing: "Marketing",
  sales: "Sales",
  project_manager: "Project Manager",
  viewer: "Viewer",
};

const ALL_PERMISSIONS: Permission[] = [
  "pages.read", "pages.write", "pages.delete", "pages.publish",
  "services.read", "services.write", "services.delete",
  "projects.read", "projects.write", "projects.delete", "projects.publish",
  "news.read", "news.write", "news.delete", "news.publish",
  "media.read", "media.write", "media.delete",
  "careers.read", "careers.write", "careers.delete",
  "applications.read", "applications.write",
  "forms.read", "forms.export",
  "users.read", "users.write", "users.delete",
  "settings.read", "settings.write",
  "audit.read",
  "translations.read", "translations.write",
];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: ALL_PERMISSIONS,
  administrator: ALL_PERMISSIONS.filter((p) => !p.startsWith("users.delete")),
  editor: [
    "pages.read", "pages.write", "pages.publish",
    "services.read", "services.write",
    "projects.read", "projects.write", "projects.publish",
    "news.read", "news.write", "news.publish",
    "media.read", "media.write",
    "translations.read", "translations.write",
  ],
  hr: [
    "careers.read", "careers.write", "careers.delete",
    "applications.read", "applications.write",
    "forms.read",
  ],
  marketing: [
    "pages.read", "pages.write", "pages.publish",
    "news.read", "news.write", "news.publish",
    "media.read", "media.write", "media.delete",
    "forms.read", "forms.export",
    "translations.read", "translations.write",
  ],
  sales: [
    "services.read",
    "projects.read",
    "forms.read", "forms.export",
  ],
  project_manager: [
    "projects.read", "projects.write", "projects.publish",
    "media.read", "media.write",
    "forms.read",
  ],
  viewer: [
    "pages.read", "services.read", "projects.read", "news.read",
    "media.read", "careers.read", "applications.read", "forms.read",
    "audit.read",
  ],
};

export function getPermissions(role: Role, customPermissions?: Permission[]): Permission[] {
  const base = ROLE_PERMISSIONS[role] ?? [];
  if (!customPermissions?.length) return base;
  return [...new Set([...base, ...customPermissions])];
}

export function hasPermission(
  role: Role,
  permission: Permission,
  customPermissions?: Permission[],
): boolean {
  return getPermissions(role, customPermissions).includes(permission);
}

export function canAccessRoute(role: Role, route: string, customPermissions?: Permission[]): boolean {
  const perms = getPermissions(role, customPermissions);
  const routePermissionMap: Record<string, Permission> = {
    "/admin/pages": "pages.read",
    "/admin/services": "services.read",
    "/admin/projects": "projects.read",
    "/admin/news": "news.read",
    "/admin/media": "media.read",
    "/admin/careers": "careers.read",
    "/admin/forms": "forms.read",
    "/admin/users": "users.read",
    "/admin/settings": "settings.read",
    "/admin/audit-logs": "audit.read",
    "/admin/translations": "translations.read",
  };

  for (const [prefix, perm] of Object.entries(routePermissionMap)) {
    if (route.startsWith(prefix)) return perms.includes(perm);
  }
  return true;
}
