import {
  consultationServices,
  departments,
  faqCategories,
  faqItems,
  globalBusinessHours,
  investmentOpportunities,
  investorDocuments,
  meetingLocations,
  meetingTypes,
  offices,
  partnerBenefits,
  partners,
  rfpBudgetRanges,
  rfpIndustries,
  contactMethods,
} from "./data";
import { contactImages } from "./images";

export {
  consultationServices,
  contactImages,
  contactMethods,
  departments,
  faqCategories,
  faqItems,
  globalBusinessHours,
  investmentOpportunities,
  investorDocuments,
  meetingLocations,
  meetingTypes,
  offices,
  partnerBenefits,
  partners,
  rfpBudgetRanges,
  rfpIndustries,
};

export type {
  BusinessHour,
  ContactMethod,
  Department,
  FAQCategory,
  FAQItem,
  InvestmentOpportunity,
  InvestorDocument,
  ManagementContact,
  Office,
  OfficeCategory,
  Partner,
  PartnerBenefit,
} from "./types";

export function getOfficeBySlug(slug: string) {
  return offices.find((o) => o.slug === slug);
}

export function getAllOfficeSlugs() {
  return offices.map((o) => o.slug);
}

export function getOfficesByCategory(category: "hq" | "regional" | "international") {
  return offices.filter((o) => o.category === category);
}

export function getPartnersByCategory(category: "strategic" | "technology" | "government" | "academic") {
  return partners.filter((p) => p.category === category);
}

export function getFAQByCategory(category: string) {
  return faqItems.filter((f) => f.category === category);
}

export function searchFAQ(query: string) {
  const q = query.toLowerCase().trim();
  if (!q) return faqItems;
  return faqItems.filter(
    (f) =>
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q),
  );
}
