"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { getLocalizedBusinessDivisions } from "@/lib/i18n/homepage";
import { divisionIcons } from "@/lib/icons";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function BusinessDivisions() {
  const t = useTranslations("home.divisions");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const messages = useMessages();
  const businessDivisions = getLocalizedBusinessDivisions(locale, messages as never);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="divisions"
      aria-labelledby="divisions-heading"
      className="relative bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-20 max-w-3xl text-center">
          <Eyebrow className="text-center">{t("eyebrow")}</Eyebrow>
          <SectionHeading id="divisions-heading">{t("title")}</SectionHeading>
          <Lead className="mx-auto mt-8 max-w-2xl">{t("description")}</Lead>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {businessDivisions.map((division) => {
            const Icon =
              divisionIcons[division.id as keyof typeof divisionIcons] ??
              divisionIcons["building-management"];
            return (
              <StaggerItem key={division.id}>
                <motion.article
                  className="group premium-card relative flex h-full flex-col overflow-hidden rounded-2xl"
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={division.image}
                      alt={division.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      loading="lazy"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"
                    />
                    <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/95 text-accent shadow-sm backdrop-blur-sm transition-transform duration-500 group-hover:scale-105">
                      <Icon />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-lg font-medium text-foreground">{division.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {division.description}
                    </p>
                    <ButtonLink
                      href={division.href}
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "mt-6 h-auto w-full min-w-0 justify-between p-0 text-accent",
                      )}
                      aria-label={`${tCommon("explore")} ${division.title}`}
                    >
                      <span className="text-xs font-medium uppercase tracking-[0.16em]">
                        {tCommon("explore")}
                      </span>
                      <span
                        aria-hidden
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/35 text-xl font-light leading-none transition-all duration-300 group-hover:rotate-90 group-hover:bg-accent group-hover:text-white"
                      >
                        +
                      </span>
                    </ButtonLink>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
