import type { Locale } from "@/i18n/routing";
import { localizePath } from "@/lib/i18n/locale";
import { getTranslations } from "next-intl/server";

const PAGE_KEY_MAP: Record<string, string> = {
  about: "about",
  company: "company",
  "chairman-message": "chairmanMessage",
  leadership: "leadership",
  vision: "vision",
  mission: "mission",
  values: "values",
  history: "history",
  certifications: "certifications",
  services: "services",
  projects: "projects",
  news: "news",
  careers: "careers",
  contact: "contact",
  media: "media",
  press: "press",
  events: "events",
  publications: "publications",
  insights: "insights",
  partners: "partners",
  investors: "investors",
  faq: "faq",
  privacy: "privacy",
  terms: "terms",
  "request-consultation": "requestConsultation",
  "request-proposal": "requestProposal",
  offices: "offices",
};

export async function getPageTranslations(locale: Locale, segment: string) {
  const pageKey = PAGE_KEY_MAP[segment] ?? segment;
  const t = await getTranslations({ locale, namespace: `pages.${pageKey}` });
  const tContent = await getTranslations({ locale, namespace: `content.${pageKey}` });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tSite = await getTranslations({ locale, namespace: "site" });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  return { t, tContent, tCommon, tSite, tNav, pageKey };
}

export async function getBreadcrumbLabels(locale: Locale) {
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  return {
    home: tCommon("home") ?? "Home",
    getNav: (key: string) => tNav(key as never),
  };
}

export function localizedBreadcrumbs(
  locale: Locale,
  items: { name: string; path: string }[],
) {
  return items.map((item) => ({
    ...item,
    path: item.path === "/" ? `/${locale}` : localizePath(item.path, locale),
  }));
}
