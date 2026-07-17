"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ServiceFAQ } from "@/config/services";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

type ServiceFAQProps = {
  faq: ServiceFAQ[];
};

function FAQItem({
  item,
  isOpen,
  onToggle,
}: {
  item: ServiceFAQ;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-start"
      >
        <span className="text-base font-semibold text-foreground">{item.question}</span>
        <span
          aria-hidden
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-transform duration-normal",
            isOpen && "rotate-45 border-accent text-accent",
          )}
        >
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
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
  );
}

export default function ServiceFAQSection({ faq }: ServiceFAQProps) {
  const t = useTranslations("servicesUi.sections.faq");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" aria-labelledby="faq-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="faq-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mx-auto max-w-3xl">
          {faq.map((item, index) => (
            <FAQItem
              key={item.question}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </ScrollReveal>
    </Section>
  );
}
