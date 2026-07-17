"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import type { Project } from "@/config/projects";
import { useTranslations } from "next-intl";

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const t = useTranslations("projectsUi.caseStudy");

  return (
    <Section id="case-study" aria-labelledby="case-study-heading">
      <div className="grid gap-16 lg:grid-cols-2">
        <ScrollReveal>
          <Eyebrow>{t("challengeEyebrow")}</Eyebrow>
          <SectionHeading id="case-study-heading">{t("challengeTitle")}</SectionHeading>
          <Lead className="mt-6 text-foreground/90">{project.challenge}</Lead>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <Eyebrow>{t("solutionEyebrow")}</Eyebrow>
          <SectionHeading>{t("solutionTitle")}</SectionHeading>
          <Lead className="mt-6 text-foreground/90">{project.solution}</Lead>
        </ScrollReveal>
      </div>

      {project.technologies.length > 0 && (
        <ScrollReveal className="mt-16">
          <Eyebrow>{t("technologyEyebrow")}</Eyebrow>
          <SectionHeading>{t("technologyTitle")}</SectionHeading>
          <ul className="mt-8 flex flex-wrap gap-3" role="list">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-xl border border-accent/20 bg-accent/5 px-4 py-2 text-sm font-medium text-accent"
              >
                {tech}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      )}
    </Section>
  );
}

export function ProjectTimeline({ project }: { project: Project }) {
  const t = useTranslations("projectsUi.timeline");

  return (
    <Section id="timeline" aria-labelledby="timeline-heading" variant="surface">
      <ScrollReveal className="mb-12">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="timeline-heading">{t("title")}</SectionHeading>
      </ScrollReveal>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-label={t("ariaLabel")}>
        {project.timeline.map((phase, index) => (
          <ScrollReveal key={phase.phase} delay={index * 0.08}>
            <li className="rounded-2xl border border-border bg-background p-6">
              <span className="text-3xl font-medium text-accent/30">{phase.phase}</span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{phase.title}</h3>
              <BodyText className="mt-2">{phase.description}</BodyText>
            </li>
          </ScrollReveal>
        ))}
      </ol>
    </Section>
  );
}

export function ProjectAchievements({ project }: { project: Project }) {
  const t = useTranslations("projectsUi.achievements");

  return (
    <Section
      id="achievements"
      aria-labelledby="achievements-heading"
      containerSize={false}
      className="bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-12 text-center">
          <Eyebrow className="text-accent">{t("eyebrow")}</Eyebrow>
          <SectionHeading id="achievements-heading" className="text-foreground">
            {t("title")}
          </SectionHeading>
        </ScrollReveal>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {project.achievements.map((item, index) => (
            <ScrollReveal key={item.label} delay={index * 0.08}>
              <div className="text-center">
                <p className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                  {item.value}
                </p>
                <p className="mt-3 text-sm font-medium uppercase tracking-wider text-muted">
                  {item.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
