export const projectCategories = [
  { id: "technology", label: "Technology" },
  { id: "ai", label: "AI" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "construction", label: "Construction" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "oil-gas", label: "Oil & Gas" },
  { id: "training", label: "Training" },
  { id: "sustainability", label: "Sustainability" },
  { id: "investment", label: "Investment" },
  { id: "building-management", label: "Building Management" },
  { id: "manpower", label: "Manpower" },
] as const;

export type ProjectCategoryId = (typeof projectCategories)[number]["id"];

export type ProjectTimelinePhase = {
  phase: string;
  title: string;
  description: string;
};

export type ProjectAchievement = {
  value: string;
  label: string;
};

export type ProjectDownload = {
  title: string;
  type: string;
  size: string;
};

export type ProjectCoordinates = {
  lat: number;
  lng: number;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategoryId;
  categoryLabel: string;
  client: string;
  industry: string;
  location: string;
  country: string;
  coordinates: ProjectCoordinates;
  duration: string;
  year: number;
  featured: boolean;
  heroImage: string;
  thumbnail: string;
  gallery: string[];
  servicesDelivered: string[];
  challenge: string;
  solution: string;
  technologies: string[];
  timeline: ProjectTimelinePhase[];
  achievements: ProjectAchievement[];
  downloads: ProjectDownload[];
  hasVideo: boolean;
  relatedSlugs: string[];
  keywords: string[];
};

export const portfolioStats = [
  { value: 2025, suffix: "", label: "Year Established" },
  { value: 10, suffix: "+", label: "Sectors Served" },
  { value: 100, suffix: "%", label: "Omani Owned" },
] as const;
