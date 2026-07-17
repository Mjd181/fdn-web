"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { useLocale } from "next-intl";

type CorporateStatsProps = {
  id?: string;
  heading?: string;
  subheading?: string;
};

export default function CorporateStats({
  id = "statistics",
  heading,
  subheading,
}: CorporateStatsProps) {
  const locale = useLocale() as Locale;
  const about = getLocalizedAbout(locale);

  return (
    <Section
      id={id}
      aria-labelledby={`${id}-heading`}
      variant="default"
      containerSize={false}
      className="relative overflow-hidden bg-surface py-section-y-sm sm:py-section-y"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,169,107,0.15),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow className="text-accent">{subheading ?? about.stats.eyebrow}</Eyebrow>
          <SectionHeading id={`${id}-heading`} className="text-foreground">
            {heading ?? about.stats.title}
          </SectionHeading>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {about.stats.items.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="block text-4xl font-medium tracking-tight text-foreground sm:text-5xl"
                />
                <p className="mt-3 text-sm font-medium uppercase tracking-wider text-muted">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </Section>
  );
}
