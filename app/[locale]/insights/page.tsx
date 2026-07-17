import MediaPageShell from "@/components/layout/MediaPageShell";
import InsightsPageContent from "@/components/sections/media/InsightsPageContent";
import { insightsHubImage } from "@/config/media";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "insights", path: "/insights",
  image: insightsHubImage, });
}

export default async function InsightsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "insights", path: "/insights" },
 ]);
 const webPage = webPageJsonLd({
 title: `Insights — ${siteConfig.name}`,
 description: `Insights and thought leadership from ${siteConfig.legalName}.`,
 path: "/insights",
 });

 return (
 <MediaPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
 <InsightsPageContent />
 </MediaPageShell>
 );
}
