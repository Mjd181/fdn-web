import type { Locale } from "@/i18n/routing";
import arMessages from "@/messages/ar.json";
import enMessages from "@/messages/en.json";
import type { ServiceContentOverlay } from "./merge-content";

type Messages = typeof enMessages;

const catalogs: Record<Locale, Messages> = {
  en: enMessages,
  ar: arMessages,
};

export function getMessages(locale: Locale): Messages {
  return catalogs[locale] ?? enMessages;
}

export function getServiceContentOverlay(
  locale: Locale,
  slug: string,
): ServiceContentOverlay | null {
  const content = getMessages(locale).content?.services as
    | Record<string, ServiceContentOverlay>
    | undefined;
  return content?.[slug] ?? null;
}

function getByPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((current, segment) => {
    if (current && typeof current === "object" && segment in (current as object)) {
      return (current as Record<string, unknown>)[segment];
    }
    return undefined;
  }, obj);
}

/** Fallback to English when a translation key is missing — never expose raw keys in UI. */
export function getMessageFallback(
  locale: Locale,
  namespace: string | undefined,
  key: string,
): string {
  const path = [namespace, key].filter(Boolean).join(".");
  const enValue = getByPath(enMessages, path);
  if (typeof enValue === "string") return enValue;
  if (locale !== "ar") {
    const arValue = getByPath(arMessages, path);
    if (typeof arValue === "string") return arValue;
  }
  // Last resort: humanize the key segment without exposing the full path
  const lastSegment = key.split(".").pop() ?? key;
  return lastSegment.replace(/([A-Z])/g, " $1").replace(/[-_]/g, " ").trim();
}
