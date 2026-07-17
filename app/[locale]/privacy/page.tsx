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
  return createLocalizedPageMetadata({ locale, pageKey: "privacy", path: "/privacy" });
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { t } = await getPageTranslations(locale, "privacy");

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "label", name: t("title"), path: "/privacy" },
  ]);
  const webPage = webPageJsonLd({
    title: `Privacy Policy — ${siteConfig.name}`,
    description: `Privacy policy of ${siteConfig.legalName}.`,
    path: "/privacy",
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
            {siteConfig.legalName} (&quot;FDN&quot;, &quot;we&quot;, &quot;us&quot;) is committed to protecting your privacy.
            This policy explains what information we collect through our website, contact forms, career applications,
            and client engagement channels.
          </p>
          <h2 className="text-xl font-bold text-foreground">Information We Collect</h2>
          <p>
            We may collect your name, email address, phone number, company details, and any information you voluntarily
            submit through contact forms, RFP requests, consultation bookings, job applications, or newsletter subscriptions.
          </p>
          <h2 className="text-xl font-bold text-foreground">How We Use Your Information</h2>
          <p>
            We use collected information to respond to inquiries, process applications, deliver services, improve our
            website, and communicate relevant updates. We do not sell personal data to third parties.
          </p>
          <h2 className="text-xl font-bold text-foreground">Data Security</h2>
          <p>
            We implement industry-standard security measures including encrypted connections, access controls, and audit
            logging. Data is stored on secure servers with restricted access.
          </p>
          <h2 className="text-xl font-bold text-foreground">Your Rights</h2>
          <p>
            You may request access, correction, or deletion of your personal data by contacting us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">{siteConfig.email}</a>.
          </p>
          <h2 className="text-xl font-bold text-foreground">Contact</h2>
          <p>
            For privacy-related inquiries, contact our Data Protection team at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">{siteConfig.email}</a>.
          </p>
        </div>
      </section>
    </CorporatePageShell>
  );
}
