import CorporatePageShell from "@/components/layout/CorporatePageShell";
import CorporateCTA from "@/components/sections/about/CorporateCTA";
import VisionHero from "@/components/sections/about/VisionHero";
import { aboutImages } from "@/config/about";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "vision", path: "/vision",
  image: aboutImages.vision, });
}

export default async function VisionPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "about", path: "/about" },
    { kind: "nav", key: "vision", path: "/vision" },
  ]);
  const webPage = webPageJsonLd({
    title: `Vision — ${siteConfig.name}`,
    description: `Corporate vision of ${siteConfig.legalName}.`,
    path: "/vision",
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
      <VisionHero />
      <CorporateCTA />
    </CorporatePageShell>
  );
}
