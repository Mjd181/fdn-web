"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow } from "@/components/ui/Typography";
import { homepageImages } from "@/config/homepage";
import { getLocalizedHomepageStats } from "@/lib/i18n/homepage";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";

export default function HomeStatistics() {
  const t = useTranslations("home.statistics");
  const locale = useLocale() as Locale;
  const messages = useMessages();
  const stats = getLocalizedHomepageStats(locale, messages as never);

  return (
    <section
      id="statistics"
      aria-labelledby="statistics-heading"
      className="relative overflow-hidden bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="absolute inset-0">
        <Image
          src={homepageImages.statistics}
          alt=""
          fill
          className="object-cover opacity-[0.06]"
          sizes="100vw"
          loading="lazy"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-20 max-w-2xl text-center">
          <Eyebrow className="text-center">{t("eyebrow")}</Eyebrow>
          <span aria-hidden className="accent-line mx-auto" />
          <SectionHeading id="statistics-heading" className="mt-8">
            {t("title")}
          </SectionHeading>
        </ScrollReveal>

        <StaggerReveal className="grid gap-16 sm:grid-cols-3">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="block text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                />
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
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
