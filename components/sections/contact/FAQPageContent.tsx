"use client";

import ContactSubnav from "@/components/layout/ContactSubnav";
import PageHero from "@/components/sections/about/PageHero";
import {
  contactImages,
  faqCategories,
  faqItems,
  searchFAQ,
} from "@/config/contact";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

function FAQAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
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
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-base font-semibold text-foreground">{question}</span>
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
            <BodyText className="pb-5">{answer}</BodyText>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPageContent() {
  const t = useTranslations("contactUi.faq");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const filtered = useMemo(() => {
    let items = searchFAQ(query);
    if (category !== "all") {
      items = items.filter((f) => f.category === category);
    }
    return items;
  }, [query, category]);

  return (
    <>
      <PageHero
        eyebrow={tNav("faq")}
        title={t("heroTitle")}
        description={t("heroDescription")}
        image={contactImages.faq}
        imageAlt={t("imageAlt")}
        fullHeight
      />

      <ContactSubnav />

      <Section aria-labelledby="faq-search-heading" containerSize="md">
        <ScrollReveal className="mb-8">
          <Eyebrow>{t("searchEyebrow")}</Eyebrow>
          <SectionHeading id="faq-search-heading">{t("searchTitle")}</SectionHeading>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative mb-6">
            <label htmlFor="faq-search" className="sr-only">{t("searchLabel")}</label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="h-12 w-full rounded-2xl border border-border bg-surface pl-12 pr-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden>
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
            </svg>
          </div>

          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t("categoriesAriaLabel")}>
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                category === "all" ? "bg-accent text-accent-foreground" : "bg-surface text-muted hover:text-foreground",
              )}
            >
              {tCommon("all")}
            </button>
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                aria-pressed={category === cat.id}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  category === cat.id ? "bg-accent text-accent-foreground" : "bg-surface text-muted hover:text-foreground",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          {filtered.length === 0 ? (
            <BodyText className="py-12 text-center">{t("empty")}</BodyText>
          ) : (
            <div role="list">
              {filtered.map((item) => (
                <FAQAccordionItem
                  key={item.id}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openId === item.id}
                  onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                />
              ))}
            </div>
          )}
        </ScrollReveal>
      </Section>
    </>
  );
}
