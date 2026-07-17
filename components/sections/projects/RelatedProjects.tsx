"use client";

import { ProjectCard } from "@/components/sections/projects/ProjectsListing";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Project } from "@/config/projects";
import { useTranslations } from "next-intl";

export default function RelatedProjects({ projects }: { projects: Project[] }) {
  const t = useTranslations("projectsUi.related");

  if (projects.length === 0) return null;

  return (
    <Section id="related" aria-labelledby="related-heading" variant="surface">
      <ScrollReveal className="mb-12">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="related-heading">{t("title")}</SectionHeading>
      </ScrollReveal>
      <StaggerReveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} view="grid" />
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
