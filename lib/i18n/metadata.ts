import type { Locale } from "@/i18n/routing";
import { getOpenGraphLocale, localizePath } from "@/lib/i18n/locale";
import { getSiteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type PageMetadataOptions = {
  locale: Locale;
  pageKey: string;
  path: string;
  image?: string;
  keywords?: string[];
};

export async function createLocalizedPageMetadata({
  locale,
  pageKey,
  path,
  image,
  keywords = [],
}: PageMetadataOptions): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `pages.${pageKey}` });
  const tSite = await getTranslations({ locale, namespace: "site" });

  const title = t("title");
  const description = t("description");
  const fullTitle = `${title} — ${tSite("name")}`;
  const localizedPath = localizePath(path, locale);
  const url = `${getSiteUrl()}${localizedPath}`;

  return {
    title: fullTitle,
    description,
    keywords: [tSite("name"), tSite("legalName"), ...keywords],
    authors: [{ name: tSite("legalName") }],
    openGraph: {
      type: "website",
      locale: getOpenGraphLocale(locale),
      url,
      siteName: tSite("legalName"),
      title: fullTitle,
      description,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: `${getSiteUrl()}${localizePath(path, "en")}`,
        ar: `${getSiteUrl()}${localizePath(path, "ar")}`,
      },
    },
  };
}

type DynamicMetadataOptions = {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
};

export async function createLocalizedDynamicMetadata({
  locale,
  title,
  description,
  path,
  image,
  keywords = [],
}: DynamicMetadataOptions): Promise<Metadata> {
  const tSite = await getTranslations({ locale, namespace: "site" });

  const fullTitle = `${title} — ${tSite("name")}`;
  const localizedPath = localizePath(path, locale);
  const url = `${getSiteUrl()}${localizedPath}`;

  return {
    title: fullTitle,
    description,
    keywords: [tSite("name"), tSite("legalName"), ...keywords],
    authors: [{ name: tSite("legalName") }],
    openGraph: {
      type: "website",
      locale: getOpenGraphLocale(locale),
      url,
      siteName: tSite("legalName"),
      title: fullTitle,
      description,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: `${getSiteUrl()}${localizePath(path, "en")}`,
        ar: `${getSiteUrl()}${localizePath(path, "ar")}`,
      },
    },
  };
}

type ArticleMetadataOptions = DynamicMetadataOptions & {
  publishedDate: string;
  authorName: string;
};

export async function createLocalizedArticleMetadata(
  options: ArticleMetadataOptions,
): Promise<Metadata> {
  const { publishedDate, authorName, ...dynamicOptions } = options;
  const base = await createLocalizedDynamicMetadata(dynamicOptions);

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: publishedDate,
      authors: [authorName],
    },
  };
}

export async function createLocalizedHomeMetadata(locale: Locale): Promise<Metadata> {
  const tSite = await getTranslations({ locale, namespace: "site" });
  const url = `${getSiteUrl()}/${locale}`;

  return {
    title: tSite("title"),
    description: tSite("description"),
    alternates: {
      canonical: url,
      languages: {
        en: `${getSiteUrl()}/en`,
        ar: `${getSiteUrl()}/ar`,
      },
    },
  };
}
