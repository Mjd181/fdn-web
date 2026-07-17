"use client";

import { serviceImages } from "@/config/assets";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

const flyerBySlug: Record<string, { src: string; label: string } | undefined> = {
  "manpower-supply": undefined, // resolved per locale below
  "oil-gas-field-support": { src: serviceImages.flyers.oilGas, label: "Oil & Gas Solutions" },
  "training-workforce-development": { src: serviceImages.flyers.training, label: "Oil & Gas Training" },
  "building-management": { src: serviceImages.flyers.building, label: "Building Management" },
};

type ServiceBrochureProps = {
  slug: string;
  serviceTitle: string;
};

export default function ServiceBrochure({ slug, serviceTitle }: ServiceBrochureProps) {
  const t = useTranslations("servicesUi.brochure");
  const locale = useLocale();
  const prefersReducedMotion = useReducedMotion();

  const flyer =
    slug === "manpower-supply"
      ? {
          src:
            locale === "ar"
              ? serviceImages.flyers.manpowerAr
              : serviceImages.flyers.manpowerEn,
          label: serviceTitle,
        }
      : flyerBySlug[slug];

  if (!flyer) return null;

  return (
    <section
      aria-labelledby="service-brochure-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-container-x lg:grid-cols-2 lg:gap-20">
        <ScrollReveal>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading id="service-brochure-heading">{t("title")}</SectionHeading>
          <BodyText className="mt-6 max-w-prose">{t("description", { service: serviceTitle })}</BodyText>
          <a
            href={flyer.src}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium mt-10 inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-medium uppercase tracking-[0.16em]"
          >
            {t("download")}
          </a>
        </ScrollReveal>

        <ScrollReveal>
          <motion.a
            href={flyer.src}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mx-auto block max-w-md overflow-hidden rounded-2xl border border-border bg-background shadow-lg"
            whileHover={prefersReducedMotion ? undefined : { y: -8, rotate: -0.6 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t("openFlyer", { service: flyer.label })}
          >
            <div className="relative aspect-[3/4]">
              <Image
                src={flyer.src}
                alt={t("flyerAlt", { service: flyer.label })}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 90vw, 28rem"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 pt-16">
              <p className="text-sm font-medium text-white">{t("previewHint")}</p>
            </div>
          </motion.a>
        </ScrollReveal>
      </div>
    </section>
  );
}
