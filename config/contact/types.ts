export type OfficeCategory = "hq" | "regional" | "international";

export type BusinessHour = {
  day: string;
  hours: string;
};

export type ManagementContact = {
  name: string;
  title: string;
  email: string;
  phone: string;
};

export type Office = {
  slug: string;
  name: string;
  category: OfficeCategory;
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  whatsapp?: string;
  coordinates: { lat: number; lng: number };
  businessHours: BusinessHour[];
  managementContact: ManagementContact;
  gallery: { src: string; alt: string }[];
  nearbyLandmarks: string[];
  directions: string;
  heroImage: string;
  ogImage: string;
};

export type Department = {
  id: string;
  name: string;
  description: string;
  email: string;
  phone: string;
  head: string;
};

export type ContactMethod = {
  id: string;
  label: string;
  value: string;
  href: string;
  description: string;
  icon: "phone" | "email" | "whatsapp" | "emergency";
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

export type FAQCategory = {
  id: string;
  label: string;
};

export type Partner = {
  id: string;
  name: string;
  logo: string;
  category: "strategic" | "technology" | "government" | "academic";
  description: string;
  website?: string;
};

export type PartnerBenefit = {
  title: string;
  description: string;
};

export type InvestorDocument = {
  id: string;
  title: string;
  type: string;
  year: string;
  size: string;
};

export type InvestmentOpportunity = {
  id: string;
  title: string;
  description: string;
  sector: string;
};
