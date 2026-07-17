export const siteConfig = {
  name: "FDN",
  legalName: "Future Dimensions National LLC",
  arabicLegalName: "أبعاد المستقبل الوطنية ش.م.م",
  title: "FDN — Future Dimensions National LLC",
  description:
    "A proudly Omani company delivering integrated industrial, infrastructure, energy, and operational support solutions across the Sultanate of Oman.",
  tagline: "Integrated Industrial & Energy Solutions",
  slogan: "Where the Future Begins",
  footerTagline:
    "Building Sustainable Industrial & Energy Solutions for the Future",
  email: "future.dimensions@outlook.com",
  phone: "+968 90984077",
  address: "Bousher, Muscat, Sultanate of Oman",
  social: {
    linkedin: "https://linkedin.com/company/fdn",
    twitter: "https://twitter.com/fdn",
    instagram: "https://instagram.com/fdn",
    youtube: "https://youtube.com/@fdn",
  },
} as const;

export const aboutNavLinks = [
  { href: "/about", key: "overview" },
  { href: "/company", key: "company" },
  { href: "/vision", key: "vision" },
  { href: "/mission", key: "mission" },
  { href: "/values", key: "values" },
] as const;

export const servicesNavLinks = [
  { href: "/services", key: "allServices" },
  { href: "/services/technology-innovation", key: "technologyInnovation" },
  { href: "/services/operational-readiness", key: "operationalReadiness" },
  { href: "/services/training-workforce-development", key: "trainingWorkforce" },
  { href: "/services/sustainability-innovation", key: "sustainabilityInnovation" },
  { href: "/services/building-management", key: "buildingManagement" },
  { href: "/services/manpower-supply", key: "manpowerSupply" },
  { href: "/services/oil-gas-field-support", key: "oilGasFieldSupport" },
  { href: "/services/infrastructure-operational-support", key: "infrastructureSupport" },
] as const;

export const navLinks = [
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/news", key: "news" },
  { href: "/careers", key: "careers" },
  { href: "/contact", key: "contact" },
] as const;

export const homeNavLinks = [
  { href: "/#about", key: "about" },
  { href: "/#industries", key: "industries" },
  { href: "/#divisions", key: "divisions" },
  { href: "/careers", key: "careers" },
  { href: "/#contact", key: "contact" },
] as const;

export const footerQuickLinks = [
  { href: "/#about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/#industries", key: "industries" },
  { href: "/careers", key: "careers" },
  { href: "/company", key: "company" },
  { href: "/contact", key: "contact" },
] as const;

export const projectsNavLinks = [
  { href: "/projects", key: "allProjects" },
  { href: "/projects/green-suburbs", key: "greenSuburbs" },
  { href: "/projects/industrial-complex-muscat", key: "industrialComplex" },
  { href: "/projects/well-control-training-academy", key: "wellControlAcademy" },
  { href: "/projects/facility-management-portfolio", key: "facilityManagementPortfolio" },
] as const;
