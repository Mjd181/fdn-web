import type { Locale } from "@/i18n/routing";
import {
  businessDivisions as enDivisions,
  heroComposition as enHero,
  homepageStats as enStats,
  industries as enIndustries,
  whyFdnItems as enWhy,
  aboutTimeline as enTimeline,
} from "@/config/homepage";
import { allServices } from "@/config/services";

type MessageContent = {
  home: {
    hero: { ctaDivisions: string; ctaContact: string; scroll: string };
    heroLabels: Record<string, string>;
    about: {
      eyebrow: string;
      title: string;
      description: string;
      yearsLabel: string;
    };
    timeline: Array<{ year: string; title: string; description: string }>;
    divisions: {
      eyebrow: string;
      title: string;
      description: string;
      explore: string;
    };
    divisionItems: Record<string, { title: string; description: string }>;
    projects: {
      eyebrow: string;
      title: string;
      viewAll: string;
      all: string;
    };
    industries: {
      eyebrow: string;
      title: string;
      description: string;
      learnMore: string;
      viewAll: string;
    };
    industryItems: Record<string, { title: string; description: string }>;
    statistics: { eyebrow: string; title: string };
    statLabels: Record<string, string>;
    why: { eyebrow: string; title: string };
    whyItems: Record<string, { title: string; description: string }>;
    partners: { eyebrow: string; title: string };
    news: {
      eyebrow: string;
      title: string;
      description: string;
      viewAll: string;
      readArticle: string;
    };
    careers: {
      eyebrow: string;
      title: string;
      description: string;
      viewAll: string;
    };
    careerStatLabels: Record<string, string>;
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      cta: string;
      profile: string;
    };
  };
  content: {
    services: Record<string, { title?: string; tagline?: string; description?: string; hero?: { eyebrow: string; title: string; description: string } }>;
  };
};

export function getLocalizedHomepageStats(locale: Locale, messages: MessageContent) {
  return enStats.map((stat) => ({
    ...stat,
    label: messages.home.statLabels[stat.label] ?? stat.label,
  }));
}

export function getLocalizedHeroComposition(locale: Locale, messages: MessageContent) {
  return enHero.map((item) => ({
    ...item,
    label: messages.home.heroLabels[item.id] ?? item.label,
  }));
}

export function getLocalizedBusinessDivisions(locale: Locale, messages: MessageContent) {
  return enDivisions.map((division) => {
    const localized = messages.home.divisionItems[division.id];
    return {
      ...division,
      title: localized?.title ?? division.title,
      description: localized?.description ?? division.description,
    };
  });
}

export function getLocalizedIndustries(locale: Locale, messages: MessageContent) {
  return enIndustries.map((industry) => {
    const localized = messages.home.industryItems[industry.id];
    return {
      ...industry,
      title: localized?.title ?? industry.title,
      description: localized?.description ?? industry.description,
    };
  });
}

export function getLocalizedWhyFdn(locale: Locale, messages: MessageContent) {
  return enWhy.map((item, index) => {
    const key = String(index + 1).padStart(2, "0");
    const localized = messages.home.whyItems[key];
    return {
      ...item,
      title: localized?.title ?? item.title,
      description: localized?.description ?? item.description,
    };
  });
}

export function getLocalizedAboutTimeline(locale: Locale, messages: MessageContent) {
  return enTimeline.map((item, index) => {
    const localized = messages.home.timeline[index];
    return {
      year: item.year,
      title: localized?.title ?? item.title,
      description: localized?.description ?? item.description,
    };
  });
}

export function getLocalizedServices(_locale: Locale, messages: MessageContent) {
  return allServices.map((service) => {
    const localized = messages.content?.services?.[service.slug];
    return {
      ...service,
      title: localized?.title ?? service.title,
      tagline: localized?.tagline ?? service.tagline,
      description: localized?.description ?? service.description,
    };
  });
}
