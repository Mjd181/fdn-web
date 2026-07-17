"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedRecruitmentProcess } from "@/lib/i18n/localized-careers";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

export default function RecruitmentProcessSection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.recruitment");
  const prefersReducedMotion = useReducedMotion();
  const recruitmentProcess = getLocalizedRecruitmentProcess(locale);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <Section id="process" aria-labelledby="process-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="process-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <div className="grid gap-12 lg:grid-cols-2">
        <ol className="space-y-3" role="list" aria-label={t("stepsAriaLabel")}>
          {recruitmentProcess.map((step, index) => (
            <li key={step.step}>
              <button
                type="button"
                onClick={() => setActiveStep(index)}
                aria-current={activeStep === index ? "step" : undefined}
                className={cn(
                  "flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors",
                  activeStep === index
                    ? "border-accent bg-accent/5"
                    : "border-border bg-background hover:border-accent/30",
                )}
              >
                <span className={cn(
                  "text-2xl font-bold",
                  activeStep === index ? "text-accent" : "text-accent/30",
                )}>
                  {step.step}
                </span>
                <div>
                  <p className="font-semibold text-foreground">{step.title}</p>
                  {activeStep === index && (
                    <BodyText className="mt-1">{step.description}</BodyText>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ol>

        <ScrollReveal direction="right">
          <motion.div
            key={activeStep}
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={defaultTransition}
            className="flex h-full min-h-[300px] flex-col justify-center rounded-3xl border border-border bg-background p-8 lg:p-12"
          >
            <span className="text-6xl font-bold text-accent/20">
              {recruitmentProcess[activeStep]?.step}
            </span>
            <h3 className="mt-4 text-2xl font-bold text-foreground">
              {recruitmentProcess[activeStep]?.title}
            </h3>
            <BodyText className="mt-4 text-base">
              {recruitmentProcess[activeStep]?.description}
            </BodyText>
          </motion.div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
