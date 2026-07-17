"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ServiceSolution } from "@/config/services";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

type ServiceSolutionsProps = {
  solutions: ServiceSolution[];
};

export default function ServiceSolutions({ solutions }: ServiceSolutionsProps) {
  const t = useTranslations("servicesUi.sections.solutions");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="solutions" aria-labelledby="solutions-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="solutions-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-8 lg:grid-cols-3">
        {solutions.map((solution) => (
          <StaggerItem key={solution.title}>
            <motion.article
              whileHover={prefersReducedMotion ? undefined : { y: -8 }}
              transition={{ duration: 0.4 }}
              className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={solution.image}
                  alt={solution.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  loading="lazy"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                />
              </div>
              <div className="p-6">
                <CardTitle>{solution.title}</CardTitle>
                <BodyText className="mt-2">{solution.description}</BodyText>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
