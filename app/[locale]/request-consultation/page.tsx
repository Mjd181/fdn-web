import ContactPageShell from "@/components/layout/ContactPageShell";
import ContactSubnav from "@/components/layout/ContactSubnav";
import PageHero from "@/components/sections/about/PageHero";
import ConsultationForm from "@/components/sections/contact/ConsultationForm";
import { contactImages } from "@/config/contact";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { webPageJsonLd } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "requestConsultation", path: "/request-consultation",
  image: contactImages.consultation.replace("w=1920", "w=1200"), });
}

export default async function RequestConsultationPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tForm = await getTranslations({ locale, namespace: "forms.consultation" });

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "contact", path: "/contact" },
    { kind: "nav", key: "requestConsultation", path: "/request-consultation" },
  ]);
  const webPage = webPageJsonLd({
    title: `Request Consultation — ${siteConfig.name}`,
    description: `Schedule a consultation with ${siteConfig.legalName}.`,
    path: "/request-consultation",
  });

  return (
    <ContactPageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <PageHero
        eyebrow={tForm("heroEyebrow")}
        title={tForm("heroTitle")}
        description={tForm("heroDescription")}
        image={contactImages.consultation}
        imageAlt={tForm("heroImageAlt")}
      />
      <ContactSubnav />
      <ConsultationForm />
    </ContactPageShell>
  );
}
