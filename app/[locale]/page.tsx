import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import HomeHero from "@/components/sections/HomeHero";
import { createLocalizedHomeMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import dynamic from "next/dynamic";

const HomeAbout = dynamic(() => import("@/components/sections/HomeAbout"));
const HomeIndustries = dynamic(
  () => import("@/components/sections/HomeIndustries"),
);
const BusinessDivisions = dynamic(
  () => import("@/components/sections/BusinessDivisions"),
);
const WhyFDN = dynamic(() => import("@/components/sections/WhyFDN"));
const CompetitiveAdvantages = dynamic(
  () => import("@/components/sections/CompetitiveAdvantages"),
);
const OmanCommitment = dynamic(
  () => import("@/components/sections/OmanCommitment"),
);
const HomeCTA = dynamic(() => import("@/components/sections/HomeCTA"));

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedHomeMetadata(locale);
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = organizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="flex-1 pt-0">
        <HomeHero />
        <HomeAbout />
        <HomeIndustries />
        <BusinessDivisions />
        <WhyFDN />
        <CompetitiveAdvantages />
        <OmanCommitment />
        <HomeCTA />
      </main>
      <Footer />
    </>
  );
}
