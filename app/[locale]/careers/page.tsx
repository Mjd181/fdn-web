import CareersPageShell from "@/components/layout/CareersPageShell";
import CareersPageContent from "@/components/sections/careers/CareersPageContent";
import { careersHubImage } from "@/config/careers";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "careers", path: "/careers",
  image: careersHubImage, });
}

export default async function CareersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "careers", path: "/careers" },
 ]);
 const webPage = webPageJsonLd({
 title: `Careers — ${siteConfig.name}`,
 description: `Careers at ${siteConfig.legalName}.`,
 path: "/careers",
 });

 return (
 <CareersPageShell>
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
 />
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
 />
 <CareersPageContent />
 </CareersPageShell>
 );
}
