"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Project } from "@/config/projects";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function ProjectVideoSection({ project }: { project: Project }) {
  const t = useTranslations("projectsUi.extras");
  const prefersReducedMotion = useReducedMotion();

  if (!project.hasVideo) return null;

  return (
    <Section id="video" aria-labelledby="video-heading">
      <ScrollReveal className="mb-10">
        <Eyebrow>{t("videoEyebrow")}</Eyebrow>
        <SectionHeading id="video-heading">{t("videoTitle")}</SectionHeading>
      </ScrollReveal>
      <ScrollReveal>
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
          className="relative flex aspect-video items-center justify-center overflow-hidden rounded-3xl border border-border bg-surface"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,169,107,0.1),transparent_70%)]"
          />
          <div className="relative text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-accent/30 bg-accent/10">
              <span className="ml-1 text-2xl text-accent" aria-hidden>
                ▶
              </span>
            </div>
            <BodyText className="mt-4">
              {t("videoComingSoon", { title: project.title })}
            </BodyText>
          </div>
        </motion.div>
      </ScrollReveal>
    </Section>
  );
}

export function ProjectDownloads({ project }: { project: Project }) {
  const t = useTranslations("projectsUi.extras");

  if (project.downloads.length === 0) return null;

  return (
    <Section id="downloads" aria-labelledby="downloads-heading" variant="surface">
      <ScrollReveal className="mb-10">
        <Eyebrow>{t("downloadsEyebrow")}</Eyebrow>
        <SectionHeading id="downloads-heading">{t("downloadsTitle")}</SectionHeading>
      </ScrollReveal>
      <ul className="grid gap-4 sm:grid-cols-2" role="list">
        {project.downloads.map((file) => (
          <li key={file.title}>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-2xl border border-border bg-background p-5 text-left transition-colors hover:border-accent/40"
              aria-label={t("downloadAriaLabel", { title: file.title })}
            >
              <div>
                <p className="font-semibold text-foreground">{file.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {file.type} · {file.size}
                </p>
              </div>
              <span className="text-accent" aria-hidden>
                ↓
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
