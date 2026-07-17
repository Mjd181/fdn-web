export type {
  Project,
  ProjectCategoryId,
  ProjectTimelinePhase,
  ProjectAchievement,
  ProjectDownload,
  ProjectCoordinates,
} from "./types";

export {
  projectCategories,
  portfolioStats,
} from "./types";

export { projectsHubImage } from "./images";

export {
  allProjects,
  getProjectBySlug,
  getAllProjectSlugs,
  getFeaturedProjects,
  getRelatedProjects,
  getProjectsByCategory,
} from "./data";
