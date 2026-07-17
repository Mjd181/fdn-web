"use client";

import { CareersCTA } from "@/components/sections/careers/CareersFAQ";
import type { JobPosting } from "@/config/careers";
import { getRelatedJobs } from "@/config/careers";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import JobHero from "./JobHero";

const JobDetails = dynamic(() => import("./JobDetails"));
const RelatedJobs = dynamic(() => import("./RelatedJobs"));

type JobPageContentProps = {
  job: JobPosting;
};

export default function JobPageContent({ job }: JobPageContentProps) {
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const breadcrumbs = [
    { name: tCommon("home"), path: "/" },
    { name: tNav("careers"), path: "/careers" },
    { name: job.title, path: `/careers/${job.slug}` },
  ];
  const related = getRelatedJobs(job.relatedSlugs);

  return (
    <>
      <JobHero job={job} breadcrumbs={breadcrumbs} />
      <JobDetails job={job} />
      <RelatedJobs jobs={related} />
      <CareersCTA />
    </>
  );
}
