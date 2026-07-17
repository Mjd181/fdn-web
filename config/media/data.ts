import type { Article, GalleryPhoto, GalleryVideo, MediaEvent, PressRelease, Publication } from "./types";

/**
 * FDN is new. Public news, press material, events, and publications are added
 * only once they are factual, approved, and ready to share.
 */
export const allArticles: Article[] = [];
export const allPressReleases: PressRelease[] = [];
export const allEvents: MediaEvent[] = [];
export const allPublications: Publication[] = [];
export const galleryPhotos: GalleryPhoto[] = [];
export const galleryVideos: GalleryVideo[] = [];

export function getArticleBySlug(slug: string): Article | undefined {
  return allArticles.find((article) => article.slug === slug);
}

export function getAllArticleSlugs(): string[] {
  return allArticles.map((article) => article.slug);
}

export function getRelatedArticles(slugs: string[]): Article[] {
  return allArticles.filter((article) => slugs.includes(article.slug));
}

export function getFeaturedArticles(): Article[] {
  return allArticles.filter((article) => article.featured);
}

export function getTrendingArticles(): Article[] {
  return allArticles.filter((article) => article.trending);
}

export function getPopularArticles(): Article[] {
  return allArticles.filter((article) => article.popular);
}

export function getArticlesByCategory(category: string): Article[] {
  return allArticles.filter((article) => article.category === category);
}

export function getArticlesByTopic(topic: string): Article[] {
  return allArticles.filter((article) => article.tags.includes(topic));
}

export function getUpcomingEvents(): MediaEvent[] {
  return allEvents.filter((event) => event.status === "upcoming");
}

export function getPastEvents(): MediaEvent[] {
  return allEvents.filter((event) => event.status === "past");
}
