"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { defaultTransition } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

type CorporateTimelineProps = {
  id?: string;
  heading?: string;
  subheading?: string;
  compact?: boolean;
};

export default function CorporateTimeline({
  id = "history",
  heading,
  subheading,
  compact = false,
}: CorporateTimelineProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about.ui");
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();
  const items = compact ? about.timeline.items.slice(-4) : about.timeline.items;

  return (
    <Section id={id} aria-labelledby={`${id}-heading`} variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{subheading ?? about.timeline.eyebrow}</Eyebrow>
        <SectionHeading id={`${id}-heading`}>{heading ?? about.timeline.title}</SectionHeading>
      </ScrollReveal>

      <div className="relative">
        <div
          aria-hidden
          className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-border to-transparent sm:block lg:left-1/2 lg:-translate-x-px"
        />

        <ol className="space-y-12" aria-label={t("timelineAria")}>
          {items.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <ScrollReveal key={item.year} delay={index * 0.08}>
                <li className="relative lg:grid lg:grid-cols-2 lg:gap-12">
                  <div
                    className={`relative pl-12 sm:pl-16 lg:pl-0 ${
                      isEven ? "lg:pr-16 lg:text-right" : "lg:col-start-2 lg:pl-16"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="absolute left-2.5 top-1.5 z-10 h-3 w-3 rounded-full border-2 border-accent bg-background sm:left-4 lg:left-auto lg:right-0 lg:translate-x-1/2 lg:top-2"
                      style={!isEven ? { left: "auto", right: "auto", transform: "translateX(-50%)" } : undefined}
                    />
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ ...defaultTransition, delay: index * 0.05 }}
                      className="rounded-2xl border border-border bg-background p-6 transition-colors hover:border-accent/30"
                    >
                      <time
                        dateTime={item.year}
                        className="text-sm font-bold tracking-wider text-accent"
                      >
                        {item.year}
                      </time>
                      <h3 className="mt-2 text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <BodyText className="mt-2">{item.description}</BodyText>
                    </motion.div>
                  </div>
                  <div
                    aria-hidden
                    className={`hidden lg:block ${isEven ? "lg:col-start-2" : "lg:col-start-1 lg:row-start-1"}`}
                  />
                </li>
              </ScrollReveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
