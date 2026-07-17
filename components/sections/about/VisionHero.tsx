"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { BodyText, CardTitle, Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { defaultTransition, fadeUp } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "next-intl";

export default function VisionHero() {
  const locale = useLocale() as Locale;
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="vision-statement-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto max-w-4xl text-center">
          <Eyebrow className="text-center">{about.vision.subheadline}</Eyebrow>
          <span aria-hidden className="accent-line mx-auto" />
          <SectionHeading id="vision-statement-heading" className="mt-8 lg:text-6xl">
            {about.vision.headline}
          </SectionHeading>
          <Lead className="mx-auto mt-10 max-w-3xl">{about.vision.description}</Lead>
        </ScrollReveal>

        <StaggerReveal className="mt-24 grid gap-8 lg:grid-cols-3">
          {about.vision.pillars.map((pillar, index) => (
            <StaggerItem key={pillar.title}>
              <motion.article
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ ...defaultTransition, delay: index * 0.15 }}
                className="premium-card p-10 text-center"
              >
                <span className="text-3xl font-medium text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <CardTitle className="mt-6">{pillar.title}</CardTitle>
                <BodyText className="mt-4">{pillar.description}</BodyText>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
