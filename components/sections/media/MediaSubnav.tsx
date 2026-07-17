"use client";

import { useTranslations } from "next-intl";
import { mediaNavLinks } from "@/config/media";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export default function MediaSubnav() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav
      aria-label="Media center navigation"
      className="sticky top-20 z-30 subnav-glass lg:top-24"
    >
      <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-container-x py-3">
        {mediaNavLinks.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href === "/news" && pathname.startsWith("/news/"));
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:bg-surface hover:text-foreground",
              )}
            >
              {t(link.key)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
