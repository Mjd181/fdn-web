import { contactImages } from "./images";
import { siteConfig } from "@/config/site";
import type { ContactMethod, Department, FAQCategory, FAQItem, InvestmentOpportunity, InvestorDocument, Office, Partner, PartnerBenefit } from "./types";

export const contactMethods: ContactMethod[] = [
  { id: "phone", label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}`, description: "Call us to discuss your requirement.", icon: "phone" },
  { id: "email", label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, description: "Send us your enquiry and project context.", icon: "email" },
  { id: "whatsapp", label: "WhatsApp", value: siteConfig.phone, href: "https://wa.me/96890984077", description: "Message us with a short introduction to your requirement.", icon: "whatsapp" },
];

export const globalBusinessHours = [];
export const departments: Department[] = [];

export const offices: Office[] = [{
  slug: "muscat", name: "Muscat", category: "hq", city: "Muscat", country: "Sultanate of Oman",
  address: siteConfig.address, phone: siteConfig.phone, email: siteConfig.email, whatsapp: "+96890984077",
  coordinates: { lat: 23.588, lng: 58.3829 }, businessHours: [],
  managementContact: { name: "FDN", title: "General Enquiries", email: siteConfig.email, phone: siteConfig.phone },
  gallery: [], nearbyLandmarks: [], directions: "Contact FDN before visiting.", heroImage: contactImages.hero, ogImage: contactImages.og,
}];

export const faqCategories: FAQCategory[] = [];
export const faqItems: FAQItem[] = [];
export const partners: Partner[] = [];
export const partnerBenefits: PartnerBenefit[] = [];
export const investmentOpportunities: InvestmentOpportunity[] = [];
export const investorDocuments: InvestorDocument[] = [];

export const rfpIndustries = ["Industrial services", "Infrastructure", "Energy", "Facility management", "Workforce support", "Other"];
export const rfpBudgetRanges = ["To be discussed"];
export const consultationServices = ["Service enquiry", "Project discussion", "Partnership discussion", "Other"];
export const meetingTypes = ["Discovery call", "Site visit", "Other"];
export const meetingLocations = ["FDN office — Muscat", "Client site", "Online meeting"];
