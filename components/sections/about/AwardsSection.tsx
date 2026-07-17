"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "next-intl";

export default function AwardsSection() {
  const locale = useLocale() as Locale;
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();

  if (!about.awards.items.length) return null;

  return (
    <Section id="awards" aria-labelledby="awards-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{about.awards.eyebrow}</Eyebrow>
        <SectionHeading id="awards-heading">
          {about.awards.title}
        </SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {about.awards.items.map((award) => (
          <StaggerItem key={`${award.year}-${award.title}`}>
            <motion.article
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-border bg-background p-6 transition-colors hover:border-accent/30"
            >
              <time
                dateTime={award.year}
                className="text-sm font-bold tracking-wider text-accent"
              >
                {award.year}
              </time>
              <CardTitle className="mt-3">{award.title}</CardTitle>
              <BodyText className="mt-2">{award.organization}</BodyText>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
