import CorporatePageShell from "@/components/layout/CorporatePageShell";
import CompanyOverview from "@/components/sections/about/CompanyOverview";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
import CorporateStats from "@/components/sections/about/CorporateStats";
import PageHero from "@/components/sections/about/PageHero";
import { aboutImages } from "@/config/about";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { getPageTranslations } from "@/lib/i18n/page-content";
import { webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "company", path: "/company" });
}

export default async function CompanyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { t } = await getPageTranslations(locale, "company");

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "about", path: "/about" },
    { kind: "nav", key: "company", path: "/company" },
  ]);
  const webPage = webPageJsonLd({
    title: `Company — ${siteConfig.name}`,
    description: `Corporate profile of ${siteConfig.legalName}.`,
    path: "/company",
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
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        image={aboutImages.company}
        imageAlt={t("hero.imageAlt")}
      />
      <CompanyOverview />
      <CorporateStats heading="Our global footprint" />
      <CorporateCTA />
    </CorporatePageShell>
  );
}
