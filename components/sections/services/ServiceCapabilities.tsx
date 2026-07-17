"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ServiceCapability } from "@/config/services";
import { serviceIconMap } from "@/lib/service-icons";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

type ServiceCapabilitiesProps = {
  capabilities: ServiceCapability[];
};

export default function ServiceCapabilities({ capabilities }: ServiceCapabilitiesProps) {
  const t = useTranslations("servicesUi.sections.capabilities");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="capabilities" aria-labelledby="capabilities-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="capabilities-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((cap) => {
          const Icon = serviceIconMap[cap.icon];
          return (
            <StaggerItem key={cap.title}>
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group h-full rounded-2xl border border-border bg-background p-6 transition-colors hover:border-accent/40 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon />
                </div>
                <CardTitle className="mt-5">{cap.title}</CardTitle>
                <BodyText className="mt-2">{cap.description}</BodyText>
              </motion.article>
            </StaggerItem>
          );
        })}
      </StaggerReveal>
    </Section>
  );
}
