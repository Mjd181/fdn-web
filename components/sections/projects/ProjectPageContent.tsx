"use client";

import ServiceCTA from "@/components/sections/services/ServiceCTA";
import type { Project } from "@/config/projects";
import { getRelatedProjects } from "@/config/projects";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import ProjectHero from "./ProjectHero";

const ProjectOverview = dynamic(() => import("./ProjectOverview"));
const ProjectGallerySection = dynamic(() =>
  import("./ProjectOverview").then((m) => ({ default: m.ProjectGallerySection })),
);
const ProjectCaseStudy = dynamic(() => import("./ProjectCaseStudy"));
const ProjectTimeline = dynamic(() =>
  import("./ProjectCaseStudy").then((m) => ({ default: m.ProjectTimeline })),
);
const ProjectAchievements = dynamic(() =>
  import("./ProjectCaseStudy").then((m) => ({ default: m.ProjectAchievements })),
);
const ProjectVideoSection = dynamic(() =>
  import("./ProjectExtras").then((m) => ({ default: m.ProjectVideoSection })),
);
const ProjectDownloads = dynamic(() =>
  import("./ProjectExtras").then((m) => ({ default: m.ProjectDownloads })),
);
const RelatedProjects = dynamic(() => import("./RelatedProjects"));

type ProjectPageContentProps = {
  project: Project;
};

export default function ProjectPageContent({ project }: ProjectPageContentProps) {
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const breadcrumbs = [
    { name: tCommon("home"), path: "/" },
    { name: tNav("projects"), path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ];
  const related = getRelatedProjects(project.relatedSlugs);

  return (
    <>
      <ProjectHero
        title={project.title}
        tagline={project.tagline}
        categoryLabel={project.categoryLabel}
        location={`${project.location}, ${project.country}`}
        image={project.heroImage}
        breadcrumbs={breadcrumbs}
      />
      <ProjectOverview project={project} />
      <ProjectCaseStudy project={project} />
      <ProjectTimeline project={project} />
      <ProjectAchievements project={project} />
      <ProjectGallerySection project={project} />
      <ProjectVideoSection project={project} />
      <ProjectDownloads project={project} />
      <RelatedProjects projects={related} />
      <ServiceCTA serviceTitle={project.title} image={project.heroImage} />
    </>
  );
}
