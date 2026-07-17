import { aboutAssets, corporateImages } from "./assets";
import {
  companyOverview as corporateCompanyOverview,
  corporateValues as officialValues,
  futureRoadmap,
  missionStatement as officialMission,
  omanCommitmentDetail,
  omanCommitmentIntro,
  visionStatement as officialVision,
} from "./corporate";

export const aboutImages = {
  hero: aboutAssets.company,
  story: aboutAssets.hero,
  chairman: aboutAssets.company,
  ceo: aboutAssets.hero,
  company: aboutAssets.company,
  vision: corporateImages.energy,
  mission: aboutAssets.mission,
  history: corporateImages.oman,
  certifications: aboutAssets.certifications,
  og: corporateImages.og,
} as const;

export const corporateStats = [
  { value: 2025, suffix: "", label: "Year Established" },
  { value: 10, suffix: "+", label: "Sectors Served" },
  { value: 100, suffix: "%", label: "Omani Owned" },
] as const;

export const companyHistory = futureRoadmap;

export const corporateValues = officialValues;

export const visionStatement = {
  headline: officialVision.headline,
  subheadline: "Our Vision",
  description: officialVision.description,
  pillars: corporateCompanyOverview.pillars,
} as const;

export const missionStatement = {
  headline: officialMission.headline,
  subheadline: "Our Mission",
  description: officialMission.description,
  closing: officialMission.closing,
  objectives: corporateCompanyOverview.pillars.map((pillar) => ({
    title: pillar.title,
    description: pillar.description,
    icon: "building",
  })),
} as const;

export const chairmanMessage = {
  name: "Future Dimensions National LLC",
  title: "Management",
  greeting: "Dear Partners and Stakeholders,",
  paragraphs: [
    omanCommitmentIntro,
    omanCommitmentDetail,
    "Future Dimensions National LLC is built for the long term — for clients who want a partner that grows with them, adapts with the market, and remains committed to excellence regardless of the challenge.",
  ],
  closing: "With sincere regards,",
  signature: "Future Dimensions National LLC",
  signatureTitle: "Management",
} as const;

export const ceoQuote = {
  quote:
    "We deliver efficient and value-driven industrial and operational solutions through professionalism, safety, innovation, and a strong commitment to quality and client satisfaction.",
  name: "Future Dimensions National LLC",
  title: "Management",
  image: aboutImages.ceo,
} as const;

export const leadershipTeam: Array<{
  name: string;
  title: string;
  department: string;
  bio: string;
  email: string;
  image: string;
}> = [];

export const leadershipDepartments: Array<{ name: string; count: number }> = [];

/** Third-party certifications will be published only after issue and verification. */
export const certifications: Array<{
  id: string;
  title: string;
  category: string;
  description: string;
  issuer: string;
  year: string;
}> = [];

export const awards: Array<{ year: string; title: string; organization: string }> = [];

export const companyOverview = {
  headline: corporateCompanyOverview.headline,
  description: corporateCompanyOverview.paragraphs[0],
  highlights: corporateCompanyOverview.pillars.map((pillar) => ({
    label: pillar.title,
    value: pillar.description,
  })),
} as const;

export const aboutExploreLinks = [
  { href: "/company", label: "Company Profile", description: "Corporate facts and registration details" },
  { href: "/vision", label: "Vision", description: "Our vision for Oman and the region" },
  { href: "/mission", label: "Mission", description: "Our purpose and operational commitment" },
  { href: "/values", label: "Values", description: "The principles that guide every decision" },
  { href: "/services", label: "Services", description: "Integrated industrial and energy capabilities" },
  { href: "/contact", label: "Contact", description: "Start a conversation with our team" },
] as const;
