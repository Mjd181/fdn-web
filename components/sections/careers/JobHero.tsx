"use client";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DisplayHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import type { JobPosting } from "@/config/careers";
import { careersHubImage } from "@/config/careers";
import { defaultTransition, fadeUp } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

type JobHeroProps = {
  job: JobPosting;
  breadcrumbs: { name: string; path: string }[];
};

export default function JobHero({ job, breadcrumbs }: JobHeroProps) {
  const t = useTranslations("careersUi.jobHero");
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="job-hero-heading"
      className="relative flex min-h-[75vh] items-end overflow-hidden bg-background"
    >
      <motion.div
        className="absolute inset-0"
        style={prefersReducedMotion ? undefined : { y: imageY }}
      >
        <Image
          src={careersHubImage}
          alt={t("imageAlt", { title: job.title })}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div aria-hidden className="hero-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-container-x pb-20 pt-36 sm:pb-28 sm:pt-44">
        <ScrollReveal>
          <Breadcrumbs items={breadcrumbs} />
          <Eyebrow>{job.departmentLabel}</Eyebrow>
          <span aria-hidden className="accent-line" />
          <DisplayHeading id="job-hero-heading" className="mt-8 max-w-4xl">
            {job.title}
          </DisplayHeading>
          <Lead className="mt-6 max-w-2xl">{job.summary}</Lead>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted">
            <span>{job.location}, {job.country}</span>
            <span aria-hidden>·</span>
            <span>{job.employmentTypeLabel}</span>
            <span aria-hidden>·</span>
            <span>{job.experienceLevelLabel}</span>
            {job.salaryRange && (
              <>
                <span aria-hidden>·</span>
                <span>{job.salaryRange}</span>
              </>
            )}
          </div>
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <ButtonLink href={`/careers/apply?job=${job.slug}`} size="lg">
              {t("applyNow")}
            </ButtonLink>
            <ButtonLink href="#job-details" variant="secondary" size="lg">
              {t("viewDetails")}
            </ButtonLink>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
