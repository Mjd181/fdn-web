"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { divisionIcons } from "@/lib/icons";
import { getLocalizedServices } from "@/lib/i18n/homepage";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function ServicesHubGrid() {
  const t = useTranslations("home.services");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const messages = useMessages();
  const services = getLocalizedServices(locale, messages as never);
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="divisions" aria-labelledby="services-grid-heading">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="services-grid-heading">{t("title")}</SectionHeading>
        <BodyText className="mt-4">{t("description")}</BodyText>
      </ScrollReveal>

      <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => {
          const Icon =
            divisionIcons[service.divisionId as keyof typeof divisionIcons] ??
            divisionIcons["building-management"];
          return (
            <StaggerItem key={service.slug}>
              <motion.article
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                  />
                  <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-md">
                    <Icon />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <CardTitle>{service.title}</CardTitle>
                  <BodyText className="mt-2 flex-1">{service.tagline}</BodyText>
                  <ButtonLink
                    href={`/services/${service.slug}`}
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "mt-5 h-auto w-full min-w-0 justify-between p-0 text-accent",
                    )}
                  >
                    <span className="text-xs font-medium uppercase tracking-[0.16em]">
                      {tCommon("explore")}
                    </span>
                    <span
                      aria-hidden
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/35 text-lg font-light leading-none transition-all duration-300 group-hover:rotate-90 group-hover:bg-accent group-hover:text-white"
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
    </Section>
  );
}
