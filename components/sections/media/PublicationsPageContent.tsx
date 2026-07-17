"use client";

import { useMemo, useState } from "react";
import PageHero from "@/components/sections/about/PageHero";
import { allPublications, publicationsHubImage } from "@/config/media";
import type { PublicationType } from "@/config/media";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { formatDate } from "./ArticleCard";
import MediaSubnav from "./MediaSubnav";

export default function PublicationsPageContent() {
  const t = useTranslations("mediaUi.publications");
  const locale = useLocale();
  const [filter, setFilter] = useState<PublicationType | "all">("all");

  const publicationTypes: { id: PublicationType | "all"; label: string }[] = [
    { id: "all", label: t("types.all") },
    { id: "annual-report", label: t("types.annualReport") },
    { id: "report", label: t("types.report") },
    { id: "whitepaper", label: t("types.whitepaper") },
    { id: "brochure", label: t("types.brochure") },
    { id: "company-profile", label: t("types.companyProfile") },
  ];

  const filtered = useMemo(() => {
    if (filter === "all") return allPublications;
    return allPublications.filter((p) => p.type === filter);
  }, [filter]);

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={publicationsHubImage}
        imageAlt={t("imageAlt")}
      />
      <MediaSubnav />

      <Section aria-labelledby="publications-heading">
        <ScrollReveal className="mb-8">
          <Eyebrow>{t("libraryEyebrow")}</Eyebrow>
          <SectionHeading id="publications-heading">{t("libraryTitle")}</SectionHeading>
        </ScrollReveal>

        <ScrollReveal className="mb-10 flex flex-wrap gap-2">
          {publicationTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setFilter(type.id)}
              aria-pressed={filter === type.id}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${filter === type.id ? "bg-accent text-accent-foreground" : "border border-border text-muted hover:text-foreground"}`}
            >
              {type.label}
            </button>
          ))}
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pub, i) => (
            <ScrollReveal key={pub.slug} delay={i * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={pub.coverImage}
                    alt={pub.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">{pub.typeLabel}</span>
                  <CardTitle className="mt-2">{pub.title}</CardTitle>
                  <BodyText className="mt-2 line-clamp-2 flex-1">{pub.description}</BodyText>
                  <div className="mt-3 text-xs text-muted">
                    {formatDate(pub.publishedDate, locale)}
                    {pub.pages && ` · ${t("pages", { count: pub.pages })}`}
                    {` · ${pub.fileSize}`}
                  </div>
                  <a
                    href={pub.pdfUrl}
                    download
                    className="mt-4 inline-flex h-10 items-center justify-center rounded-full border border-border text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                  >
                    {t("downloadPdf")}
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}
