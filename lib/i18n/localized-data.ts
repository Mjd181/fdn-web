import type { Article } from "@/config/media";
import { getArticleBySlug } from "@/config/media";
import type { JobPosting } from "@/config/careers";
import { getJobBySlug } from "@/config/careers";
import type { Project } from "@/config/projects";
import { getProjectBySlug } from "@/config/projects";
import type { ServicePage } from "@/config/services";
import { getServiceBySlug } from "@/config/services";
import type { Locale } from "@/i18n/routing";
import {
  mergeArticleContent,
  mergeJobContent,
  mergeProjectContent,
  mergeServiceContent,
  type ArticleContentOverlay,
  type JobContentOverlay,
  type ProjectContentOverlay,
} from "./merge-content";
import { getServiceContentOverlay, getMessages } from "./messages";

function getContentOverlay<T>(
  locale: Locale,
  section: "projects" | "articles" | "jobs",
  slug: string,
): T | null {
  const content = getMessages(locale).content as unknown as
    | Record<string, Record<string, T>>
    | undefined;
  return content?.[section]?.[slug] ?? null;
}

export async function getLocalizedService(
  slug: string,
  locale: Locale,
): Promise<ServicePage | undefined> {
  const service = getServiceBySlug(slug);
  if (!service) return undefined;
  const overlay = getServiceContentOverlay(locale, slug);
  return mergeServiceContent(service, overlay);
}

export async function getLocalizedProject(
  slug: string,
  locale: Locale,
): Promise<Project | undefined> {
  const project = getProjectBySlug(slug);
  if (!project) return undefined;
  const overlay = getContentOverlay<ProjectContentOverlay>(locale, "projects", slug);
  return mergeProjectContent(project, overlay);
}

export async function getLocalizedArticle(
  slug: string,
  locale: Locale,
): Promise<Article | undefined> {
  const article = getArticleBySlug(slug);
  if (!article) return undefined;
  const overlay = getContentOverlay<ArticleContentOverlay>(locale, "articles", slug);
  return mergeArticleContent(article, overlay);
}

export function getLocalizedJob(
  slug: string,
  locale: Locale,
): JobPosting | undefined {
  const job = getJobBySlug(slug);
  if (!job) return undefined;
  const overlay = getContentOverlay<JobContentOverlay>(locale, "jobs", slug);
  return mergeJobContent(job, overlay);
}
