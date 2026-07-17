"use client";

import dynamic from "next/dynamic";
import PageHero from "@/components/sections/about/PageHero";
import { allJobs, careersHubImage } from "@/config/careers";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";

const CareersStats = dynamic(() => import("./CareersStats"));
const CompanyCulture = dynamic(() =>
  import("./CompanyCulture").then((m) => ({ default: m.default })),
);
const LifeAtFdnSection = dynamic(() =>
  import("./CompanyCulture").then((m) => ({ default: m.LifeAtFdnSection })),
);
const JobListings = dynamic(() => import("./JobListings"));
const DepartmentsSection = dynamic(() =>
  import("./JobListings").then((m) => ({ default: m.DepartmentsSection })),
);
const RecruitmentProcessSection = dynamic(() => import("./RecruitmentProcessSection"));
const TestimonialsSlider = dynamic(() => import("./TestimonialsSlider"));
const CareersFAQ = dynamic(() => import("./CareersFAQ"));
const CareersCTA = dynamic(() =>
  import("./CareersFAQ").then((m) => ({ default: m.CareersCTA })),
);

export default function CareersPageContent() {
  const t = useTranslations("careersUi.hub");

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={careersHubImage}
        imageAlt={t("imageAlt")}
        fullHeight
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="#open-positions" size="lg">
            {t("viewOpenRoles")}
          </ButtonLink>
          <ButtonLink href="#culture" variant="secondary" size="lg">
            {t("ourCulture")}
          </ButtonLink>
        </div>
      </PageHero>
      <CareersStats />
      <CompanyCulture />
      <LifeAtFdnSection />
      <section className="py-section-y-sm sm:py-section-y">
        <div className="mx-auto max-w-7xl px-container-x">
          <JobListings jobs={[...allJobs]} />
        </div>
      </section>
      <section className="bg-surface py-section-y-sm sm:py-section-y">
        <div className="mx-auto max-w-7xl px-container-x">
          <DepartmentsSection />
        </div>
      </section>
      <RecruitmentProcessSection />
      <TestimonialsSlider />
      <CareersFAQ />
      <CareersCTA />
    </>
  );
}
