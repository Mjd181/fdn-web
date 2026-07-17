import MediaPageShell from "@/components/layout/MediaPageShell";
import NewsPageContent from "@/components/sections/media/NewsPageContent";
import { mediaHubImage } from "@/config/media";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({
    locale,
    pageKey: "news",
    path: "/news",
    image: mediaHubImage,
  });
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "news", path: "/news" },
 ]);
 const webPage = webPageJsonLd({
 title: `News — ${siteConfig.name}`,
 description: `News and media center for ${siteConfig.legalName}.`,
 path: "/news",
 });
 const org = organizationJsonLd();

 return (
 <MediaPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
 <NewsPageContent />
 </MediaPageShell>
 );
}
