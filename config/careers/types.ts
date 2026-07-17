import { aboutAssets, industryImages, serviceImages } from "@/config/assets";

export const jobDepartments = [
  { id: "technology", label: "Technology" },
  { id: "ai-digital", label: "AI & Digital" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "construction", label: "Construction" },
  { id: "oil-gas", label: "Oil & Gas" },
  { id: "sustainability", label: "Sustainability" },
  { id: "operations", label: "Operations" },
  { id: "finance", label: "Finance" },
  { id: "hr", label: "Human Resources" },
  { id: "sales", label: "Sales & Business Development" },
] as const;

export type JobDepartmentId = (typeof jobDepartments)[number]["id"];

export const employmentTypes = [
  { id: "full-time", label: "Full-time" },
  { id: "contract", label: "Contract" },
  { id: "internship", label: "Internship" },
] as const;

export type EmploymentTypeId = (typeof employmentTypes)[number]["id"];

export const experienceLevels = [
  { id: "entry", label: "Entry Level" },
  { id: "mid", label: "Mid Level" },
  { id: "senior", label: "Senior Level" },
  { id: "executive", label: "Executive" },
] as const;

export type ExperienceLevelId = (typeof experienceLevels)[number]["id"];

export const jobCountries = [
  "Oman",
  "KSA",
  "Qatar",
  "Oman",
  "Egypt",
  "Remote",
] as const;

export type JobCountry = (typeof jobCountries)[number];

export type JobPosting = {
  slug: string;
  title: string;
  department: JobDepartmentId;
  departmentLabel: string;
  location: string;
  country: JobCountry;
  employmentType: EmploymentTypeId;
  employmentTypeLabel: string;
  experienceLevel: ExperienceLevelId;
  experienceLevelLabel: string;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  qualifications: string[];
  benefits: string[];
  postedDate: string;
  salaryRange?: string;
  relatedSlugs: string[];
  keywords: string[];
};

export const careersHubImage = aboutAssets.careers;

export const careersStats = [
  { value: 2025, suffix: "", label: "Established" },
  { value: 8, suffix: "+", label: "Service Lines" },
  { value: 10, suffix: "+", label: "Industry Sectors" },
  { value: 100, suffix: "%", label: "Omani Owned" },
] as const;

export const cultureValues = [
  {
    title: "Innovation First",
    description: "We invest in emerging technologies and empower teams to experiment, iterate, and lead.",
    image: industryImages.technology,
  },
  {
    title: "Global Collaboration",
    description: "Diverse teams across Muscat and Oman working as one unified enterprise.",
    image: serviceImages.manpowerHero,
  },
  {
    title: "Growth & Development",
    description: "Continuous learning through FDN Academy, certifications, and leadership programs.",
    image: industryImages.training,
  },
  {
    title: "Purpose-Driven Impact",
    description: "Projects that transform nations, industries, and communities worldwide.",
    image: industryImages.energy,
  },
] as const;

export const lifeAtFdn = {
  headline: "Life at FDN",
  description:
    "Join an Omani enterprise where ambition meets opportunity. From our Muscat headquarters to project sites across the Sultanate — FDN offers a career path as dynamic as the industries we serve.",
  highlights: [
    "Hybrid and flexible work arrangements",
    "Global mobility and international assignments",
    "Mentorship from industry leaders",
    "Innovation labs and R&D participation",
    "Employee resource groups and community initiatives",
    "Annual global leadership summit",
  ],
  image: aboutAssets.hero,
} as const;

export const employeeBenefits = [
  { title: "Competitive Compensation", description: "Market-leading salaries with performance bonuses and equity options for senior roles.", icon: "compensation" },
  { title: "Health & Wellness", description: "Comprehensive medical, dental, and vision coverage for you and your family.", icon: "health" },
  { title: "Learning & Development", description: "Annual training budget, certification programs, and FDN Academy access.", icon: "learning" },
  { title: "Work-Life Balance", description: "Flexible hours, remote work options, and generous paid time off.", icon: "balance" },
  { title: "Global Mobility", description: "Career opportunities across Muscat, Oman, and the wider GCC region.", icon: "mobility" },
  { title: "Retirement Planning", description: "Employer-matched pension and end-of-service benefits.", icon: "retirement" },
  { title: "Family Support", description: "Parental leave, childcare assistance, and family relocation support.", icon: "family" },
  { title: "Recognition Programs", description: "Employee awards, innovation bonuses, and long-service recognition.", icon: "recognition" },
] as const;

export const recruitmentProcess = [
  { step: "01", title: "Application Submitted", description: "Your application is received and acknowledged within 48 hours." },
  { step: "02", title: "HR Review", description: "Our talent team reviews your profile against role requirements." },
  { step: "03", title: "Technical Interview", description: "Skills assessment and technical discussion with the hiring team." },
  { step: "04", title: "Management Interview", description: "Culture fit and leadership conversation with department heads." },
  { step: "05", title: "Offer", description: "Competitive offer package tailored to your experience and market." },
  { step: "06", title: "Hiring", description: "Welcome aboard — onboarding begins before your first day." },
] as const;

export const testimonials = [
  {
    name: "Amira Hassan",
    role: "Senior Cloud Architect",
    department: "Technology",
    quote: "FDN gave me the platform to lead cloud transformations across three continents. The learning culture here is unmatched.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "James Okafor",
    role: "Project Director",
    department: "Construction",
    quote: "From Muscat to field sites across Oman, every project pushes boundaries. FDN trusts its people with real responsibility and real impact.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Fatima Al-Rashid",
    role: "Cybersecurity Lead",
    department: "Cybersecurity",
    quote: "Protecting critical infrastructure for nations is meaningful work. FDN invests in cutting-edge tools and continuous training.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    name: "David Chen",
    role: "AI Research Scientist",
    department: "AI & Digital",
    quote: "The AI division operates at the frontier of enterprise innovation. I've published research and deployed production models — all at FDN.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
] as const;

export const careersFaq = [
  { question: "How long does the recruitment process take?", answer: "Typically 3–4 weeks from application to offer, depending on the role and location. We keep candidates informed at every stage." },
  { question: "Do you offer visa sponsorship?", answer: "Yes. FDN sponsors work visas and relocation for qualified international candidates across our operating countries." },
  { question: "Can I apply for multiple positions?", answer: "Absolutely. Submit separate applications for each role that matches your skills and interests." },
  { question: "What is the interview process like?", answer: "Our process includes HR screening, a technical or competency interview, and a management interview. Senior roles may include an additional leadership panel." },
  { question: "Do you hire remote employees?", answer: "Yes. Several roles offer remote or hybrid arrangements, particularly in technology and corporate functions." },
  { question: "What graduate programs are available?", answer: "FDN runs annual graduate and internship programs across all divisions. Check our internships category or contact careers@fdn.org." },
] as const;

export const cultureGallery = [
  aboutAssets.hero,
  industryImages.training,
  serviceImages.manpowerHero,
  industryImages.energy,
  industryImages.facility,
  industryImages.oilGas,
] as const;
