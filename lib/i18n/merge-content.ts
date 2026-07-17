import type { Article, ArticleSection } from "@/config/media";
import type { JobPosting } from "@/config/careers";
import type { Project } from "@/config/projects";
import type { ServicePage } from "@/config/services";

type TextItem = {
  title?: string;
  name?: string;
  description?: string;
  question?: string;
  answer?: string;
  label?: string;
  phase?: string;
  value?: string;
  content?: string;
  attribution?: string;
};

type ServiceContentOverlay = {
  title?: string;
  shortTitle?: string;
  eyebrow?: string;
  description?: string;
  tagline?: string;
  overview?: { headline?: string; paragraphs?: string[] };
  capabilities?: TextItem[];
  industries?: TextItem[];
  solutions?: TextItem[];
  benefits?: TextItem[];
  process?: TextItem[];
  metrics?: TextItem[];
  faq?: TextItem[];
};

function mergeTextItems<T extends TextItem>(base: T[], overlay?: TextItem[]): T[] {
  if (!overlay?.length) return base;
  return base.map((item, index) => {
    const patch = overlay[index];
    if (!patch) return item;
    return {
      ...item,
      ...(patch.title ? { title: patch.title } : {}),
      ...(patch.name ? { name: patch.name } : {}),
      ...(patch.description ? { description: patch.description } : {}),
      ...(patch.question ? { question: patch.question } : {}),
      ...(patch.answer ? { answer: patch.answer } : {}),
      ...(patch.label ? { label: patch.label } : {}),
      ...(patch.phase ? { phase: patch.phase } : {}),
      ...(patch.value ? { value: patch.value } : {}),
      ...(patch.content ? { content: patch.content } : {}),
      ...(patch.attribution ? { attribution: patch.attribution } : {}),
    };
  });
}

function mergeStringArray(base: string[], overlay?: string[]): string[] {
  if (!overlay?.length) return base;
  return base.map((item, index) => overlay[index] ?? item);
}

export function mergeServiceContent(
  base: ServicePage,
  overlay?: ServiceContentOverlay | null,
): ServicePage {
  if (!overlay) return base;

  return {
    ...base,
    ...(overlay.title ? { title: overlay.title } : {}),
    ...(overlay.shortTitle ? { shortTitle: overlay.shortTitle } : {}),
    ...(overlay.eyebrow ? { eyebrow: overlay.eyebrow } : {}),
    ...(overlay.description ? { description: overlay.description } : {}),
    ...(overlay.tagline ? { tagline: overlay.tagline } : {}),
    overview: overlay.overview
      ? {
          headline: overlay.overview.headline ?? base.overview.headline,
          paragraphs: overlay.overview.paragraphs ?? base.overview.paragraphs,
        }
      : base.overview,
    capabilities: mergeTextItems(base.capabilities, overlay.capabilities),
    industries: mergeTextItems(base.industries, overlay.industries),
    solutions: mergeTextItems(base.solutions, overlay.solutions),
    benefits: mergeTextItems(base.benefits, overlay.benefits),
    process: mergeTextItems(base.process, overlay.process),
    metrics: base.metrics.map((metric, index) => {
      const patch = overlay.metrics?.[index];
      if (!patch?.label) return metric;
      return { ...metric, label: patch.label };
    }),
    faq: mergeTextItems(base.faq, overlay.faq),
  };
}

type ProjectContentOverlay = {
  title?: string;
  tagline?: string;
  description?: string;
  categoryLabel?: string;
  challenge?: string;
  solution?: string;
  servicesDelivered?: string[];
  technologies?: string[];
  timeline?: TextItem[];
  achievements?: TextItem[];
};

type JobContentOverlay = {
  title?: string;
  summary?: string;
  description?: string;
  departmentLabel?: string;
  employmentTypeLabel?: string;
  experienceLevelLabel?: string;
  responsibilities?: string[];
  requirements?: string[];
  qualifications?: string[];
  benefits?: string[];
};

type ArticleSectionOverlay = {
  type?: ArticleSection["type"];
  id?: string;
  content?: string;
  attribution?: string;
  alt?: string;
  caption?: string;
};

