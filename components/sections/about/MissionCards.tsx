"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import { aboutImages } from "@/config/about";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import {
  IconAI,
  IconBuildingManagement,
  IconTraining,
} from "@/lib/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { ReactNode } from "react";

function IconGlobe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  );
}

const missionIcons: Record<string, ReactNode> = {
  building: <IconBuildingManagement />,
  ai: <IconAI />,
  globe: <IconGlobe />,
  training: <IconTraining />,
};

export default function MissionCards() {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about");
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <Section aria-labelledby="mission-statement-heading" containerSize="md">
        <ScrollReveal className="text-center">
          <Eyebrow>{about.mission.subheadline}</Eyebrow>
          <SectionHeading id="mission-statement-heading">
            {about.mission.headline}
          </SectionHeading>
          <Lead className="mx-auto mt-6 max-w-3xl">{about.mission.description}</Lead>
        </ScrollReveal>
      </Section>

      <Section variant="surface" aria-labelledby="mission-objectives-heading">
        <ScrollReveal className="mb-12 text-center">
          <Eyebrow>{t("ui.missionObjectivesEyebrow")}</Eyebrow>
          <SectionHeading id="mission-objectives-heading">
            {t("ui.missionObjectivesTitle")}
          </SectionHeading>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 sm:grid-cols-2">
          {about.mission.objectives.map((objective) => (
            <StaggerItem key={objective.title}>
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.35 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-background p-8"
              >
                <div
                  aria-hidden
                  className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/5 transition-transform duration-700 group-hover:scale-150"
                />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  {missionIcons[objective.icon]}
                </div>
                <CardTitle className="relative mt-6 text-xl">{objective.title}</CardTitle>
                <BodyText className="relative mt-3">{objective.description}</BodyText>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>

      <Section aria-labelledby="mission-illustration-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <Eyebrow>{t("ui.missionActionEyebrow")}</Eyebrow>
            <SectionHeading id="mission-illustration-heading">
              {t("ui.missionActionTitle")}
            </SectionHeading>
            <Lead className="mt-6">{t("ui.missionActionDescription")}</Lead>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={aboutImages.mission}
                alt={t("images.mission")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-transparent"
              />
            </div>
          </ScrollReveal>
        </div>
      </Section>
    </>
  );
}
