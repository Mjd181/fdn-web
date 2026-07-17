"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { JobPosting } from "@/config/careers";
import { siteConfig } from "@/config/site";
import { useTranslations } from "next-intl";

type JobDetailsProps = {
  job: JobPosting;
};

function DetailList({ items, title }: { items: string[]; title: string }) {
  return (
    <ScrollReveal>
      <SectionHeading className="text-xl">{title}</SectionHeading>
      <ul className="mt-4 space-y-3" role="list">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-muted">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </ScrollReveal>
  );
}

export default function JobDetails({ job }: JobDetailsProps) {
  const t = useTranslations("careersUi.jobDetails");

  return (
    <>
      <Section id="job-details" aria-labelledby="job-overview-heading">
        <ScrollReveal className="mb-12 max-w-3xl">
          <Eyebrow>{t("overviewEyebrow")}</Eyebrow>
          <SectionHeading id="job-overview-heading">{t("overviewTitle")}</SectionHeading>
          <BodyText className="mt-4 text-base">{job.description}</BodyText>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <DetailList items={job.responsibilities} title={t("responsibilities")} />
          <DetailList items={job.requirements} title={t("requirements")} />
          <DetailList items={job.qualifications} title={t("qualifications")} />
          <DetailList items={job.benefits} title={t("benefits")} />
        </div>
      </Section>

      <Section variant="surface" aria-labelledby="company-overview-heading">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow>{t("companyEyebrow")}</Eyebrow>
          <SectionHeading id="company-overview-heading">
            {t("companyTitle", { company: siteConfig.name })}
          </SectionHeading>
          <BodyText className="mt-4 text-base">
            {t("companyParagraph1", { legalName: siteConfig.legalName })}
          </BodyText>
          <BodyText className="mt-4">{t("companyParagraph2")}</BodyText>
        </ScrollReveal>
      </Section>
    </>
  );
}
