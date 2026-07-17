"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedTestimonials } from "@/lib/i18n/localized-careers";
import { cn } from "@/lib/cn";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

export default function TestimonialsSlider() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.testimonials");
  const prefersReducedMotion = useReducedMotion();
  const testimonials = getLocalizedTestimonials(locale);
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, prefersReducedMotion]);

  const current = testimonials[index];

  return (
    <Section id="testimonials" aria-labelledby="testimonials-heading">
      <ScrollReveal className="mb-12 text-center">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="testimonials-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <div className="relative mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-border bg-surface p-8 sm:p-12"
          >
            <blockquote>
              <p className="text-lg leading-relaxed text-foreground sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full">
                <Image
                  src={current.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="56px"
                  loading="lazy"
                  aria-hidden
                />
              </div>
              <div>
                <cite className="not-italic">
                  <p className="font-semibold text-foreground">{current.name}</p>
                  <p className="text-sm text-muted">
                    {current.role} · {current.department}
                  </p>
                </cite>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label={t("prevAriaLabel")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
          >
            ‹
          </button>
          <div className="flex gap-2" role="tablist" aria-label={t("navAriaLabel")}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={t("itemAriaLabel", { index: i + 1 })}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index ? "w-6 bg-accent" : "w-2 bg-border",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label={t("nextAriaLabel")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
          >
            ›
          </button>
        </div>
      </div>
    </Section>
  );
}
