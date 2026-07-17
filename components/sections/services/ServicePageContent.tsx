"use client";

import type { BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import type { ServicePage } from "@/config/services";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import ServiceHero from "./ServiceHero";

const ServiceOverview = dynamic(() => import("./ServiceOverview"));
const ServiceCapabilities = dynamic(() => import("./ServiceCapabilities"));
const ServiceIndustries = dynamic(() => import("./ServiceIndustries"));
const ServiceSolutions = dynamic(() => import("./ServiceSolutions"));
const ServiceBenefits = dynamic(() => import("./ServiceBenefits"));
const ServiceBrochure = dynamic(() => import("./ServiceBrochure"));
const ServiceProcess = dynamic(() => import("./ServiceProcess"));
const ServiceMetrics = dynamic(() => import("./ServiceMetrics"));
const ServiceFAQSection = dynamic(() => import("./ServiceFAQ"));
const ServiceCTA = dynamic(() => import("./ServiceCTA"));

type ServicePageContentProps = {
  service: ServicePage;
  breadcrumbs: BreadcrumbItem[];
};

export default function ServicePageContent({ service, breadcrumbs }: ServicePageContentProps) {
  const t = useTranslations("servicesUi.hero");

  return (
    <>
      <ServiceHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.description}
        image={service.heroImage}
        video={service.heroVideo}
        imageAlt={t("imageAlt", { service: service.title })}
        breadcrumbs={breadcrumbs}
      />
      <ServiceOverview
        headline={service.overview.headline}
        paragraphs={service.overview.paragraphs}
        overviewImage={service.overviewImage}
        overviewImageFit={service.overviewImageFit}
        secondaryImage={service.secondaryImage}
        serviceTitle={service.shortTitle}
      />
      <ServiceCapabilities capabilities={service.capabilities} />
      <ServiceIndustries industries={service.industries} />
      <ServiceSolutions solutions={service.solutions} />
      <ServiceBenefits benefits={service.benefits} />
      <ServiceBrochure slug={service.slug} serviceTitle={service.shortTitle} />
      <ServiceProcess process={service.process} />
      <ServiceMetrics metrics={service.metrics} />
      <ServiceFAQSection faq={service.faq} />
      <ServiceCTA serviceTitle={service.shortTitle} image={service.heroImage} />
    </>
  );
}
