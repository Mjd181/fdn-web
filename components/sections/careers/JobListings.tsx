"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BodyText, CardTitle, Eyebrow } from "@/components/ui/Typography";
import type { JobPosting } from "@/config/careers";
import { jobCountries } from "@/config/careers";
import {
  getLocalizedEmploymentTypes,
  getLocalizedExperienceLevels,
  getLocalizedJobDepartments,
} from "@/lib/i18n/localized-careers";
import { getLocalizedJob } from "@/lib/i18n/localized-data";
import type { Locale } from "@/i18n/routing";
import { IconArrowRight } from "@/lib/icons";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";

type JobFilters = {
  department: string;
  country: string;
  employmentType: string;
  experienceLevel: string;
  search: string;
};

export function JobCard({ job }: { job: JobPosting }) {
  const t = useTranslations("careersUi.listings");

  return (
    <motion.article
      layout
      className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {job.departmentLabel}
          </p>
          <Link href={`/careers/${job.slug}`}>
            <CardTitle className="mt-1 text-xl transition-colors group-hover:text-accent">
              {job.title}
            </CardTitle>
          </Link>
          <BodyText className="mt-2 line-clamp-2">{job.summary}</BodyText>
          <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
            <span>{job.location}, {job.country}</span>
            <span aria-hidden>·</span>
            <span>{job.employmentTypeLabel}</span>
            <span aria-hidden>·</span>
            <span>{job.experienceLevelLabel}</span>
          </div>
        </div>
        <ButtonLink
          href={`/careers/${job.slug}`}
          variant="ghost"
          size="sm"
          className="shrink-0 gap-2 p-0 text-accent"
        >
          {t("viewRole")}
          <IconArrowRight className="transition-transform group-hover:translate-x-1" />
        </ButtonLink>
      </div>
    </motion.article>
  );
}

export default function JobListings({ jobs: rawJobs }: { jobs: JobPosting[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.listings");
  const prefersReducedMotion = useReducedMotion();
  const jobDepartments = getLocalizedJobDepartments(locale);
  const employmentTypes = getLocalizedEmploymentTypes(locale);
  const experienceLevels = getLocalizedExperienceLevels(locale);
  const jobs = useMemo(
    () =>
      rawJobs
        .map((job) => getLocalizedJob(job.slug, locale))
        .filter((job): job is JobPosting => Boolean(job)),
    [rawJobs, locale],
  );
  const [filters, setFilters] = useState<JobFilters>({
    department: "all",
    country: "all",
    employmentType: "all",
    experienceLevel: "all",
    search: "",
  });

  const filtered = jobs.filter((job) => {
    if (filters.department !== "all" && job.department !== filters.department) return false;
    if (filters.country !== "all" && job.country !== filters.country) return false;
    if (filters.employmentType !== "all" && job.employmentType !== filters.employmentType) return false;
    if (filters.experienceLevel !== "all" && job.experienceLevel !== filters.experienceLevel) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      return (
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.departmentLabel.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectClass =
    "h-10 rounded-full border border-border bg-background px-4 text-sm text-foreground focus:border-accent focus:outline-none";

  return (
    <div id="open-positions">
      <ScrollReveal className="mb-10">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-4 text-muted">{t("positionsCount", { count: filtered.length })}</p>
      </ScrollReveal>

      <ScrollReveal className="mb-8 space-y-4">
        <input
          type="search"
          placeholder={t("searchPlaceholder")}
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          aria-label={t("searchAriaLabel")}
          className="h-11 w-full rounded-full border border-border bg-surface px-5 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
        <div className="flex flex-wrap gap-3">
          <select
            value={filters.department}
            onChange={(e) => setFilters((f) => ({ ...f, department: e.target.value }))}
            aria-label={t("filterDepartment")}
            className={selectClass}
          >
            <option value="all">{t("allDepartments")}</option>
            {jobDepartments.map((d) => (
              <option key={d.id} value={d.id}>{d.label}</option>
            ))}
          </select>
          <select
            value={filters.country}
            onChange={(e) => setFilters((f) => ({ ...f, country: e.target.value }))}
            aria-label={t("filterCountry")}
            className={selectClass}
          >
            <option value="all">{t("allCountries")}</option>
            {jobCountries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={filters.employmentType}
            onChange={(e) => setFilters((f) => ({ ...f, employmentType: e.target.value }))}
            aria-label={t("filterEmploymentType")}
            className={selectClass}
          >
            <option value="all">{t("allTypes")}</option>
            {employmentTypes.map((type) => (
              <option key={type.id} value={type.id}>{type.label}</option>
            ))}
          </select>
          <select
            value={filters.experienceLevel}
            onChange={(e) => setFilters((f) => ({ ...f, experienceLevel: e.target.value }))}
            aria-label={t("filterExperience")}
            className={selectClass}
          >
            <option value="all">{t("allLevels")}</option>
            {experienceLevels.map((l) => (
              <option key={l.id} value={l.id}>{l.label}</option>
            ))}
          </select>
        </div>
      </ScrollReveal>

      <AnimatePresence mode="popLayout">
        <motion.div
          key={JSON.stringify(filters)}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-4"
        >
          {filtered.map((job) => (
            <JobCard key={job.slug} job={job} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-muted">{t("empty")}</p>
      )}
    </div>
  );
}

export function DepartmentsSection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.departments");
  const jobDepartments = getLocalizedJobDepartments(locale);

  return (
    <section aria-labelledby="departments-heading" className="py-section-y-sm sm:py-section-y">
      <ScrollReveal className="mb-10">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <h2 id="departments-heading" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("title")}
        </h2>
      </ScrollReveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {jobDepartments.map((dept, i) => (
          <ScrollReveal key={dept.id} delay={i * 0.05}>
            <div className="rounded-2xl border border-border bg-surface p-5 text-center transition-colors hover:border-accent/30">
              <CardTitle className="text-base">{dept.label}</CardTitle>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
