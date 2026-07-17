"use client";

import { useTranslations } from "next-intl";
import { contactNavLinks } from "@/config/contact/nav";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export default function ContactSubnav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isContactSection = contactNavLinks.some(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
  );

  if (!isContactSection) return null;

  return (
    <nav
      aria-label="Contact section navigation"
      className="sticky top-20 z-40 subnav-glass lg:top-24"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ul
          className="flex gap-1 overflow-x-auto py-3 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="list"
        >
          {contactNavLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === "/offices" && pathname.startsWith("/offices/"));
            return (
              <li key={link.href} className="shrink-0">
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex rounded-full px-4 py-2 text-sm font-medium transition-colors duration-normal",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "text-muted hover:bg-surface hover:text-foreground",
                  )}
                >
                  {t(link.key)}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
