import CorporatePageShell from "@/components/layout/CorporatePageShell";
import AwardsSection from "@/components/sections/about/AwardsSection";
import CEOQuoteBlock from "@/components/sections/about/CEOQuoteBlock";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
import CorporateStats from "@/components/sections/about/CorporateStats";
import CorporateStory from "@/components/sections/about/CorporateStory";
import CorporateTimeline from "@/components/sections/about/CorporateTimeline";
import CorporateValuesGrid from "@/components/sections/about/CorporateValuesGrid";
import ExploreCorporate from "@/components/sections/about/ExploreCorporate";
import PageHero from "@/components/sections/about/PageHero";
import VisionMissionPreview from "@/components/sections/about/VisionMissionPreview";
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
  return createLocalizedPageMetadata({ locale, pageKey: "about", path: "/about" });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { tContent } = await getPageTranslations(locale, "about");

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "about", path: "/about" },
  ]);
  const webPage = webPageJsonLd({
    title: `About — ${siteConfig.name}`,
    description: `Discover ${siteConfig.legalName} corporate identity.`,
    path: "/about",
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
        eyebrow={tContent("hero.eyebrow")}
        title={tContent("hero.title")}
        description={tContent("hero.description")}
        image={aboutImages.hero}
        imageAlt={tContent("hero.imageAlt")}
      />
      <CorporateStory />
      <CorporateStats />
      <CorporateTimeline compact />
      <CEOQuoteBlock />
      <VisionMissionPreview />
      <CorporateValuesGrid limit={4} />
      <AwardsSection />
      <ExploreCorporate />
      <CorporateCTA />
    </CorporatePageShell>
  );
}
