import ServicesPageShell from "@/components/layout/ServicesPageShell";
import PageHero from "@/components/sections/about/PageHero";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
import ServicesHubGrid from "@/components/sections/services/ServicesHubGrid";
import { servicesHubImage } from "@/config/services";
import type { Locale } from "@/i18n/routing";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { getPageTranslations, localizedBreadcrumbs } from "@/lib/i18n/page-content";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({
    locale,
    pageKey: "services",
    path: "/services",
    image: servicesHubImage,
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { tContent, tCommon, tNav, tSite } = await getPageTranslations(locale, "services");

  const breadcrumbs = breadcrumbJsonLd(
    localizedBreadcrumbs(locale, [
      { name: tCommon("home"), path: "/" },
      { name: tNav("services"), path: "/services" },
    ]),
  );
  const webPage = webPageJsonLd({
    title: `${tNav("services")} — ${tSite("name")}`,
    description: tContent("hero.description"),
    path: `/${locale}/services`,
  });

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
      <PageHero
        eyebrow={tContent("hero.eyebrow")}
        title={tContent("hero.title")}
        description={tContent("hero.description")}
        image={servicesHubImage}
        imageAlt={tContent("hero.description")}
        fullHeight
      />
      <ServicesHubGrid />
      <CorporateCTA />
    </ServicesPageShell>
  );
}
