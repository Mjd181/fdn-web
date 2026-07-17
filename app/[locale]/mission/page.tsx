import CorporatePageShell from "@/components/layout/CorporatePageShell";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
import MissionCards from "@/components/sections/about/MissionCards";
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
  return createLocalizedPageMetadata({ locale, pageKey: "mission", path: "/mission",
  image: aboutImages.mission, });
}

export default async function MissionPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { tContent } = await getPageTranslations(locale, "about");

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "about", path: "/about" },
    { kind: "nav", key: "mission", path: "/mission" },
  ]);
  const webPage = webPageJsonLd({
    title: `Mission — ${siteConfig.name}`,
    description: `Corporate mission of ${siteConfig.legalName}.`,
    path: "/mission",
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
        eyebrow={tContent("mission.subheadline")}
        title={tContent("mission.headline")}
        description={tContent("mission.description")}
        image={aboutImages.mission}
        imageAlt={tContent("images.mission")}
      />
      <MissionCards />
      <CorporateCTA />
    </CorporatePageShell>
  );
}
