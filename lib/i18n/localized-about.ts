import type { Locale } from "@/i18n/routing";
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
} from "@/config/about";
import { getMessages } from "./messages";

type AboutOverlay = {
  story?: { eyebrow?: string; title?: string; description?: string; paragraphs?: string[] };
  stats?: { eyebrow?: string; title?: string; labels?: Record<string, string> };
  timeline?: { eyebrow?: string; title?: string; items?: Array<{ year?: string; title?: string; description?: string }> };
  vision?: typeof visionStatement;
  mission?: typeof missionStatement;
  values?: { eyebrow?: string; title?: string; items?: Array<{ id?: string; title?: string; description?: string }> };
  chairman?: typeof chairmanMessage;
  ceo?: typeof ceoQuote;
  leadership?: { eyebrow?: string; title?: string; description?: string; team?: typeof leadershipTeam; departments?: typeof leadershipDepartments };
  certifications?: { eyebrow?: string; title?: string; items?: typeof certifications };
  awards?: { eyebrow?: string; title?: string; items?: typeof awards };
  companyOverview?: typeof companyOverview;
  explore?: { eyebrow?: string; title?: string; links?: typeof aboutExploreLinks };
  history?: { eyebrow?: string; title?: string; description?: string };
};

function mergeItems<T extends Record<string, unknown>>(
  base: readonly T[],
  overlay?: ReadonlyArray<Record<string, unknown>>,
): T[] {
  if (!overlay?.length) return [...base];
  return base.map((item, i) => ({ ...item, ...(overlay[i] ?? {}) }) as T);
}

export function getLocalizedAbout(locale: Locale) {
  const overlay = (getMessages(locale).content?.about ?? {}) as unknown as AboutOverlay;

  return {
    story: {
      eyebrow: overlay.story?.eyebrow ?? "About the Company",
      title: overlay.story?.title ?? "A proudly Omani industrial and energy solutions company",
      description:
        overlay.story?.description ??
        "Future Dimensions National LLC is a proudly Omani company, established in 2025 with a strategic mandate to deliver integrated industrial, infrastructure, energy, and operational support solutions across multiple high-value sectors.",
      paragraphs: overlay.story?.paragraphs ?? [
        "Headquartered in Muscat, the Sultanate of Oman, the company was founded on a commitment to professional excellence, long-term client partnerships, and sustainable growth within Oman's rapidly evolving industrial and energy landscape.",
        "From its inception, Future Dimensions National LLC has positioned itself as a forward-thinking enterprise capable of addressing complex operational requirements across the oil and gas sector, infrastructure development, facility management, and beyond.",
      ],
    },
    stats: {
      eyebrow: overlay.stats?.eyebrow ?? "By The Numbers",
      title: overlay.stats?.title ?? "Committed to Oman's industrial future",
      items: corporateStats.map((stat) => ({
        ...stat,
        label: overlay.stats?.labels?.[stat.label] ?? stat.label,
      })),
    },
    timeline: {
      eyebrow: overlay.timeline?.eyebrow ?? "Future Roadmap",
      title: overlay.timeline?.title ?? "Built for the long term",
      items: mergeItems(companyHistory, overlay.timeline?.items),
    },
    vision: {
      headline: overlay.vision?.headline ?? visionStatement.headline,
      subheadline: overlay.vision?.subheadline ?? visionStatement.subheadline,
      description: overlay.vision?.description ?? visionStatement.description,
      pillars: mergeItems(visionStatement.pillars, overlay.vision?.pillars),
    },
    mission: {
      headline: overlay.mission?.headline ?? missionStatement.headline,
      subheadline: overlay.mission?.subheadline ?? missionStatement.subheadline,
      description: overlay.mission?.description ?? missionStatement.description,
      closing: overlay.mission?.closing ?? missionStatement.closing,
      objectives: mergeItems(missionStatement.objectives, overlay.mission?.objectives),
    },
    values: {
      eyebrow: overlay.values?.eyebrow ?? "Our Values",
      title: overlay.values?.title ?? "The principles that guide every decision",
      items: mergeItems(corporateValues, overlay.values?.items),
    },
    chairman: {
      name: overlay.chairman?.name ?? chairmanMessage.name,
      title: overlay.chairman?.title ?? chairmanMessage.title,
      greeting: overlay.chairman?.greeting ?? chairmanMessage.greeting,
      paragraphs: overlay.chairman?.paragraphs ?? [...chairmanMessage.paragraphs],
      closing: overlay.chairman?.closing ?? chairmanMessage.closing,
      signature: overlay.chairman?.signature ?? chairmanMessage.signature,
      signatureTitle: overlay.chairman?.signatureTitle ?? chairmanMessage.signatureTitle,
    },
    ceo: {
      quote: overlay.ceo?.quote ?? ceoQuote.quote,
      name: overlay.ceo?.name ?? ceoQuote.name,
      title: overlay.ceo?.title ?? ceoQuote.title,
    },
    leadership: {
      eyebrow: overlay.leadership?.eyebrow ?? "Our Organisation",
      title: overlay.leadership?.title ?? "Professional teams across every service line",
      description:
        overlay.leadership?.description ??
        "Future Dimensions National LLC operates with disciplined, safety-first teams across oil and gas, training, infrastructure, technology, and facility management.",
      team: mergeItems(leadershipTeam, overlay.leadership?.team),
      departments: mergeItems(leadershipDepartments, overlay.leadership?.departments),
    },
    certifications: {
      eyebrow: overlay.certifications?.eyebrow ?? "Certifications",
      title: overlay.certifications?.title ?? "Standards & Compliance",
      items: mergeItems(certifications, overlay.certifications?.items),
    },
    awards: {
      eyebrow: overlay.awards?.eyebrow ?? "Recognition",
      title: overlay.awards?.title ?? "Industry recognition",
      items: mergeItems(awards, overlay.awards?.items),
    },
    companyOverview: {
      headline: overlay.companyOverview?.headline ?? companyOverview.headline,
      description: overlay.companyOverview?.description ?? companyOverview.description,
      highlights: mergeItems(companyOverview.highlights, overlay.companyOverview?.highlights),
    },
    explore: {
      eyebrow: overlay.explore?.eyebrow ?? "Explore",
      title: overlay.explore?.title ?? "Discover FDN",
      links: mergeItems(aboutExploreLinks, overlay.explore?.links),
    },
    history: {
      eyebrow: overlay.history?.eyebrow ?? "Future Roadmap",
      title: overlay.history?.title ?? "Built for the long term",
      description:
        overlay.history?.description ??
        "Our strategic direction and growth trajectory from 2025 to 2030 and beyond.",
    },
  };
}
