"use client";

import Link from "next/link";
import { logoutAction } from "@/lib/cms/actions/auth";

type AdminHeaderProps = {
 title: string;
 description?: string;
};

export default function AdminHeader({ title, description }: AdminHeaderProps) {
 return (
 <header className="admin-glass sticky top-0 z-40 border-b border-border px-6 py-4">
 <div className="flex items-center justify-between gap-4">
 <div>
 <h1 className="text-xl font-bold text-foreground">{title}</h1>
 {description && <p className="text-sm text-muted">{description}</p>}
 </div>
 <div className="flex items-center gap-3">
 <Link
 href="/"
 target="_blank"
 className="rounded-full border border-border px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
 >
 View Site
 </Link>
 <Link
 href="/admin/change-password"
 className="rounded-full border border-border px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
 >
 Account
 </Link>
 <form action={logoutAction}>
 <button
 type="submit"
 className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
 >
 Logout
 </button>
 </form>
 </div>
 </div>
 </header>
 );
}
