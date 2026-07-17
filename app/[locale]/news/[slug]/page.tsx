import MediaPageShell from "@/components/layout/MediaPageShell";
import ArticlePageContent from "@/components/sections/media/ArticlePageContent";
import { getAllArticleSlugs } from "@/config/media";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { createLocalizedArticleMetadata } from "@/lib/i18n/metadata";
import { getLocalizedArticle } from "@/lib/i18n/localized-data";
import { localizedBreadcrumbs } from "@/lib/i18n/page-content";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  organizationJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllArticleSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;
  const article = await getLocalizedArticle(slug, locale);
  if (!article) return {};

  return createLocalizedArticleMetadata({
    locale,
    title: article.title,
    description: article.excerpt,
    path: `/news/${article.slug}`,
    image: article.heroImage,
    publishedDate: article.publishedDate,
    authorName: article.author.name,
    keywords: article.keywords,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = await getLocalizedArticle(slug, locale);
  if (!article) notFound();

  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tSite = await getTranslations({ locale, namespace: "site" });

  const breadcrumbs = breadcrumbJsonLd(
    localizedBreadcrumbs(locale, [
      { name: tCommon("home"), path: "/" },
      { name: tNav("news"), path: "/news" },
      { name: article.title, path: `/news/${article.slug}` },
    ]),
  );
  const webPage = webPageJsonLd({
    title: `${article.title} — ${tSite("name")}`,
    description: article.excerpt,
    path: `/${locale}/news/${article.slug}`,
  });
  const articleSchema = articleJsonLd({
    title: article.title,
    description: article.excerpt,
    path: `/news/${article.slug}`,
    image: article.heroImage,
    publishedDate: article.publishedDate,
    authorName: article.author.name,
    tags: article.tags,
  });
  const org = organizationJsonLd();

  return (
    <MediaPageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <ArticlePageContent article={article} />
    </MediaPageShell>
  );
}
