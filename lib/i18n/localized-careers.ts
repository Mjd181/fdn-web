import {
  careersFaq,
  careersStats,
  cultureValues,
  employeeBenefits,
  jobDepartments,
  employmentTypes,
  experienceLevels,
  lifeAtFdn,
  recruitmentProcess,
  testimonials,
} from "@/config/careers";
import type { Locale } from "@/i18n/routing";
import { getMessages } from "./messages";
import { getNested, mergeStringArray } from "./overlay";

type CareersUiOverlay = {
  benefits?: { items?: Record<string, { title?: string; description?: string }> };
  culture?: {
    values?: Record<string, { title?: string; description?: string }>;
    lifeAtFdn?: {
      headline?: string;
      description?: string;
      highlights?: string[];
    };
  };
  recruitment?: { steps?: Record<string, { title?: string; description?: string }> };
  testimonials?: { items?: Record<string, { name?: string; role?: string; department?: string; quote?: string }> };
  faq?: { items?: Record<string, { question?: string; answer?: string }> };
  stats?: { labels?: Record<string, string> };
  filters?: {
    departments?: Record<string, string>;
    employmentTypes?: Record<string, string>;
    experienceLevels?: Record<string, string>;
  };
};

function careersUi(locale: Locale): CareersUiOverlay {
  return getNested<CareersUiOverlay>(getMessages(locale), "careersUi") ?? {};
}

export function getLocalizedEmployeeBenefits(locale: Locale) {
  const items = careersUi(locale).benefits?.items ?? {};
  return employeeBenefits.map((benefit) => ({
    ...benefit,
    title: items[benefit.icon]?.title ?? benefit.title,
    description: items[benefit.icon]?.description ?? benefit.description,
  }));
}

export function getLocalizedCultureValues(locale: Locale) {
  const items = careersUi(locale).culture?.values ?? {};
  const keys = ["01", "02", "03", "04"];
  return cultureValues.map((value, index) => {
    const key = keys[index] ?? String(index + 1).padStart(2, "0");
    const overlay = items[key];
    return {
      ...value,
      title: overlay?.title ?? value.title,
      description: overlay?.description ?? value.description,
    };
  });
}

export function getLocalizedLifeAtFdn(locale: Locale) {
  const overlay = careersUi(locale).culture?.lifeAtFdn;
  return {
    headline: overlay?.headline ?? lifeAtFdn.headline,
    description: overlay?.description ?? lifeAtFdn.description,
    highlights: mergeStringArray(lifeAtFdn.highlights, overlay?.highlights),
    image: lifeAtFdn.image,
  };
}

export function getLocalizedRecruitmentProcess(locale: Locale) {
  const items = careersUi(locale).recruitment?.steps ?? {};
  return recruitmentProcess.map((step) => {
    const overlay = items[step.step];
    return {
      ...step,
      title: overlay?.title ?? step.title,
      description: overlay?.description ?? step.description,
    };
  });
}

export function getLocalizedTestimonials(locale: Locale) {
  const items = careersUi(locale).testimonials?.items ?? {};
  const keys = ["01", "02", "03", "04"];
  return testimonials.map((item, index) => {
    const key = keys[index] ?? String(index + 1).padStart(2, "0");
    const overlay = items[key];
    return {
      ...item,
      name: overlay?.name ?? item.name,
      role: overlay?.role ?? item.role,
      department: overlay?.department ?? item.department,
      quote: overlay?.quote ?? item.quote,
    };
  });
}

export function getLocalizedCareersFaq(locale: Locale) {
  const items = careersUi(locale).faq?.items ?? {};
  const keys = ["01", "02", "03", "04", "05", "06"];
  return careersFaq.map((item, index) => {
    const key = keys[index] ?? String(index + 1).padStart(2, "0");
    const overlay = items[key];
    return {
      question: overlay?.question ?? item.question,
      answer: overlay?.answer ?? item.answer,
    };
  });
}

export function getLocalizedCareersStats(locale: Locale) {
  const labels = careersUi(locale).stats?.labels ?? {};
  return careersStats.map((stat) => ({
    ...stat,
    label: labels[stat.label] ?? stat.label,
  }));
}

export function getLocalizedJobDepartments(locale: Locale) {
  const labels = careersUi(locale).filters?.departments ?? {};
  return jobDepartments.map((dept) => ({
    ...dept,
    label: labels[dept.id] ?? dept.label,
  }));
}

export function getLocalizedEmploymentTypes(locale: Locale) {
  const labels = careersUi(locale).filters?.employmentTypes ?? {};
  return employmentTypes.map((type) => ({
    ...type,
    label: labels[type.id] ?? type.label,
  }));
}

export function getLocalizedExperienceLevels(locale: Locale) {
  const labels = careersUi(locale).filters?.experienceLevels ?? {};
  return experienceLevels.map((level) => ({
    ...level,
    label: labels[level.id] ?? level.label,
  }));
}
