"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading, Eyebrow } from "@/components/ui/Typography";
import { siteConfig } from "@/config/site";
import { defaultTransition, fadeUp } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

type ServiceCTAProps = {
  serviceTitle: string;
  image?: string;
  headline?: string;
  description?: string;
};

export default function ServiceCTA({ serviceTitle, headline, description }: ServiceCTAProps) {
  const t = useTranslations("servicesUi.sections.cta");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="contact" aria-labelledby="service-cta-heading" spacing="compact">
      <ScrollReveal>
        <div className="cta-panel px-8 py-20 sm:px-16 sm:py-24">
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={defaultTransition}
            className="max-w-xl"
          >
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <span aria-hidden className="accent-line" />
            <SectionHeading id="service-cta-heading" className="mt-8">
              {headline ?? t("headline", { service: serviceTitle })}
            </SectionHeading>
            <p className="mt-8 text-lg leading-[1.85] text-muted">
              {description ?? t("description", { service: serviceTitle })}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={`mailto:${siteConfig.email}`} external size="lg">
                {t("contact")}
              </ButtonLink>
              <ButtonLink
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                external
                size="lg"
                variant="secondary"
              >
                {siteConfig.phone}
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
