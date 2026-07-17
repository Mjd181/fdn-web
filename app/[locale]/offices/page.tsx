import ContactPageShell from "@/components/layout/ContactPageShell";
import OfficesPageContent from "@/components/sections/contact/OfficesPageContent";
import { contactImages } from "@/config/contact";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "offices", path: "/offices",
  image: contactImages.offices.replace("w=1920", "w=1200"), });
}

export default async function OfficesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "contact", path: "/contact" },
   { kind: "nav", key: "offices", path: "/offices" },
 ]);
 const webPage = webPageJsonLd({
 title: `Offices — ${siteConfig.name}`,
 description: `Global offices of ${siteConfig.legalName}.`,
 path: "/offices",
 });

 return (
 <ContactPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <OfficesPageContent />
 </ContactPageShell>
 );
}
