"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ServiceProcessStep } from "@/config/services";
import { defaultTransition } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

type ServiceProcessProps = {
  process: ServiceProcessStep[];
};

export default function ServiceProcess({ process }: ServiceProcessProps) {
  const t = useTranslations("servicesUi.sections.process");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="process" aria-labelledby="process-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="process-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <div className="relative">
        <div
          aria-hidden
          className="absolute start-8 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-border to-transparent md:block"
        />

        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4" aria-label={t("ariaLabel")}>
          {process.map((step, index) => (
            <ScrollReveal key={step.step} delay={index * 0.1}>
              <li className="relative">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...defaultTransition, delay: index * 0.08 }}
                  className="rounded-2xl border border-border bg-background p-6 transition-colors hover:border-accent/30"
                >
                  <span className="text-3xl font-bold text-accent/30">{step.step}</span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
                  <BodyText className="mt-2">{step.description}</BodyText>
                </motion.div>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
