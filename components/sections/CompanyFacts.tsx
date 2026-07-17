"use client";

import { useTranslations } from "next-intl";
import { companyFacts, companyFactsNote, companyRegistrationNote } from "@/config/corporate";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, BodyText } from "@/components/ui/Typography";
import { motion, useReducedMotion } from "framer-motion";

export default function CompanyFacts() {
  const t = useTranslations("home.companyFacts");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="company-facts"
      aria-labelledby="company-facts-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-16 max-w-2xl">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading id="company-facts-heading">{t("title")}</SectionHeading>
          <BodyText className="mt-6">{t("description")}</BodyText>
        </ScrollReveal>

        <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {companyFacts.map((fact) => (
            <StaggerItem key={fact.label}>
              <motion.dl
                className="premium-card h-full rounded-2xl p-8"
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              >
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  {fact.label}
                </dt>
                <dd className="mt-3 text-base font-medium leading-relaxed text-foreground">
                  {fact.value}
                </dd>
              </motion.dl>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <ScrollReveal className="mt-12 max-w-3xl space-y-4">
          <BodyText>{companyFactsNote}</BodyText>
          <BodyText>{companyRegistrationNote}</BodyText>
        </ScrollReveal>
      </div>
    </section>
  );
}
