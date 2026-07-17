import ContactPageShell from "@/components/layout/ContactPageShell";
import PartnersPageContent from "@/components/sections/contact/PartnersPageContent";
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
  return createLocalizedPageMetadata({ locale, pageKey: "partners", path: "/partners",
  image: contactImages.partners.replace("w=1920", "w=1200"), });
}

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "contact", path: "/contact" },
   { kind: "nav", key: "partners", path: "/partners" },
 ]);
 const webPage = webPageJsonLd({
 title: `Partners — ${siteConfig.name}`,
 description: `Partnership opportunities with ${siteConfig.legalName}.`,
 path: "/partners",
 });

 return (
 <ContactPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <PartnersPageContent />
 </ContactPageShell>
 );
}