type ArticleContentOverlay = {
  title?: string;
  excerpt?: string;
  categoryLabel?: string;
  tableOfContents?: TextItem[];
  sections?: ArticleSectionOverlay[];
};

export function mergeProjectContent(
  base: Project,
  overlay?: ProjectContentOverlay | null,
): Project {
  if (!overlay) return base;
  return {
    ...base,
    ...(overlay.title ? { title: overlay.title } : {}),
    ...(overlay.tagline ? { tagline: overlay.tagline } : {}),
    ...(overlay.description ? { description: overlay.description } : {}),
    ...(overlay.categoryLabel ? { categoryLabel: overlay.categoryLabel } : {}),
    ...(overlay.challenge ? { challenge: overlay.challenge } : {}),
    ...(overlay.solution ? { solution: overlay.solution } : {}),
    servicesDelivered: mergeStringArray(base.servicesDelivered, overlay.servicesDelivered),
    technologies: mergeStringArray(base.technologies, overlay.technologies),
    timeline: mergeTextItems(base.timeline, overlay.timeline),
    achievements: mergeTextItems(base.achievements, overlay.achievements),
  };
}

export function mergeJobContent(
  base: JobPosting,
  overlay?: JobContentOverlay | null,
): JobPosting {
  if (!overlay) return base;
  return {
    ...base,
    ...(overlay.title ? { title: overlay.title } : {}),
    ...(overlay.summary ? { summary: overlay.summary } : {}),
    ...(overlay.description ? { description: overlay.description } : {}),
    ...(overlay.departmentLabel ? { departmentLabel: overlay.departmentLabel } : {}),
    ...(overlay.employmentTypeLabel ? { employmentTypeLabel: overlay.employmentTypeLabel } : {}),
    ...(overlay.experienceLevelLabel ? { experienceLevelLabel: overlay.experienceLevelLabel } : {}),
    responsibilities: mergeStringArray(base.responsibilities, overlay.responsibilities),
    requirements: mergeStringArray(base.requirements, overlay.requirements),
    qualifications: mergeStringArray(base.qualifications, overlay.qualifications),
    benefits: mergeStringArray(base.benefits, overlay.benefits),
  };
}

function mergeArticleSections(
  base: ArticleSection[],
  overlay?: ArticleSectionOverlay[],
): ArticleSection[] {
  if (!overlay?.length) return base;
  return base.map((section, index) => {
    const patch = overlay[index];
    if (!patch) return section;
    if (section.type === "paragraph") {
      return { ...section, ...(patch.content ? { content: patch.content } : {}) };
    }
    if (section.type === "heading") {
      return {
        ...section,
        ...(patch.content ? { content: patch.content } : {}),
        ...(patch.id ? { id: patch.id } : {}),
      };
    }
    if (section.type === "quote") {
      return {
        ...section,
        ...(patch.content ? { content: patch.content } : {}),
        ...(patch.attribution ? { attribution: patch.attribution } : {}),
      };
    }
    if (section.type === "image") {
      return {
        ...section,
        ...(patch.alt ? { alt: patch.alt } : {}),
        ...(patch.caption ? { caption: patch.caption } : {}),
      };
    }
    return section;
  });
}

export function mergeArticleContent(
  base: Article,
  overlay?: ArticleContentOverlay | null,
): Article {
  if (!overlay) return base;
  return {
    ...base,
    ...(overlay.title ? { title: overlay.title } : {}),
    ...(overlay.excerpt ? { excerpt: overlay.excerpt } : {}),
    ...(overlay.categoryLabel ? { categoryLabel: overlay.categoryLabel } : {}),
    tableOfContents: overlay.tableOfContents
      ? base.tableOfContents.map((item, i) => ({
          ...item,
          title: overlay.tableOfContents?.[i]?.title ?? item.title,
        }))
      : base.tableOfContents,
    sections: mergeArticleSections(base.sections, overlay.sections),
  };
}

export type {
  ServiceContentOverlay,
  ProjectContentOverlay,
  JobContentOverlay,
  ArticleContentOverlay,
};
