"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ServiceBenefit } from "@/config/services";
import { IconCheck } from "@/lib/service-icons";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

type ServiceBenefitsProps = {
  benefits: ServiceBenefit[];
};

export default function ServiceBenefits({ benefits }: ServiceBenefitsProps) {
  const t = useTranslations("servicesUi.sections.benefits");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="benefits" aria-labelledby="benefits-heading">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="benefits-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-6 sm:grid-cols-2">
        {benefits.map((benefit) => (
          <StaggerItem key={benefit.title}>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
              className="flex gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <IconCheck className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>{benefit.title}</CardTitle>
                <BodyText className="mt-2">{benefit.description}</BodyText>
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
