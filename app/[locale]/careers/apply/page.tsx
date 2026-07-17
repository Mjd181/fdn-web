import CareersPageShell from "@/components/layout/CareersPageShell";
import PageHero from "@/components/sections/about/PageHero";
import ApplicationForm from "@/components/sections/careers/ApplicationForm";
import { careersHubImage } from "@/config/careers";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { webPageJsonLd } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "careers", path: "/careers/apply",
  image: careersHubImage, });
}

function ApplicationFormFallback() {
  return (
    <div className="mx-auto max-w-2xl animate-pulse space-y-4 py-16">
      <div className="h-8 w-1/2 rounded bg-surface" />
      <div className="h-11 rounded-xl bg-surface" />
      <div className="h-11 rounded-xl bg-surface" />
    </div>
  );
}

export default async function ApplyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tApp = await getTranslations({ locale, namespace: "careersUi.application" });

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "careers", path: "/careers" },
    { kind: "label", name: tApp("breadcrumb"), path: "/careers/apply" },
  ]);
  const webPage = webPageJsonLd({
    title: `Apply — ${siteConfig.name} Careers`,
    description: `Job application form for ${siteConfig.legalName}.`,
    path: "/careers/apply",
  });

  return (
    <CareersPageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <PageHero
        eyebrow={tApp("eyebrow")}
        title={tApp("title")}
        description={tApp("description")}
        image={careersHubImage}
        imageAlt={tApp("imageAlt")}
      />
      <Suspense fallback={<ApplicationFormFallback />}>
        <ApplicationForm />
      </Suspense>
    </CareersPageShell>
  );
}
