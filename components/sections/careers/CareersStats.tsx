"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import type { Locale } from "@/i18n/routing";
import { getLocalizedCareersStats } from "@/lib/i18n/localized-careers";
import { useLocale, useTranslations } from "next-intl";

export default function CareersStats() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.stats");
  const careersStats = getLocalizedCareersStats(locale);

  return (
    <section
      aria-labelledby="careers-stats-heading"
      className="relative overflow-hidden bg-surface py-section-y-sm sm:py-section-y"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,169,107,0.12),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            {t("eyebrow")}
          </p>
          <h2 id="careers-stats-heading" className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h2>
        </ScrollReveal>
        <StaggerReveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {careersStats.map((stat) => (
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
    </section>
  );
}
