"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ServiceIndustry } from "@/config/services";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

type ServiceIndustriesProps = {
  industries: ServiceIndustry[];
};

export default function ServiceIndustries({ industries }: ServiceIndustriesProps) {
  const t = useTranslations("servicesUi.sections.industries");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="industries" aria-labelledby="industries-heading">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="industries-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <StaggerItem key={industry.name}>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/30"
            >
              <CardTitle>{industry.name}</CardTitle>
              <BodyText className="mt-2">{industry.description}</BodyText>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
