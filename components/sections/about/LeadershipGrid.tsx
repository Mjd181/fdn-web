"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { IconLinkedIn } from "@/lib/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

export default function LeadershipGrid() {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about");
  const tCommon = useTranslations("common");
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();
  const hasTeam = about.leadership.team.length > 0;

  return (
    <>
      <Section aria-labelledby="leadership-heading">
        <ScrollReveal className="mb-12 max-w-2xl">
          <Eyebrow>{about.leadership.eyebrow}</Eyebrow>
          <SectionHeading id="leadership-heading">
            {about.leadership.title}
          </SectionHeading>
          <BodyText className="mt-6">{about.leadership.description}</BodyText>
        </ScrollReveal>

        {hasTeam ? (
        <StaggerReveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {about.leadership.team.map((leader) => (
            <StaggerItem key={leader.email}>
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/40"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={leader.image}
                    alt={t("images.leader", { name: leader.name, title: leader.title })}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {leader.department}
                    </p>
                    <CardTitle className="mt-1 text-white">{leader.name}</CardTitle>
                    <p className="text-sm text-white/70">{leader.title}</p>
                  </div>
                </div>
                <div className="p-6">
                  <BodyText>{leader.bio}</BodyText>
                  <div className="mt-4 flex gap-3">
                    <a
                      href={`mailto:${leader.email}`}
                      className="text-sm font-medium text-accent transition-colors hover:text-accent/80"
                    >
                      {tCommon("contact")}
                    </a>
                    <a
                      href={`https://linkedin.com/in/${leader.name.toLowerCase().replace(/\s+/g, "-")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("ui.linkedinAria", { name: leader.name })}
                      className="flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                    >
                      <IconLinkedIn className="h-4 w-4" />
                      {t("ui.linkedin")}
                    </a>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
        ) : (
        <StaggerReveal className="grid gap-6 md:grid-cols-2">
          {about.companyOverview.highlights.map((item) => (
            <StaggerItem key={item.label}>
              <div className="premium-card h-full rounded-2xl p-8">
                <CardTitle>{item.label}</CardTitle>
                <BodyText className="mt-4">{item.value}</BodyText>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
        )}
      </Section>

      {about.leadership.departments.length > 0 && (
      <Section variant="surface" aria-labelledby="departments-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("ui.departmentsEyebrow")}</Eyebrow>
          <SectionHeading id="departments-heading">
            {t("ui.departmentsTitle")}
          </SectionHeading>
        </ScrollReveal>

        <StaggerReveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.leadership.departments.map((dept) => (
            <StaggerItem key={dept.name}>
              <div className="flex items-center justify-between rounded-2xl border border-border bg-background px-6 py-5">
                <CardTitle>{dept.name}</CardTitle>
                <span className="text-2xl font-bold text-accent">{dept.count}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>
      )}
    </>
  );
}
