"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useAdmin } from "./AdminProvider";
import type { SessionUser } from "@/lib/cms/types";
import { ROLE_LABELS } from "@/lib/cms/permissions";
import { canAccessRoute } from "@/lib/cms/permissions";

const NAV_ITEMS = [
 { href: "/admin", label: "Dashboard", icon: "◫" },
 { href: "/admin/pages", label: "Pages", icon: "◧" },
 { href: "/admin/services", label: "Services", icon: "⚙" },
 { href: "/admin/projects", label: "Projects", icon: "◈" },
 { href: "/admin/news", label: "News", icon: "◉" },
 { href: "/admin/media", label: "Media Library", icon: "▣" },
 { href: "/admin/careers", label: "Careers", icon: "◆" },
 { href: "/admin/forms", label: "Forms", icon: "✉" },
 { href: "/admin/users", label: "Users", icon: "◎" },
 { href: "/admin/translations", label: "Translations", icon: "⇆" },
 { href: "/admin/settings", label: "Settings", icon: "⚙" },
 { href: "/admin/audit-logs", label: "Audit Logs", icon: "☰" },
];

type AdminSidebarProps = {
 user: SessionUser;
 collapsed?: boolean;
};

export default function AdminSidebar({ user, collapsed }: AdminSidebarProps) {
 const pathname = usePathname();
 const { theme, toggleTheme } = useAdmin();

 const visibleItems = NAV_ITEMS.filter((item) =>
 canAccessRoute(user.role, item.href, user.customPermissions),
 );

 return (
 <aside
 className={cn(
 "admin-sidebar-bg fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border",
 collapsed ? "w-16" : "w-64",
 )}
 aria-label="Admin navigation"
 >
 <div className="flex h-16 items-center gap-3 border-b border-border px-4">
 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold text-accent-foreground">
 F
 </div>
 {!collapsed && (
 <div>
 <p className="text-sm font-bold text-foreground">FDN CMS</p>
 <p className="text-xs text-muted">Enterprise Portal</p>
 </div>
 )}
 </div>

 <nav className="flex-1 overflow-y-auto p-3">
 <ul className="space-y-1" role="list">
 {visibleItems.map((item) => {
 const isActive =
 item.href === "/admin"
 ? pathname === "/admin"
 : pathname.startsWith(item.href);
 return (
 <li key={item.href}>
 <Link
 href={item.href}
 aria-current={isActive ? "page" : undefined}
 className={cn(
 "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
 isActive
 ? "admin-nav-active"
 : "text-muted hover:bg-surface hover:text-foreground",
 )}
 >
 <span aria-hidden className="w-5 text-center text-base">{item.icon}</span>
 {!collapsed && item.label}
 </Link>
 </li>
 );
 })}
 </ul>
 </nav>

 <div className="border-t border-border p-3">
 {!collapsed && (
 <div className="mb-3 rounded-xl bg-surface p-3">
 <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
 <p className="text-xs text-muted">{ROLE_LABELS[user.role]}</p>
 </div>
 )}
 <button
 type="button"
 onClick={toggleTheme}
 aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
 className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
 >
 {theme === "light" ? "🌙" : "☀️"}
 {!collapsed && (theme === "light" ? "Dark Mode" : "Light Mode")}
 </button>
 </div>
 </aside>
 );
}
