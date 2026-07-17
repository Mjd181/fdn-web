"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ServiceMetric } from "@/config/services";
import { useTranslations } from "next-intl";

type ServiceMetricsProps = {
  metrics: ServiceMetric[];
};

export default function ServiceMetrics({ metrics }: ServiceMetricsProps) {
  const t = useTranslations("servicesUi.sections.metrics");

  return (
    <Section
      id="metrics"
      aria-labelledby="metrics-heading"
      containerSize={false}
      className="relative overflow-hidden bg-surface py-section-y-sm sm:py-section-y"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,169,107,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow className="text-accent">{t("eyebrow")}</Eyebrow>
          <SectionHeading id="metrics-heading" className="text-foreground">
            {t("title")}
          </SectionHeading>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <StaggerItem key={metric.label}>
              <div className="text-center">
                <AnimatedCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  className="block text-4xl font-medium tracking-tight text-foreground sm:text-5xl"
                />
                <p className="mt-3 text-sm font-medium uppercase tracking-wider text-muted">
                  {metric.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </Section>
  );
}
