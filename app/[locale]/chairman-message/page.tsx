import CorporatePageShell from "@/components/layout/CorporatePageShell";
import ChairmanMessageSection from "@/components/sections/about/ChairmanMessageSection";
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
  return createLocalizedPageMetadata({ locale, pageKey: "chairmanMessage", path: "/chairman-message" });
}

export default async function ChairmanMessagePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = breadcrumbJsonLd([
 { name: "Home", path: "/" },
 { name: "About", path: "/about" },
 { name: "Chairman's Message", path: "/chairman-message" },
 ]);
 const webPage = webPageJsonLd({
 title: `Chairman's Message — ${siteConfig.name}`,
 description: `Message from the Chairman of ${siteConfig.legalName}.`,
 path: "/chairman-message",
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
 title="A message from our Chairman"
 description="Reflecting on our journey, our values, and the future we are building together."
 image={aboutImages.chairman}
 imageAlt="Chairman of Future Dimensions National LLC"
 />
 <ChairmanMessageSection />
 <CorporateCTA />
 </CorporatePageShell>
 );
}
