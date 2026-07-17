"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";

export default function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 text-sm font-medium tracking-wide",
        className,
      )}
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        onClick={() => switchLocale("en")}
        className={cn(
          "transition-colors hover:text-foreground",
          locale === "en" ? "text-foreground" : "text-muted",
        )}
        aria-current={locale === "en" ? "true" : undefined}
      >
        EN
      </button>
      <span aria-hidden className="text-border">|</span>
      <button
        type="button"
        onClick={() => switchLocale("ar")}
        className={cn(
          "font-arabic transition-colors hover:text-foreground",
          locale === "ar" ? "text-foreground" : "text-muted",
        )}
        aria-current={locale === "ar" ? "true" : undefined}
      >
        العربية
      </button>
    </div>
  );
}
