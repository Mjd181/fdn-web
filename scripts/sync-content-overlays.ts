/**
 * Syncs content.* overlays in messages/en.json and messages/ar.json from config data.
 * Run: npx tsx scripts/sync-content-overlays.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { allProjects } from "../config/projects/data";
import { allJobs } from "../config/careers/data";
import { allArticles } from "../config/media/data";
import { allServices } from "../config/services/data";
import {
  awards,
  certifications,
  chairmanMessage,
  companyHistory,
  companyOverview,
  corporateStats,
  corporateValues,
  ceoQuote,
  leadershipTeam,
  leadershipDepartments,
  missionStatement,
  visionStatement,
  aboutExploreLinks,
} from "../config/about";
import {
  careersFaq,
  careersStats,
  cultureValues,
  employeeBenefits,
  employmentTypes,
  experienceLevels,
  jobDepartments,
  lifeAtFdn,
  recruitmentProcess,
  testimonials,
} from "../config/careers/types";
import { arAbout, arArticles, arCareersUi, arJobs, arProjects, arServices } from "./ar-content-seed";

const root = join(import.meta.dirname ?? __dirname, "..");

function loadJson(path: string) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function saveJson(path: string, data: unknown) {
  writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function buildProjectOverlayEn() {
  const projects: Record<string, unknown> = {};
  for (const p of allProjects) {
    projects[p.slug] = {
      title: p.title,
      tagline: p.tagline,
      description: p.description,
      categoryLabel: p.categoryLabel,
      challenge: p.challenge,
      solution: p.solution,
      servicesDelivered: [...p.servicesDelivered],
      technologies: [...p.technologies],
      timeline: p.timeline.map((t) => ({
        phase: t.phase,
        title: t.title,
        description: t.description,
      })),
      achievements: p.achievements.map((a) => ({
        value: a.value,
        label: a.label,
      })),
    };
  }
  return projects;
}

function buildJobOverlayEn() {
  const jobs: Record<string, unknown> = {};
  for (const j of allJobs) {
    jobs[j.slug] = {
      title: j.title,
      summary: j.summary,
      description: j.description,
      departmentLabel: j.departmentLabel,
      employmentTypeLabel: j.employmentTypeLabel,
      experienceLevelLabel: j.experienceLevelLabel,
      responsibilities: [...j.responsibilities],
      requirements: [...j.requirements],
      qualifications: [...j.qualifications],
      benefits: [...j.benefits],
    };
  }
  return jobs;
}

function buildArticleOverlayEn() {
  const articles: Record<string, unknown> = {};
  for (const a of allArticles) {
    articles[a.slug] = {
      title: a.title,
      excerpt: a.excerpt,
      categoryLabel: a.categoryLabel,
      tableOfContents: a.tableOfContents.map((t) => ({ title: t.title })),
      sections: a.sections.map((s) => {
        if (s.type === "quote") {
          return { type: s.type, content: s.content, attribution: s.attribution };
        }
        if (s.type === "image") {
          return { type: s.type, alt: s.alt, caption: s.caption };
        }
        return { type: s.type, content: s.content, id: "id" in s ? s.id : undefined };
      }),
    };
  }
  return articles;
}

function buildServiceOverlayEn() {
  const services: Record<string, unknown> = {};
  for (const s of allServices) {
    services[s.slug] = {
      title: s.title,
      shortTitle: s.shortTitle,
      eyebrow: s.eyebrow,
      tagline: s.tagline,
      description: s.description,
      overview: {
        headline: s.overview.headline,
        paragraphs: [...s.overview.paragraphs],
      },
      capabilities: s.capabilities.map((c) => ({
        title: c.title,
        description: c.description,
      })),
      benefits: s.benefits.map((b) => ({
        title: b.title,
        description: b.description,
      })),
      industries: s.industries.map((i) => ({
        name: i.name,
        description: i.description,
      })),
      solutions: s.solutions.map((item) => ({
        title: item.title,
        description: item.description,
      })),
      process: s.process.map((step) => ({
        step: step.step,
        title: step.title,
        description: step.description,
      })),
      faq: s.faq.map((f) => ({
        question: f.question,
        answer: f.answer,
      })),
      metrics: s.metrics.map((m) => ({ label: m.label })),
    };
  }
  return services;
}

function buildAboutOverlayEn() {
  return {
    story: {
      eyebrow: "Our Story",
      title: "A trusted partner for building and facility management in Oman",
      description:
        "Future Dimensions National LLC delivers end-to-end property management solutions across Muscat and Oman — combining preventive maintenance, security, cleaning, manpower outsourcing, and digital service platforms for building owners who demand performance, reliability, and transparency.",
      paragraphs: [
        "From commercial towers and residential complexes to industrial facilities, we serve as the single trusted partner for property owners seeking operational excellence and round-the-clock support.",
        "Our integrated approach brings disciplined maintenance coordination, professional on-site teams, and online complaint management together — so every property runs safely, efficiently, and transparently.",
      ],
    },
    stats: {
      eyebrow: "By The Numbers",
      title: "Scale that speaks for itself",
      labels: Object.fromEntries(corporateStats.map((s) => [s.label, s.label])),
    },
    timeline: {
      eyebrow: "Our Journey",
      title: "Two decades of milestones",
      items: companyHistory.map((h) => ({
        year: h.year,
        title: h.title,
        description: h.description,
      })),
    },
    vision: {
      headline: visionStatement.headline,
      subheadline: visionStatement.subheadline,
      description: visionStatement.description,
      pillars: visionStatement.pillars.map((p) => ({
        title: p.title,
        description: p.description,
      })),
    },
    mission: {
      headline: missionStatement.headline,
      subheadline: missionStatement.subheadline,
      description: missionStatement.description,
      closing: missionStatement.closing,
      objectives: missionStatement.objectives.map((o) => ({
        title: o.title,
        description: o.description,
      })),
    },
    values: {
      eyebrow: "Our Values",
      title: "The principles that guide every decision",
      items: corporateValues.map((v) => ({
        id: v.id,
        title: v.title,
        description: v.description,
      })),
    },
    chairman: {
      name: chairmanMessage.name,
      title: chairmanMessage.title,
      greeting: chairmanMessage.greeting,
      paragraphs: [...chairmanMessage.paragraphs],
      closing: chairmanMessage.closing,
      signature: chairmanMessage.signature,
      signatureTitle: chairmanMessage.signatureTitle,
    },
    ceo: {
      quote: ceoQuote.quote,
      name: ceoQuote.name,
      title: ceoQuote.title,
    },
    leadership: {
      eyebrow: "Leadership",
      title: "Executive Team",
      description: "Leaders driving innovation and growth",
      team: leadershipTeam.map((m) => ({
        name: m.name,
        title: m.title,
        department: m.department,
        bio: m.bio,
      })),
      departments: leadershipDepartments.map((d) => ({
        name: d.name,
        count: d.count,
      })),
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Standards & Compliance",
      items: certifications.map((c) => ({
        id: c.id,
        title: c.title,
        category: c.category,
        description: c.description,
      })),
    },
    awards: {
      eyebrow: "Awards & Recognition",
      title: "Industry recognition",
      items: awards.map((a) => ({
        year: a.year,
        title: a.title,
        organization: a.organization,
      })),
    },
    companyOverview: {
      headline: companyOverview.headline,
      description: companyOverview.description,
      highlights: companyOverview.highlights.map((h) => ({
        label: h.label,
        value: h.value,
      })),
    },
    explore: {
      eyebrow: "Explore",
      title: "Discover FDN",
      links: aboutExploreLinks.map((l) => ({
        href: l.href,
        label: l.label,
        description: l.description,
      })),
    },
    history: {
      eyebrow: "Future Roadmap",
      title: "Built for the long term",
      description:
        "Our strategic direction and growth trajectory from 2025 to 2030 and beyond.",
    },
  };
}

function buildCareersUiOverlayEn() {
  const benefitItems = Object.fromEntries(
    employeeBenefits.map((b) => [b.icon, { title: b.title, description: b.description }]),
  );
  const cultureValueItems = Object.fromEntries(
    cultureValues.map((v, i) => [
      String(i + 1).padStart(2, "0"),
      { title: v.title, description: v.description },
    ]),
  );
  const recruitmentSteps = Object.fromEntries(
    recruitmentProcess.map((s) => [s.step, { title: s.title, description: s.description }]),
  );
  const testimonialItems = Object.fromEntries(
    testimonials.map((t, i) => [
      String(i + 1).padStart(2, "0"),
      { name: t.name, role: t.role, department: t.department, quote: t.quote },
    ]),
  );
  const faqItems = Object.fromEntries(
    careersFaq.map((f, i) => [
      String(i + 1).padStart(2, "0"),
      { question: f.question, answer: f.answer },
    ]),
  );
  return {
    benefits: { items: benefitItems },
    culture: {
      values: cultureValueItems,
      lifeAtFdn: {
        headline: lifeAtFdn.headline,
        description: lifeAtFdn.description,
        highlights: [...lifeAtFdn.highlights],
      },
    },
    recruitment: { steps: recruitmentSteps },
    testimonials: { items: testimonialItems },
    faq: { items: faqItems },
    stats: {
      labels: Object.fromEntries(careersStats.map((s) => [s.label, s.label])),
    },
    filters: {
      departments: Object.fromEntries(jobDepartments.map((d) => [d.id, d.label])),
      employmentTypes: Object.fromEntries(employmentTypes.map((t) => [t.id, t.label])),
      experienceLevels: Object.fromEntries(experienceLevels.map((l) => [l.id, l.label])),
    },
  };
}

function deepMerge<T extends Record<string, unknown>>(base: T, patch: Partial<T>): T {
  const result = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      result[key as keyof T] = deepMerge(
        (base[key as keyof T] as Record<string, unknown>) ?? {},
        value as Record<string, unknown>,
      ) as T[keyof T];
    } else if (value !== undefined) {
      result[key as keyof T] = value as T[keyof T];
    }
  }
  return result;
}

const enPath = join(root, "messages/en.json");
const arPath = join(root, "messages/ar.json");

const en = loadJson(enPath);
const ar = loadJson(arPath);

en.content = en.content ?? {};
ar.content = ar.content ?? {};

en.content.projects = { ...en.content.projects, ...buildProjectOverlayEn() };
en.content.jobs = buildJobOverlayEn();
en.content.articles = { ...en.content.articles, ...buildArticleOverlayEn() };
en.content.services = { ...en.content.services, ...buildServiceOverlayEn() };
en.content.about = { ...en.content.about, ...buildAboutOverlayEn() };

ar.content.projects = { ...ar.content.projects, ...arProjects };
ar.content.jobs = arJobs;
ar.content.articles = { ...ar.content.articles, ...arArticles };
ar.content.services = { ...ar.content.services, ...arServices };
ar.content.about = { ...ar.content.about, ...arAbout };

en.careersUi = deepMerge(en.careersUi ?? {}, buildCareersUiOverlayEn());
ar.careersUi = deepMerge(ar.careersUi ?? {}, arCareersUi);

saveJson(enPath, en);
saveJson(arPath, ar);

console.log(
  `✅ Synced content overlays: ${allProjects.length} projects, ${allJobs.length} jobs, ${allArticles.length} articles, ${allServices.length} services`,
);
