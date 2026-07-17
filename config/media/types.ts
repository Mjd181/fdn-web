import { aboutAssets, industryImages } from "@/config/assets";

export const newsCategories = [
  { id: "corporate", label: "Corporate" },
  { id: "technology", label: "Technology" },
  { id: "sustainability", label: "Sustainability" },
  { id: "projects", label: "Projects" },
  { id: "leadership", label: "Leadership" },
  { id: "innovation", label: "Innovation" },
] as const;

export type NewsCategoryId = (typeof newsCategories)[number]["id"];

export const insightTopics = [
  { id: "ai", label: "AI" },
  { id: "technology", label: "Technology" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "investment", label: "Investment" },
  { id: "construction", label: "Construction" },
  { id: "energy", label: "Energy" },
  { id: "sustainability", label: "Sustainability" },
  { id: "digital-transformation", label: "Digital Transformation" },
  { id: "leadership", label: "Leadership" },
] as const;

export type InsightTopicId = (typeof insightTopics)[number]["id"];

export type ArticleAuthor = {
  name: string;
  role: string;
  avatar: string;
};

export type ArticleSection =
  | { type: "paragraph"; content: string }
  | { type: "heading"; id: string; content: string }
  | { type: "quote"; content: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  heroImage: string;
  author: ArticleAuthor;
  publishedDate: string;
  readingTimeMinutes: number;
  category: NewsCategoryId;
  categoryLabel: string;
  topics: InsightTopicId[];
  tags: string[];
  featured: boolean;
  trending: boolean;
  popular: boolean;
  sections: ArticleSection[];
  tableOfContents: { id: string; title: string }[];
  gallery?: { src: string; alt: string }[];
  videoUrl?: string;
  pdfUrl?: string;
  relatedSlugs: string[];
  keywords: string[];
};

export type PressRelease = {
  slug: string;
  title: string;
  excerpt: string;
  publishedDate: string;
  location: string;
  pdfUrl?: string;
  tags: string[];
};

export type EventStatus = "upcoming" | "past";

export type MediaEvent = {
  slug: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  time: string;
  location: string;
  format: "in-person" | "virtual" | "hybrid";
  status: EventStatus;
  registrationUrl?: string;
  image: string;
  tags: string[];
};

export type PublicationType =
  | "report"
  | "whitepaper"
  | "brochure"
  | "company-profile"
  | "annual-report";

export type Publication = {
  slug: string;
  title: string;
  description: string;
  type: PublicationType;
  typeLabel: string;
  publishedDate: string;
  coverImage: string;
  pdfUrl: string;
  fileSize: string;
  pages?: number;
  topics: InsightTopicId[];
};

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "office" | "events" | "projects" | "team";
};

export type GalleryVideo = {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  youtubeId: string;
};

export const mediaHubImage = aboutAssets.company;
export const pressHubImage = industryImages.government;
export const eventsHubImage = industryImages.training;
export const publicationsHubImage = aboutAssets.hero;
export const insightsHubImage = industryImages.technology;
export const mediaGalleryImage = aboutAssets.hero;

export const mediaContacts = [
  {
    name: "Sarah Al-Mansouri",
    role: "Director of Communications",
    email: "press@fdn.org",
    phone: "+968 90984077",
  },
  {
    name: "James Okonkwo",
    role: "Media Relations Manager",
    email: "media@fdn.org",
    phone: "+968 90984077",
  },
] as const;

export const pressKitDownloads = [
  { title: "FDN Brand Guidelines", file: "/downloads/fdn-brand-guidelines.pdf", size: "4.2 MB" },
  { title: "Logo Pack (SVG, PNG)", file: "/downloads/fdn-logo-pack.zip", size: "1.8 MB" },
  { title: "Executive Headshots", file: "/downloads/fdn-executive-photos.zip", size: "12.5 MB" },
  { title: "Company Fact Sheet", file: "/downloads/fdn-fact-sheet.pdf", size: "890 KB" },
] as const;

export const mediaNavLinks = [
  { href: "/news", key: "news" },
  { href: "/press", key: "press" },
  { href: "/events", key: "events" },
  { href: "/publications", key: "publications" },
  { href: "/insights", key: "insights" },
  { href: "/media", key: "mediaGallery" },
] as const;
