"use client";

import { Link } from "@/i18n/navigation";
import { IconArrowRight } from "@/lib/icons";
import { cn } from "@/lib/cn";
import { useLocale } from "next-intl";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
  light?: boolean;
};

export default function Breadcrumbs({ items, className, light = false }: BreadcrumbsProps) {
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6", className)}>
      <ol className="flex flex-wrap items-center gap-2 text-sm" role="list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {index > 0 && (
                <IconArrowRight
                  className={cn(
                    "h-3 w-3",
                    isRtl && "rotate-180",
                    light ? "text-white/40" : "text-muted",
                  )}
                  aria-hidden
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn("font-medium", light ? "text-white" : "text-foreground")}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={cn(
                    "transition-colors hover:underline",
                    light ? "text-white/60 hover:text-white" : "text-muted hover:text-accent",
                  )}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
