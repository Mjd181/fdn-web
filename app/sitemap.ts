import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { getAllServiceSlugs } from "@/config/services";
import { getAllProjectSlugs } from "@/config/projects";
import { getAllOfficeSlugs } from "@/config/contact";
import { getAllJobSlugs } from "@/config/careers";
import { allArticles } from "@/config/media";
import { getSiteUrl } from "@/lib/seo";

const BASE = getSiteUrl();

const staticPaths = [
  "",
  "about",
  "company",
  "chairman-message",
  "leadership",
  "vision",
  "mission",
  "values",
  "services",
  "news",
  "careers",
  "contact",
  "offices",
  "partners",
  "investors",
  "faq",
  "press",
  "events",
  "publications",
  "insights",
  "media",
  "privacy",
  "terms",
  "request-consultation",
  "request-proposal",
  "careers/apply",
];

function localeUrl(locale: string, path: string) {
  return path ? `${BASE}/${locale}/${path}` : `${BASE}/${locale}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: localeUrl(locale, path),
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "weekly",
        priority: path === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, localeUrl(l, path)]),
          ),
        },
      });
    }

    for (const slug of getAllServiceSlugs()) {
      entries.push({
        url: localeUrl(locale, `services/${slug}`),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    for (const slug of getAllProjectSlugs()) {
      entries.push({
        url: localeUrl(locale, `projects/${slug}`),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    for (const article of allArticles) {
      entries.push({
        url: localeUrl(locale, `news/${article.slug}`),
        lastModified: new Date(article.publishedDate),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }

    for (const slug of getAllOfficeSlugs()) {
      entries.push({
        url: localeUrl(locale, `offices/${slug}`),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }

    for (const slug of getAllJobSlugs()) {
      entries.push({
        url: localeUrl(locale, `careers/${slug}`),
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.5,
      });
    }
  }

  return entries;
}
