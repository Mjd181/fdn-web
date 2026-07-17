import type { ServiceIconName } from "@/lib/service-icons";

export type ServiceCapability = {
  title: string;
  description: string;
  icon: ServiceIconName;
};

export type ServiceIndustry = {
  name: string;
  description: string;
};

export type ServiceSolution = {
  title: string;
  description: string;
  image: string;
};

export type ServiceBenefit = {
  title: string;
  description: string;
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type ServiceMetric = {
  value: number;
  suffix: string;
  label: string;
};

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServicePage = {
  slug: string;
  divisionId: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  description: string;
  heroImage: string;
  /** Optional real footage used only when it matches this service. */
  heroVideo?: string;
  overviewImage: string;
  overviewImageFit?: "cover" | "contain";
  secondaryImage: string;
  keywords: string[];
  overview: {
    headline: string;
    paragraphs: string[];
  };
  capabilities: ServiceCapability[];
  industries: ServiceIndustry[];
  solutions: ServiceSolution[];
  benefits: ServiceBenefit[];
  process: ServiceProcessStep[];
  metrics: ServiceMetric[];
  faq: ServiceFAQ[];
};

export const servicesHubImage = "/assets/industries/energy.jpg";

export const defaultProcess: ServiceProcessStep[] = [
  { step: "01", title: "Discovery", description: "Deep-dive assessment of your requirements, objectives, and operational context." },
  { step: "02", title: "Strategy", description: "Tailored roadmap with milestones, resource allocation, and success criteria." },
  { step: "03", title: "Delivery", description: "Agile execution with dedicated teams, quality gates, and transparent reporting." },
  { step: "04", title: "Optimization", description: "Continuous improvement, performance monitoring, and long-term partnership support." },
];
