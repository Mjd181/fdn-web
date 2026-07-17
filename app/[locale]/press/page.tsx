import MediaPageShell from "@/components/layout/MediaPageShell";
import PressPageContent from "@/components/sections/media/PressPageContent";
import { pressHubImage } from "@/config/media";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "press", path: "/press",
  image: pressHubImage, });
}

export default async function PressPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "press", path: "/press" },
 ]);
 const webPage = webPageJsonLd({
 title: `Press — ${siteConfig.name}`,
 description: `Press room for ${siteConfig.legalName}.`,
 path: "/press",
 });

 return (
 <MediaPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
 <PressPageContent />
 </MediaPageShell>
 );
}
