import type { Locale } from "@/i18n/routing";
import { getMessages } from "./messages";

type TextItem = Record<string, string | undefined>;

export function getNested<T>(obj: unknown, path: string): T | undefined {
  return path.split(".").reduce<unknown>((current, segment) => {
    if (current && typeof current === "object" && segment in (current as object)) {
      return (current as Record<string, unknown>)[segment];
    }
    return undefined;
  }, obj) as T | undefined;
}

export function mergeTextItems<T extends TextItem>(
  base: readonly T[],
  overlay?: readonly TextItem[] | TextItem[],
): T[] {
  if (!overlay?.length) return [...base];
  return base.map((item, index) => {
    const patch = overlay[index];
    if (!patch) return { ...item };
    return { ...item, ...patch } as T;
  });
}

export function mergeStringArray(base: readonly string[], overlay?: readonly string[]): string[] {
  if (!overlay?.length) return [...base];
  return base.map((item, index) => overlay[index] ?? item);
}

export function pickOverlayField(
  locale: Locale,
  namespace: string,
  key: string,
  fallback: string,
): string {
  const value = getNested<string>(getMessages(locale), `${namespace}.${key}`);
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

export function pickOverlayRecord<T extends Record<string, string>>(
  locale: Locale,
  namespace: string,
  id: string,
  base: T,
): T {
  const overlay = getNested<Partial<T>>(getMessages(locale), `${namespace}.${id}`);
  if (!overlay) return base;
  const result = { ...base };
  for (const key of Object.keys(base) as (keyof T)[]) {
    const value = overlay[key];
    if (typeof value === "string" && value.length > 0) {
      result[key] = value as T[keyof T];
    }
  }
  return result;
}
