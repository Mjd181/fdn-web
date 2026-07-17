"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedCareersFaq } from "@/lib/i18n/localized-careers";
import { defaultTransition } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

export default function CareersFAQ() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.faq");
  const prefersReducedMotion = useReducedMotion();
  const careersFaq = getLocalizedCareersFaq(locale);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" aria-labelledby="careers-faq-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="careers-faq-heading">{t("title")}</SectionHeading>
      </ScrollReveal>
      <div className="mx-auto max-w-3xl">
        {careersFaq.map((item, index) => (
          <div key={item.question} className="border-b border-border">
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-semibold text-foreground">{item.question}</span>
              <span
                aria-hidden
                className={`text-xl transition-transform ${openIndex === index ? "rotate-45 text-accent" : "text-muted"}`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={defaultTransition}
                  className="overflow-hidden"
                >
                  <BodyText className="pb-5">{item.answer}</BodyText>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function CareersCTA() {
  const t = useTranslations("careersUi.cta");

  return (
    <Section id="contact-hr" aria-labelledby="careers-cta-heading" spacing="compact">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-3xl bg-surface px-8 py-16 sm:px-16 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(198,169,107,0.15),transparent_60%)]"
          />
          <div className="relative z-10 max-w-xl">
            <Eyebrow className="text-accent">{t("eyebrow")}</Eyebrow>
            <SectionHeading id="careers-cta-heading" className="text-foreground">
              {t("title")}
            </SectionHeading>
            <BodyText className="mt-4 text-muted">{t("description")}</BodyText>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="mailto:careers@fdn.org"
                className="inline-flex h-12 min-w-[180px] items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-black transition-colors hover:bg-white/90"
              >
                careers@fdn.org
              </a>
              <a
                href="#open-positions"
                className="inline-flex h-12 min-w-[180px] items-center justify-center rounded-full border border-border px-8 text-sm font-semibold text-white transition-colors hover:bg-surface"
              >
                {t("viewOpenRoles")}
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
