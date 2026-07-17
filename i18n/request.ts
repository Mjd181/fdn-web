import { getRequestConfig } from "next-intl/server";
import { getMessageFallback } from "@/lib/i18n/messages";
import type { Locale } from "./routing";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as Locale)) {
    locale = routing.defaultLocale;
  }

  const messages = (await import(`../messages/${locale}.json`)).default;

  return {
    locale,
    messages,
    getMessageFallback({ namespace, key, error }) {
      if (error.code !== "MISSING_MESSAGE") return key;
      return getMessageFallback(locale as Locale, namespace, key);
    },
  };
});
