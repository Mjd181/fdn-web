"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow } from "@/components/ui/Typography";
import { getLocalizedWhyFdn } from "@/lib/i18n/homepage";
import type { Locale } from "@/i18n/routing";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function WhyFDN() {
  const t = useTranslations("home.why");
  const locale = useLocale() as Locale;
  const messages = useMessages();
  const whyFdnItems = getLocalizedWhyFdn(locale, messages as never);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-fdn"
      aria-labelledby="why-fdn-heading"
      className="relative bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-20 max-w-2xl">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading id="why-fdn-heading">{t("title")}</SectionHeading>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {whyFdnItems.map((item) => (
            <StaggerItem key={item.title}>
              <motion.article
                className="group premium-card relative h-full overflow-hidden rounded-2xl"
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.35 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    loading="lazy"
                  />
                </div>

                <div className="p-7">
                  <span
                    aria-hidden
                    className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent-subtle text-xs font-medium text-accent"
                  >
                    {item.year}
                  </span>

                  <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
