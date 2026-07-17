"use client";

import { useTranslations } from "next-intl";
import {
  strategicPartnershipDetail,
  strategicPartnershipIntro,
  strategicPartnershipSteps,
} from "@/config/corporate";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead, BodyText } from "@/components/ui/Typography";
import { motion, useReducedMotion } from "framer-motion";

export default function StrategicPartnership() {
  const t = useTranslations("home.strategicPartnership");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="strategic-partnership"
      aria-labelledby="strategic-partnership-heading"
      className="relative bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-20 max-w-3xl text-center">
          <Eyebrow className="text-center">{t("eyebrow")}</Eyebrow>
          <SectionHeading id="strategic-partnership-heading">{t("title")}</SectionHeading>
          <Lead className="mx-auto mt-8 max-w-2xl">{strategicPartnershipIntro}</Lead>
          <BodyText className="mx-auto mt-6 max-w-2xl">{strategicPartnershipDetail}</BodyText>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {strategicPartnershipSteps.map((step, index) => (
            <StaggerItem key={step.title}>
              <motion.article
                className="premium-card relative h-full rounded-2xl p-8"
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {index < strategicPartnershipSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute right-0 top-1/2 hidden h-px w-8 translate-x-full bg-border lg:block"
                  />
                )}
                <span className="text-sm font-medium tracking-wider text-accent">{step.step}</span>
                <h3 className="mt-4 text-lg font-medium text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
