import CorporatePageShell from "@/components/layout/CorporatePageShell";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
import CorporateValuesGrid from "@/components/sections/about/CorporateValuesGrid";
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
  return createLocalizedPageMetadata({ locale, pageKey: "values", path: "/values" });
}

export default async function ValuesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { tContent } = await getPageTranslations(locale, "about");

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "about", path: "/about" },
    { kind: "nav", key: "values", path: "/values" },
  ]);
  const webPage = webPageJsonLd({
    title: `Values — ${siteConfig.name}`,
    description: `Corporate values of ${siteConfig.legalName}.`,
    path: "/values",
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
        eyebrow={tContent("values.eyebrow")}
        title={tContent("values.title")}
        description={tContent("values.description")}
        image={aboutImages.story}
        imageAlt={tContent("images.story")}
      />
      <CorporateValuesGrid />
      <CorporateCTA />
    </CorporatePageShell>
  );
}
