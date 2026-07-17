"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { cn } from "@/lib/cn";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "next-intl";

import type { ReactNode } from "react";

function ValueIcon({ icon }: { icon: string }) {
  const paths: Record<string, ReactNode> = {
    shield: (
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" strokeLinejoin="round" />
    ),
    star: (
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" strokeLinejoin="round" />
    ),
    lightbulb: (
      <>
        <path d="M9 18h6M10 22h4" strokeLinecap="round" />
        <path d="M12 2a7 7 0 017 7c0 2.5-1.5 4.5-3 6H8c-1.5-1.5-3-3.5-3-6a7 7 0 017-7z" strokeLinejoin="round" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="7" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" strokeLinecap="round" />
      </>
    ),
    leaf: (
      <path d="M12 22c-4-3-8-7-8-12a8 8 0 0116 0c0 5-4 9-8 12z" strokeLinejoin="round" />
    ),
    bolt: (
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinejoin="round" />
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="h-7 w-7"
      aria-hidden
    >
      {paths[icon] ?? paths.star}
    </svg>
  );
}

type CorporateValuesGridProps = {
  id?: string;
  heading?: string;
  subheading?: string;
  limit?: number;
};

export default function CorporateValuesGrid({
  id = "values",
  heading,
  subheading,
  limit,
}: CorporateValuesGridProps) {
  const locale = useLocale() as Locale;
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();
  const values = limit ? about.values.items.slice(0, limit) : about.values.items;

  return (
    <Section
      id={id}
      aria-labelledby={`${id}-heading`}
      variant="default"
      containerSize={false}
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(198,169,107,0.08),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-12 max-w-2xl">
          <Eyebrow>{subheading ?? about.values.eyebrow}</Eyebrow>
          <SectionHeading id={`${id}-heading`}>{heading ?? about.values.title}</SectionHeading>
        </ScrollReveal>

        <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <StaggerItem key={value.id}>
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-white/10 p-8",
                  "bg-white/5 backdrop-blur-xl",
                  "transition-colors duration-normal hover:border-accent/40 hover:bg-white/10",
                )}
              >
                <div
                  aria-hidden
                  className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/10 transition-transform duration-700 group-hover:scale-150"
                />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <ValueIcon icon={value.icon} />
                </div>
                <CardTitle className="relative mt-6">{value.title}</CardTitle>
                <BodyText className="relative mt-3">{value.description}</BodyText>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </Section>
  );
}
