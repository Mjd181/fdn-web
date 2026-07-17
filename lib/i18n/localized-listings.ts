import type { JobPosting } from "@/config/careers";
import { allJobs } from "@/config/careers";
import { allArticles, allPressReleases, allEvents, allPublications } from "@/config/media";
import { allProjects } from "@/config/projects";
import { allServices } from "@/config/services";
import type { Locale } from "@/i18n/routing";
import { getLocalizedArticle, getLocalizedJob, getLocalizedProject } from "./localized-data";
import { getServiceContentOverlay, getMessages } from "./messages";
import { mergeServiceContent } from "./merge-content";

export async function getLocalizedJobs(locale: Locale) {
  return allJobs
    .map((job) => getLocalizedJob(job.slug, locale))
    .filter((job): job is JobPosting => Boolean(job));
}

export async function getLocalizedProjectsList(locale: Locale) {
  return Promise.all(allProjects.map((project) => getLocalizedProject(project.slug, locale))).then(
    (projects) => projects.filter((project): project is NonNullable<typeof project> => Boolean(project)),
  );
}

export async function getLocalizedArticlesList(locale: Locale) {
  return Promise.all(allArticles.map((article) => getLocalizedArticle(article.slug, locale))).then(
    (articles) => articles.filter((article): article is NonNullable<typeof article> => Boolean(article)),
  );
}

export async function getLocalizedServicesList(locale: Locale) {
  return Promise.all(
    allServices.map(async (service) => {
      const overlay = getServiceContentOverlay(locale, service.slug);
      return mergeServiceContent(service, overlay);
    }),
  );
}

export function getLocalizedPressReleases(locale: Locale) {
  const content = getMessages(locale).content as { press?: Record<string, { title?: string; excerpt?: string }> };
  return allPressReleases.map((item) => {
    const overlay = content.press?.[item.slug];
    return {
      ...item,
      title: overlay?.title ?? item.title,
      excerpt: overlay?.excerpt ?? item.excerpt,
    };
  });
}

export function getLocalizedEvents(locale: Locale) {
  const content = getMessages(locale).content as { events?: Record<string, { title?: string; description?: string }> };
  return allEvents.map((item) => {
    const overlay = content.events?.[item.slug];
    return {
      ...item,
      title: overlay?.title ?? item.title,
      description: overlay?.description ?? item.description,
    };
  });
}

export function getLocalizedPublications(locale: Locale) {
  const content = getMessages(locale).content as {
    publications?: Record<string, { title?: string; description?: string; typeLabel?: string }>;
  };
  return allPublications.map((item) => {
    const overlay = content.publications?.[item.slug];
    return {
      ...item,
      title: overlay?.title ?? item.title,
      description: overlay?.description ?? item.description,
      typeLabel: overlay?.typeLabel ?? item.typeLabel,
    };
  });
}
