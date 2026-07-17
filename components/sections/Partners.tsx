"use client";

import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import {
  strategicPartnershipDetail,
  strategicPartnershipIntro,
  strategicPartnershipSteps,
} from "@/config/corporate";

export default function Partners() {
  const t = useTranslations("home.partners");

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="relative overflow-hidden border-y border-border-subtle bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-16 max-w-3xl text-center">
          <Eyebrow className="text-center">{t("eyebrow")}</Eyebrow>
          <SectionHeading id="partners-heading">{t("title")}</SectionHeading>
          <Lead className="mx-auto mt-8">{strategicPartnershipIntro}</Lead>
        </ScrollReveal>

        <ScrollReveal>
          <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted">
            {strategicPartnershipDetail}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {strategicPartnershipSteps.map((step) => (
            <div key={step.step} className="premium-card rounded-2xl p-8 text-center">
              <span className="text-sm font-medium tracking-[0.2em] text-accent">{step.step}</span>
              <h3 className="mt-4 text-lg font-medium text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
