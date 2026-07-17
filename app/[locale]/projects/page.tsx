import ProjectsPageShell from "@/components/layout/ProjectsPageShell";
import PageHero from "@/components/sections/about/PageHero";
import PortfolioStats from "@/components/sections/projects/PortfolioStats";
import ProjectsListing from "@/components/sections/projects/ProjectsListing";
import ProjectsMap from "@/components/sections/projects/ProjectsMap";
import ServiceCTA from "@/components/sections/services/ServiceCTA";
import { allProjects, projectsHubImage } from "@/config/projects";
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
  return createLocalizedPageMetadata({ locale, pageKey: "projects", path: "/projects",
  image: projectsHubImage, });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { tContent } = await getPageTranslations(locale, "projects");

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "projects", path: "/projects" },
  ]);
  const webPage = webPageJsonLd({
    title: `Projects — ${siteConfig.name}`,
    description: `Project portfolio of ${siteConfig.legalName}.`,
    path: "/projects",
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
      <PageHero
        eyebrow={tContent("hero.eyebrow")}
        title={tContent("hero.title")}
        description={tContent("hero.description")}
        image={projectsHubImage}
        imageAlt={tContent("hero.imageAlt")}
        fullHeight
      />
      <PortfolioStats />
      <section className="py-section-y-sm sm:py-section-y">
        <div className="mx-auto max-w-7xl px-container-x">
          <ProjectsListing projects={[...allProjects]} />
        </div>
      </section>
      <ProjectsMap projects={[...allProjects]} />
      <ServiceCTA
        headline="Ready to start your next project?"
        description="Connect with FDN's project delivery team to discuss scope, mobilisation, and how we can support your organisation's ambitions."
        serviceTitle="project delivery"
        image={projectsHubImage}
      />
    </ProjectsPageShell>
  );
}
