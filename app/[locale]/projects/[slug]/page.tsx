import ProjectsPageShell from "@/components/layout/ProjectsPageShell";
import ProjectPageContent from "@/components/sections/projects/ProjectPageContent";
import { getAllProjectSlugs } from "@/config/projects";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { createLocalizedDynamicMetadata } from "@/lib/i18n/metadata";
import { getLocalizedProject } from "@/lib/i18n/localized-data";
import { localizedBreadcrumbs } from "@/lib/i18n/page-content";
import {
  breadcrumbJsonLd,
  projectJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllProjectSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;
  const project = await getLocalizedProject(slug, locale);
  if (!project) return {};

  return createLocalizedDynamicMetadata({
    locale,
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.heroImage,
    keywords: project.keywords,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = await getLocalizedProject(slug, locale);
  if (!project) notFound();

  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tSite = await getTranslations({ locale, namespace: "site" });

  const breadcrumbs = breadcrumbJsonLd(
    localizedBreadcrumbs(locale, [
      { name: tCommon("home"), path: "/" },
      { name: tNav("projects"), path: "/projects" },
      { name: project.title, path: `/projects/${project.slug}` },
    ]),
  );
  const webPage = webPageJsonLd({
    title: `${project.title} — ${tSite("name")}`,
    description: project.description,
    path: `/${locale}/projects/${project.slug}`,
  });
  const projectSchema = projectJsonLd({
    name: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.heroImage,
    location: `${project.location}, ${project.country}`,
    client: project.client,
  });

  return (
    <ProjectsPageShell>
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <ProjectPageContent project={project} />
    </ProjectsPageShell>
  );
}
