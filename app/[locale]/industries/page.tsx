import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import HomeIndustries from "@/components/sections/HomeIndustries";
import { industriesIntro } from "@/config/corporate";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({
    locale,
    pageKey: "industries",
    path: "/industries",
  });
}

export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.industries");

  const jsonLd = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "industries", path: "/industries" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="flex-1 pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-container-x pb-12">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading className="mt-6 max-w-3xl">{t("title")}</SectionHeading>
          <Lead className="mt-8 max-w-3xl">{industriesIntro}</Lead>
        </div>
        <HomeIndustries />
      </main>
      <Footer />
    </>
  );
}
