"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { JobPosting } from "@/config/careers";
import { useTranslations } from "next-intl";

export default function RelatedJobs({ jobs }: { jobs: JobPosting[] }) {
  const t = useTranslations("careersUi.relatedJobs");

  if (jobs.length === 0) return null;

  return (
    <Section aria-labelledby="related-jobs-heading" spacing="compact">
      <ScrollReveal className="mb-10">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="related-jobs-heading">{t("title")}</SectionHeading>
      </ScrollReveal>
      <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <StaggerItem key={job.slug}>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {job.departmentLabel}
              </p>
              <CardTitle className="mt-2">{job.title}</CardTitle>
              <BodyText className="mt-2 line-clamp-2 flex-1">{job.summary}</BodyText>
              <p className="mt-3 text-xs text-muted">
                {job.location}, {job.country}
              </p>
              <ButtonLink
                href={`/careers/${job.slug}`}
                variant="ghost"
                size="sm"
                className="mt-4 w-fit p-0 text-accent"
              >
                {t("viewRole")}
              </ButtonLink>
            </article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
