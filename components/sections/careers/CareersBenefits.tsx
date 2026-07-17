"use client";

import { useLocale } from "next-intl";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedEmployeeBenefits } from "@/lib/i18n/localized-careers";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import type { ReactNode } from "react";

function BenefitIcon({ icon }: { icon: string }) {
  const paths: Record<string, ReactNode> = {
    compensation: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeLinecap="round" />,
    health: <path d="M12 22c-4-3-8-7-8-12a8 8 0 0116 0c0 5-4 9-8 12z" strokeLinejoin="round" />,
    learning: <><path d="M12 3L2 8l10 5 10-5-10-5z" strokeLinejoin="round" /><path d="M6 11v5c0 2 2.5 4 6 4s6-2 6-4v-5" /></>,
    balance: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" /></>,
    mobility: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></>,
    retirement: <path d="M12 22V8M5 12H2a10 10 0 0020 0h-3M12 2v6" strokeLinecap="round" strokeLinejoin="round" />,
    family: <><circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /></>,
    recognition: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" strokeLinejoin="round" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6" aria-hidden>
      {paths[icon] ?? paths.compensation}
    </svg>
  );
}

export default function CareersBenefits() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.benefits");
  const prefersReducedMotion = useReducedMotion();
  const employeeBenefits = getLocalizedEmployeeBenefits(locale);

  return (
    <Section id="benefits" aria-labelledby="benefits-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="benefits-heading">{t("title")}</SectionHeading>
      </ScrollReveal>
      <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {employeeBenefits.map((benefit) => (
          <StaggerItem key={benefit.title}>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="h-full rounded-2xl border border-border bg-background p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <BenefitIcon icon={benefit.icon} />
              </div>
              <CardTitle className="mt-4">{benefit.title}</CardTitle>
              <BodyText className="mt-2">{benefit.description}</BodyText>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
