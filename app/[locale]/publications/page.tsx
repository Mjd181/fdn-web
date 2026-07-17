import MediaPageShell from "@/components/layout/MediaPageShell";
import PublicationsPageContent from "@/components/sections/media/PublicationsPageContent";
import { publicationsHubImage } from "@/config/media";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "publications", path: "/publications",
  image: publicationsHubImage, });
}

export default async function PublicationsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "publications", path: "/publications" },
 ]);
 const webPage = webPageJsonLd({
 title: `Publications — ${siteConfig.name}`,
 description: `Publications library for ${siteConfig.legalName}.`,
 path: "/publications",
 });

 return (
 <MediaPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
 <PublicationsPageContent />
 </MediaPageShell>
 );
}
