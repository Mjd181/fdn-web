"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { getLocalizedIndustries } from "@/lib/i18n/homepage";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

export default function HomeIndustries() {
  const t = useTranslations("home.industries");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const messages = useMessages();
  const industries = getLocalizedIndustries(locale, messages as never);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-20 max-w-2xl">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading id="industries-heading">{t("title")}</SectionHeading>
          <Lead className="mt-8 max-w-prose">{t("description")}</Lead>
        </ScrollReveal>

        <StaggerReveal className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const featured = index === 0;
            return (
              <StaggerItem key={industry.id}>
                <motion.article
                  className={cn(
                    "group relative overflow-hidden rounded-2xl",
                    featured && "md:col-span-2 lg:col-span-2",
                  )}
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={industry.href} className="block">
                    <div
                      className={cn(
                        "relative overflow-hidden",
                        featured ? "aspect-[21/9] min-h-[280px]" : "aspect-[16/11]",
                      )}
                    >
                      <Image
                        src={industry.image}
                        alt={industry.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        sizes={
                          featured
                            ? "(max-width: 1024px) 100vw, 66vw"
                            : "(max-width: 1024px) 100vw, 33vw"
                        }
                        loading="lazy"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 transition-opacity duration-500 group-hover:from-black/85"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3
                          className={cn(
                            "mt-3 font-medium text-white transition-transform duration-500 group-hover:translate-x-1",
                            featured ? "text-2xl sm:text-3xl" : "text-xl",
                          )}
                        >
                          {industry.title}
                        </h3>
                        {industry.description ? (
                          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 line-clamp-2">
                            {industry.description}
                          </p>
                        ) : null}
                        <span className="mt-5 inline-flex items-center gap-3 text-sm font-medium text-white">
                          {tCommon("learnMore")}
                          <span
                            aria-hidden
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-lg font-light leading-none transition-all duration-300 group-hover:rotate-90 group-hover:bg-white group-hover:text-foreground"
                          >
                            +
                          </span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <ScrollReveal className="mt-16 text-center">
          <ButtonLink href="/services" variant="secondary" size="lg">
            {t("viewAll")}
          </ButtonLink>
        </ScrollReveal>
      </div>
    </section>
  );
}
