"use client";

import PageHero from "@/components/sections/about/PageHero";
import { allPressReleases, mediaContacts, pressHubImage, pressKitDownloads } from "@/config/media";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { useLocale, useTranslations } from "next-intl";
import { formatDate } from "./ArticleCard";
import MediaSubnav from "./MediaSubnav";

export default function PressPageContent() {
  const t = useTranslations("mediaUi.press");
  const locale = useLocale();

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={pressHubImage}
        imageAlt={t("imageAlt")}
      />
      <MediaSubnav />

      <Section aria-labelledby="press-archive-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("releasesEyebrow")}</Eyebrow>
          <SectionHeading id="press-archive-heading">{t("releasesTitle")}</SectionHeading>
        </ScrollReveal>
        <div className="space-y-4">
          {allPressReleases.map((release, i) => (
            <ScrollReveal key={release.slug} delay={i * 0.05}>
              <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/30">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <time dateTime={release.publishedDate} className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {formatDate(release.publishedDate, locale)} · {release.location}
                    </time>
                    <CardTitle className="mt-2 text-xl">{release.title}</CardTitle>
                    <BodyText className="mt-2">{release.excerpt}</BodyText>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {release.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-background px-2 py-0.5 text-xs text-muted">{tag}</span>
                      ))}
                    </div>
                  </div>
                  {release.pdfUrl && (
                    <a
                      href={release.pdfUrl}
                      download
                      className="shrink-0 rounded-full border border-border px-5 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                    >
                      {t("downloadPdf")}
                    </a>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section variant="surface" aria-labelledby="press-kit-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("kitEyebrow")}</Eyebrow>
          <SectionHeading id="press-kit-heading">{t("kitTitle")}</SectionHeading>
        </ScrollReveal>
        <StaggerReveal className="grid gap-4 sm:grid-cols-2">
          {pressKitDownloads.map((item) => (
            <StaggerItem key={item.title}>
              <a
                href={item.file}
                download
                className="flex items-center justify-between rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent/30"
              >
                <div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <p className="mt-1 text-xs text-muted">{item.size}</p>
                </div>
                <span className="text-accent" aria-hidden>↓</span>
              </a>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>

      <Section aria-labelledby="media-contacts-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("contactsEyebrow")}</Eyebrow>
          <SectionHeading id="media-contacts-heading">{t("contactsTitle")}</SectionHeading>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {mediaContacts.map((contact) => (
            <ScrollReveal key={contact.email}>
              <div className="rounded-2xl border border-border p-6">
                <CardTitle>{contact.name}</CardTitle>
                <p className="mt-1 text-sm text-muted">{contact.role}</p>
                <a href={`mailto:${contact.email}`} className="mt-4 block text-sm font-semibold text-accent">
                  {contact.email}
                </a>
                <p className="mt-1 text-sm text-muted">{contact.phone}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}
