import CorporatePageShell from "@/components/layout/CorporatePageShell";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
import LeadershipGrid from "@/components/sections/about/LeadershipGrid";
import PageHero from "@/components/sections/about/PageHero";
import { aboutImages } from "@/config/about";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "leadership", path: "/leadership" });
}

export default async function LeadershipPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = breadcrumbJsonLd([
 { name: "Home", path: "/" },
 { name: "About", path: "/about" },
 { name: "Leadership", path: "/leadership" },
 ]);
 const webPage = webPageJsonLd({
 title: `Leadership — ${siteConfig.name}`,
 description: `Executive leadership of ${siteConfig.legalName}.`,
 path: "/leadership",
 });

 return (
 <CorporatePageShell>
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
 />
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
 />
 <PageHero
 eyebrow="Leadership"
 title="Guided by experience. Driven by Oman."
 description="FDN is led by a management culture built on safety, operational discipline, and long-term partnership across Oman's industrial and energy landscape."
 image={aboutImages.story}
 imageAlt="FDN leadership and operations culture"
 />
 <LeadershipGrid />
 <CorporateCTA />
 </CorporatePageShell>
 );
}
