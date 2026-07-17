import CareersPageShell from "@/components/layout/CareersPageShell";
import JobPageContent from "@/components/sections/careers/JobPageContent";
import { getAllJobSlugs } from "@/config/careers";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { createLocalizedDynamicMetadata } from "@/lib/i18n/metadata";
import { getLocalizedJob } from "@/lib/i18n/localized-data";
import { getPageTranslations, localizedBreadcrumbs } from "@/lib/i18n/page-content";
import {
  breadcrumbJsonLd,
  jobPostingJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllJobSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;
  const job = getLocalizedJob(slug, locale);
  if (!job) return {};

  return createLocalizedDynamicMetadata({
    locale,
    title: job.title,
    description: job.summary,
    path: `/careers/${job.slug}`,
    keywords: job.keywords,
  });
}

export default async function JobDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const job = getLocalizedJob(slug, locale);
  if (!job) notFound();

  const { tCommon, tNav } = await getPageTranslations(locale, "careers");

  const breadcrumbs = breadcrumbJsonLd(
    localizedBreadcrumbs(locale, [
      { name: tCommon("home"), path: "/" },
      { name: tNav("careers"), path: "/careers" },
      { name: job.title, path: `/careers/${job.slug}` },
    ]),
  );
  const webPage = webPageJsonLd({
    title: `${job.title} — FDN Careers`,
    description: job.summary,
    path: `/careers/${job.slug}`,
  });
  const jobSchema = jobPostingJsonLd({
    title: job.title,
    description: job.description,
    path: `/careers/${job.slug}`,
    datePosted: job.postedDate,
    employmentType: job.employmentTypeLabel,
    location: job.location,
    country: job.country,
    salaryRange: job.salaryRange,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }}
      />
      <JobPageContent job={job} />
    </CareersPageShell>
  );
}
