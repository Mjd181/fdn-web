export type Role =
  | "super_admin"
  | "administrator"
  | "editor"
  | "hr"
  | "marketing"
  | "sales"
  | "project_manager"
  | "viewer";

export type Permission =
  | "pages.read"
  | "pages.write"
  | "pages.delete"
  | "pages.publish"
  | "services.read"
  | "services.write"
  | "services.delete"
  | "projects.read"
  | "projects.write"
  | "projects.delete"
  | "projects.publish"
  | "news.read"
  | "news.write"
  | "news.delete"
  | "news.publish"
  | "media.read"
  | "media.write"
  | "media.delete"
  | "careers.read"
  | "careers.write"
  | "careers.delete"
  | "applications.read"
  | "applications.write"
  | "forms.read"
  | "forms.export"
  | "users.read"
  | "users.write"
  | "users.delete"
  | "settings.read"
  | "settings.write"
  | "audit.read"
  | "translations.read"
  | "translations.write";

export type ContentStatus = "draft" | "published" | "archived";

export type Locale = "en" | "ar";

export type CMSUser = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: Role;
  customPermissions?: Permission[];
  avatar?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
};

export type SessionUser = Omit<CMSUser, "passwordHash">;

export type SEOFields = {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
};

export type CMSPage = {
  id: string;
  slug: string;
  title: string;
  content: string;
  status: ContentStatus;
  locale: Locale;
  seo: SEOFields;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};

export type CMSService = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  icon: string;
  heroImage: string;
  status: ContentStatus;
  locale: Locale;
  seo: SEOFields;
  createdAt: string;
  updatedAt: string;
};

export type CMSProject = {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  description: string;
  location: string;
  heroImage: string;
  gallery: { src: string; alt: string }[];
  timeline: { date: string; title: string; description: string }[];
  downloads: { title: string; url: string; size: string }[];
  status: ContentStatus;
  featured: boolean;
  locale: Locale;
  seo: SEOFields;
  createdAt: string;
  updatedAt: string;
};

export type CMSNews = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  featuredImage: string;
  authorId: string;
  authorName: string;
  status: ContentStatus;
  featured: boolean;
  locale: Locale;
  seo: SEOFields;
  publishDate: string;
  scheduledDate?: string;
  createdAt: string;
  updatedAt: string;
};

export type MediaType = "image" | "video" | "document";

export type CMSMedia = {
  id: string;
  name: string;
  type: MediaType;
  url: string;
  folder: string;
  size: number;
  mimeType: string;
  alt?: string;
  createdAt: string;
  uploadedBy: string;
};

export type CMSJob = {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  description: string;
  status: ContentStatus;
  locale: Locale;
  createdAt: string;
  updatedAt: string;
};

export type InterviewStatus = "new" | "reviewing" | "interview" | "offer" | "rejected" | "hired";

export type CMSApplication = {
  id: string;
  jobId: string;
  jobTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  coverLetter?: string;
  status: InterviewStatus;
  createdAt: string;
  updatedAt: string;
};

export type FormType =
  | "contact"
  | "rfp"
  | "consultation"
  | "partner"
  | "investor";

export type CMSFormSubmission = {
  id: string;
  type: FormType;
  data: Record<string, string>;
  status: "new" | "read" | "archived";
  createdAt: string;
};

export type PasswordResetToken = {
  token: string;
  userId: string;
  expiresAt: string;
};

export type AuditAction =
  | "login"
  | "logout"
  | "create"
  | "edit"
  | "delete"
  | "publish"
  | "archive"
  | "role_change"
  | "export"
  | "settings_change";

export type AuditLog = {
  id: string;
  userId: string;
  userName: string;
  action: AuditAction;
  resource: string;
  resourceId?: string;
  details?: string;
  ip?: string;
  createdAt: string;
};

export type TranslationEntry = {
  id: string;
  key: string;
  locale: Locale;
  value: string;
  namespace: string;
  updatedAt: string;
};

export type WebsiteSettings = {
  companyName: string;
  legalName: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  social: {
    linkedin: string;
    twitter: string;
    instagram: string;
    youtube: string;
  };
  logos: {
    light: string;
    dark: string;
    favicon: string;
  };
  seoDefaults: SEOFields;
  analytics: {
    googleAnalyticsId?: string;
    googleTagManagerId?: string;
  };
  updatedAt: string;
};

export type CMSStore = {
  users: CMSUser[];
  pages: CMSPage[];
  services: CMSService[];
  projects: CMSProject[];
  news: CMSNews[];
  media: CMSMedia[];
  jobs: CMSJob[];
  applications: CMSApplication[];
  formSubmissions: CMSFormSubmission[];
  auditLogs: AuditLog[];
  translations: TranslationEntry[];
  passwordResetTokens: PasswordResetToken[];
  settings: WebsiteSettings;
};

export type Notification = {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  userId?: string;
};
