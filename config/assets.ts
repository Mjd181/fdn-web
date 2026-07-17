/**
 * Official FDN assets — sourced from Corporate Profile 2025 and company media.
 * All paths are relative to /public.
 *
 * Note: Many files under /assets/general are dark presentation slides (unusable as
 * photography). Prefer /assets/industries, /assets/services, and /assets/about.
 */

export const brandAssets = {
  logoMark: "/assets/logo-mark.png",
  logoFull: "/assets/logo-full.png",
  logoHorizontal: "/assets/logo-horizontal.webp",
  favicon: "/favicon.svg",
} as const;

export const heroAssets = {
  video: "/assets/video/oman-city.mp4",
  industrialVideo: "/assets/hero/hero.mp4",
  fallback: "/assets/hero/hero-fallback.webp",
  poster: "/assets/hero/hero-fallback.webp",
} as const;

export const sectorVideos = {
  buildingManagement: "/assets/video/building-management.mp4",
  infrastructure: "/assets/video/infrastructure.mp4",
} as const;

/** Curated photographic library — one distinct visual per sector / use case. */
export const industryImages = {
  oilGas: "/assets/industries/oil-gas.jpg",
  energy: "/assets/industries/energy.jpg",
  infrastructure: "/assets/industries/infrastructure-generated.jpg",
  industrial: "/assets/industries/industrial.jpg",
  construction: "/assets/industries/construction.jpg",
  government: "/assets/industries/government.jpg",
  facility: "/assets/industries/facility.jpg",
  logistics: "/assets/industries/logistics-generated.jpg",
  technology: "/assets/industries/technology-generated.jpg",
  investment: "/assets/industries/investment.jpg",
  training: "/assets/industries/training.jpg",
  manpower: "/assets/industries/manpower.jpg",
  operations: "/assets/industries/operations.jpg",
  hse: "/assets/industries/hse-generated.jpg",
  sustainability: "/assets/industries/sustainability-generated.jpg",
} as const;

export const aboutAssets = {
  hero: "/assets/about/about-hero.jpg",
  company: "/assets/about/company.jpg",
  mission: "/assets/about/mission.jpg",
  careers: "/assets/about/careers.jpg",
  contact: "/assets/about/contact.jpg",
  certifications: "/assets/about/certifications.jpg",
} as const;

export const corporateImages = {
  heroRefinery: industryImages.energy,
  heroNight: industryImages.operations,
  oilGasField: industryImages.oilGas,
  industriesDiagram: industryImages.industrial,
  infrastructure: industryImages.infrastructure,
  construction: industryImages.construction,
  technology: industryImages.technology,
  sustainability: industryImages.sustainability,
  training: industryImages.training,
  energy: industryImages.energy,
  government: industryImages.government,
  logistics: industryImages.logistics,
  facility: industryImages.facility,
  investment: industryImages.investment,
  about: aboutAssets.hero,
  oman: industryImages.infrastructure,
  roadmap: industryImages.energy,
  contact: aboutAssets.contact,
  careers: aboutAssets.careers,
  og: industryImages.energy,
  why01: industryImages.operations,
  why02: industryImages.oilGas,
  why03: industryImages.training,
  why04: industryImages.energy,
} as const;

/** Service/project imagery sourced from official FDN promotional materials. */
export const serviceImages = {
  manpowerHero: "/assets/services/manpower-supply-hero-wide.jpg",
  manpowerOverview: "/assets/services/manpower-supply-overview-wide.jpg",
  manpowerSecondary: "/assets/services/manpower-supply-secondary.jpg",
  manpowerPresentation: "/assets/services/manpower-supply-presentation.png",
  oilGasHero: "/assets/services/oil-gas-solutions-hero-wide.jpg",
  oilGasOverview: "/assets/services/oil-gas-solutions-overview-wide.jpg",
  trainingHero: "/assets/services/oil-gas-training-hero-wide.jpg",
  trainingOverview: "/assets/services/oil-gas-training-overview-wide.jpg",
  buildingHero: "/assets/services/building-management-hero-wide.jpg",
  buildingOverview: "/assets/services/building-management-overview-wide.jpg",
  buildingPresentation: "/assets/services/building-management-presentation.png",
  greenSuburbsHero: "/assets/services/green-suburbs-hero-wide.jpg",
  greenSuburbsOverview: "/assets/services/green-suburbs-overview-wide.jpg",
  infrastructureHero: industryImages.infrastructure,
  infrastructureOverview: industryImages.industrial,
  technologyHero: industryImages.technology,
  technologyOverview: industryImages.hse,
  sustainabilityHero: industryImages.sustainability,
  sustainabilityOverview: industryImages.investment,
  hseHero: industryImages.hse,
  hseOverview: industryImages.operations,
  readinessHero: industryImages.energy,
  readinessOverview: industryImages.government,
  flyers: {
    manpowerEn: "/assets/services/manpower-supply-flyer-en.jpg",
    manpowerAr: "/assets/services/manpower-supply-flyer-ar.jpg",
    oilGas: "/assets/services/oil-gas-solutions-flyer.jpg",
    training: "/assets/services/oil-gas-training-flyer.jpg",
    building: "/assets/services/building-management-flyer.jpg",
    greenSuburbs: "/assets/services/green-suburbs-flyer.jpg",
  },
} as const;
