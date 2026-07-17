import CorporatePageShell from "@/components/layout/CorporatePageShell";
import CertificationsGrid from "@/components/sections/about/CertificationsGrid";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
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
  return createLocalizedPageMetadata({ locale, pageKey: "certifications", path: "/certifications",
  image: aboutImages.certifications, });
}

export default async function CertificationsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = breadcrumbJsonLd([
 { name: "Home", path: "/" },
 { name: "About", path: "/about" },
 { name: "Certifications", path: "/certifications" },
 ]);
 const webPage = webPageJsonLd({
 title: `Certifications — ${siteConfig.name}`,
 description: `Certifications and standards of ${siteConfig.legalName}.`,
 path: "/certifications",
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
 eyebrow="Standards & Compliance"
 title="Certifications that define our commitment"
 description="Rigorous standards across quality management, cybersecurity, environmental compliance, and professional training."
 image={aboutImages.certifications}
 imageAlt="FDN certifications and compliance documentation"
 />
 <CertificationsGrid />
 <CorporateCTA />
 </CorporatePageShell>
 );
}
