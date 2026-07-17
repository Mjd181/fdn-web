import ServicesPageShell from "@/components/layout/ServicesPageShell";
import ServicePageContent from "@/components/sections/services/ServicePageContent";
import { getAllServiceSlugs } from "@/config/services";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { createLocalizedDynamicMetadata } from "@/lib/i18n/metadata";
import { getLocalizedService } from "@/lib/i18n/localized-data";
import { localizedBreadcrumbs } from "@/lib/i18n/page-content";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllServiceSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;
  const service = await getLocalizedService(slug, locale);
  if (!service) return {};

  return createLocalizedDynamicMetadata({
    locale,
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.heroImage,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = await getLocalizedService(slug, locale);
  if (!service) notFound();

  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const breadcrumbItems = [
    { name: tCommon("home"), path: "/" },
    { name: tNav("services"), path: "/services" },
    { name: service.shortTitle, path: `/services/${service.slug}` },
  ];

  const breadcrumbs = breadcrumbJsonLd(localizedBreadcrumbs(locale, breadcrumbItems));
  const webPage = webPageJsonLd({
    title: `${service.title} — FDN`,
    description: service.description,
    path: `/services/${service.slug}`,
  });
  const serviceSchema = serviceJsonLd({
    name: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.heroImage,
  });
  const faqSchema = faqJsonLd(service.faq);

  return (
    <ServicesPageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ServicePageContent service={service} breadcrumbs={breadcrumbItems} />
    </ServicesPageShell>
  );
}
