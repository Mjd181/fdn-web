import { corporateImages, industryImages as sectorPhotos, serviceImages } from "./assets";
import { officialIndustries, whyChooseFdn } from "./corporate";

/** Kept empty while FDN builds a verified public record. */
export const homepageStats: Array<{ value: number; suffix: string; label: string }> = [];

const industryImages: Record<string, string> = {
  "technology-solutions": sectorPhotos.technology,
  "logistics-supply-chain": sectorPhotos.logistics,
  "training-academic-services": sectorPhotos.training,
  "green-suburb-sustainability": sectorPhotos.sustainability,
  "building-management-maintenance": sectorPhotos.facility,
  "manpower-workforce-solutions": sectorPhotos.manpower,
  "oil-gas-services": sectorPhotos.oilGas,
  "construction-infrastructure": sectorPhotos.construction,
};

export const heroComposition = [
  {
    id: "oil-gas",
    label: "Oil & Gas",
    image: corporateImages.oilGasField,
    className: "col-span-2 row-span-2",
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    image: corporateImages.infrastructure,
    className: "col-span-1 row-span-1",
  },
  {
    id: "technology",
    label: "Technology",
    image: corporateImages.technology,
    className: "col-span-1 row-span-1",
  },
  {
    id: "training",
    label: "Training",
    image: corporateImages.training,
    className: "col-span-1 row-span-1",
  },
  {
    id: "energy",
    label: "Energy",
    image: corporateImages.sustainability,
    className: "col-span-1 row-span-1",
  },
] as const;

export const industries = officialIndustries.map((industry) => ({
  id: industry.id,
  title: industry.title,
  description: "",
  image: industryImages[industry.id] ?? corporateImages.infrastructure,
  href: "/services",
}));

export const businessDivisions = [
  {
    id: "technology-innovation",
    title: "Technology Solutions",
    description:
      "Innovative IT solutions driving digital transformation.",
    image: serviceImages.technologyHero,
    href: "/services/technology-innovation",
  },
  {
    id: "operational-readiness",
    title: "Logistics & Supply Chain",
    description:
      "Efficient logistics and supply chain solutions for seamless operations and timely delivery.",
    image: sectorPhotos.logistics,
    href: "/services/operational-readiness",
  },
  {
    id: "training-workforce-development",
    title: "Training & Academic Services",
    description:
      "Empowering talent through quality training and education.",
    image: serviceImages.trainingHero,
    href: "/services/training-workforce-development",
  },
  {
    id: "sustainability-innovation",
    title: "Green Suburb & Sustainability Projects",
    description:
      "Building a sustainable future for communities and environment.",
    image: serviceImages.sustainabilityHero,
    href: "/services/sustainability-innovation",
  },
  {
    id: "building-management",
    title: "Building Management & Maintenance",
    description:
      "Reliable maintenance and facility management services.",
    image: serviceImages.buildingHero,
    href: "/services/building-management",
  },
  {
    id: "manpower-supply",
    title: "Manpower Supply & Workforce Solutions",
    description:
      "Providing skilled manpower and workforce solutions tailored to your needs.",
    image: serviceImages.manpowerHero,
    href: "/services/manpower-supply",
  },
  {
    id: "oil-gas-field-support",
    title: "Oil & Gas Services",
    description:
      "End-to-end support for the oil & gas industry.",
    image: serviceImages.oilGasHero,
    href: "/services/oil-gas-field-support",
  },
  {
    id: "infrastructure-operational-support",
    title: "Construction & Infrastructure",
    description:
      "Delivering quality construction and infrastructure solutions.",
    image: serviceImages.infrastructureHero,
    href: "/services/infrastructure-operational-support",
  },
] as const;

export const whyFdnItems = whyChooseFdn.map((item) => ({
  title: item.title,
  description: item.description,
  year: item.id,
  image: item.image,
}));

/** The History / roadmap surface has been retired for this new company. */
export const aboutTimeline: Array<{ year: string; title: string; description: string }> = [];

export const homepageImages = {
  about: corporateImages.about,
  statistics: corporateImages.infrastructure,
  careers: corporateImages.careers,
  contact: corporateImages.contact,
  roadmap: corporateImages.roadmap,
  oman: corporateImages.oman,
  og: corporateImages.og,
} as const;
