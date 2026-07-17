"use client";

import type { Locale } from "@/i18n/routing";
import { getDirection } from "@/lib/i18n/locale";
import { useLocale } from "next-intl";
import { useLayoutEffect } from "react";

/**
 * Keeps lang/dir/font classes in sync on client navigations.
 * First paint is handled by LocaleBootScript in the locale layout.
 */
export default function LocaleHtmlAttributes() {
  const locale = useLocale() as Locale;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = getDirection(locale);
    document.body.classList.toggle("font-arabic", locale === "ar");
    document.body.classList.toggle("font-inter", locale !== "ar");
  }, [locale]);

  return null;
}
