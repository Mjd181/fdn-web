import type { Project, ProjectCategoryId } from "./types";

/**
 * Portfolio entries are intentionally withheld until FDN can publish verified
 * client approvals, scope, imagery, and outcomes.
 */
export const allProjects: Project[] = [];

export function getProjectBySlug(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
  return allProjects.map((project) => project.slug);
}

export function getFeaturedProjects() {
  return allProjects.filter((project) => project.featured);
}

export function getRelatedProjects(slugs: string[]) {
  return allProjects.filter((project) => slugs.includes(project.slug));
}

export function getProjectsByCategory(category: ProjectCategoryId) {
  return allProjects.filter((project) => project.category === category);
}
