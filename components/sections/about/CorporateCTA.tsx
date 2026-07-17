"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading, Eyebrow } from "@/components/ui/Typography";
import { siteConfig } from "@/config/site";
import { defaultTransition, fadeUp } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

export default function CorporateCTA() {
  const t = useTranslations("cta");
  const tCommon = useTranslations("common");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="contact" aria-labelledby="corporate-cta-heading" spacing="compact">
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
            <Eyebrow>{t("getInTouch")}</Eyebrow>
            <span aria-hidden className="accent-line" />
            <SectionHeading id="corporate-cta-heading" className="mt-8">
              {t("partnerHeadline")}
            </SectionHeading>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              {t("partnerDescription", { company: siteConfig.legalName })}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={`mailto:${siteConfig.email}`} external size="lg">
                {tCommon("contact")}
              </ButtonLink>
              <ButtonLink href="/leadership" variant="secondary" size="lg">
                {t("meetOurTeam")}
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
