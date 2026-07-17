import type { BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLd } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { localizedBreadcrumbs } from "./page-content";

export type BreadcrumbSpec =
  | { kind: "home" }
  | { kind: "nav"; key: string; path: string }
  | { kind: "label"; name: string; path: string };

export async function resolveBreadcrumbItems(
  locale: Locale,
  specs: BreadcrumbSpec[],
): Promise<BreadcrumbItem[]> {
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  return specs.map((spec) => {
    if (spec.kind === "home") return { name: tCommon("home"), path: "/" };
    if (spec.kind === "nav") return { name: tNav(spec.key as never), path: spec.path };
    return { name: spec.name, path: spec.path };
  });
}

export async function breadcrumbJsonLdForLocale(
  locale: Locale,
  specs: BreadcrumbSpec[],
) {
  const items = await resolveBreadcrumbItems(locale, specs);
  return breadcrumbJsonLd(localizedBreadcrumbs(locale, items));
}

export async function buildBreadcrumbs(
  locale: Locale,
  items: BreadcrumbItem[],
): Promise<{ ui: BreadcrumbItem[]; jsonLd: ReturnType<typeof localizedBreadcrumbs> }> {
  const ui = items;
  const jsonLd = localizedBreadcrumbs(locale, items);
  return { ui, jsonLd };
}

export async function homeBreadcrumb(locale: Locale): Promise<string> {
  const t = await getTranslations({ locale, namespace: "common" });
  return t("home");
}

export async function navBreadcrumb(locale: Locale, key: string): Promise<string> {
  const t = await getTranslations({ locale, namespace: "nav" });
  return t(key as never);
}
