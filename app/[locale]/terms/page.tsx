import CorporatePageShell from "@/components/layout/CorporatePageShell";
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
  return createLocalizedPageMetadata({ locale, pageKey: "terms", path: "/terms" });
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { t } = await getPageTranslations(locale, "terms");

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "label", name: t("title"), path: "/terms" },
  ]);
  const webPage = webPageJsonLd({
    title: `Terms of Service — ${siteConfig.name}`,
    description: `Terms of service for ${siteConfig.legalName}.`,
    path: "/terms",
  });

  return (
    <CorporatePageShell showSubnav={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        image={aboutImages.company}
        imageAlt={t("hero.imageAlt")}
      />
      <section className="mx-auto max-w-3xl px-container-x py-section-y-sm">
        <div className="prose prose-neutral max-w-none space-y-6 text-muted">
          <p><strong>Last updated:</strong> July 4, 2026</p>
          <p>
            By accessing and using the website of {siteConfig.legalName} (&quot;FDN&quot;), you agree to these Terms of Service.
            If you do not agree, please do not use our website.
          </p>
          <h2 className="text-xl font-bold text-foreground">Use of Website</h2>
          <p>
            You may use this website for lawful purposes only. You may not attempt to gain unauthorized access to our
            systems, interfere with website functionality, or use automated tools to scrape content without permission.
          </p>
          <h2 className="text-xl font-bold text-foreground">Intellectual Property</h2>
          <p>
            All content on this website — including text, images, logos, and design — is owned by FDN or its licensors
            and protected by copyright and trademark laws. Reproduction without written consent is prohibited.
          </p>
          <h2 className="text-xl font-bold text-foreground">Disclaimer</h2>
          <p>
            Information on this website is provided for general purposes. While we strive for accuracy, FDN makes no
            warranties about completeness or suitability for any particular purpose.
          </p>
          <h2 className="text-xl font-bold text-foreground">Limitation of Liability</h2>
          <p>
            FDN shall not be liable for any indirect, incidental, or consequential damages arising from your use of
            this website or reliance on its content.
          </p>
          <h2 className="text-xl font-bold text-foreground">Governing Law</h2>
          <p>
            These terms are governed by the laws of the Sultanate of Oman. Disputes shall be subject to the exclusive
            jurisdiction of the courts of Muscat, Sultanate of Oman.
          </p>
          <h2 className="text-xl font-bold text-foreground">Contact</h2>
          <p>
            Questions about these terms? Contact us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">{siteConfig.email}</a>.
          </p>
        </div>
      </section>
    </CorporatePageShell>
  );
}
