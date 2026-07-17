import ContactPageShell from "@/components/layout/ContactPageShell";
import ContactPageContent from "@/components/sections/contact/ContactPageContent";
import { contactImages } from "@/config/contact";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "contact", path: "/contact",
  image: contactImages.og, });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "contact", path: "/contact" },
 ]);
 const webPage = webPageJsonLd({
 title: `Contact — ${siteConfig.name}`,
 description: `Contact ${siteConfig.legalName}.`,
 path: "/contact",
 });
 const org = organizationJsonLd();

 return (
 <ContactPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
 <ContactPageContent />
 </ContactPageShell>
 );
}
