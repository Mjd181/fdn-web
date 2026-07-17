import ContactPageShell from "@/components/layout/ContactPageShell";
import FAQPageContent from "@/components/sections/contact/FAQPageContent";
import { contactImages, faqItems } from "@/config/contact";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "faq", path: "/faq",
  image: contactImages.faq.replace("w=1920", "w=1200"), });
}

export default async function FAQPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "contact", path: "/contact" },
   { kind: "nav", key: "faq", path: "/faq" },
 ]);
 const webPage = webPageJsonLd({
 title: `FAQ — ${siteConfig.name}`,
 description: `Frequently asked questions about ${siteConfig.legalName}.`,
 path: "/faq",
 });
 const faq = faqJsonLd(faqItems.map((f) => ({ question: f.question, answer: f.answer })));

 return (
 <ContactPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
 <FAQPageContent />
 </ContactPageShell>
 );
}
