"use client";

import { GalleryGrid } from "@/components/ui/ImageLightbox";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import { cultureGallery } from "@/config/careers";
import type { Locale } from "@/i18n/routing";
import {
  getLocalizedCultureValues,
  getLocalizedLifeAtFdn,
} from "@/lib/i18n/localized-careers";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

export default function CompanyCulture() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.culture");
  const prefersReducedMotion = useReducedMotion();
  const cultureValues = getLocalizedCultureValues(locale);

  return (
    <>
      <Section id="culture" aria-labelledby="culture-heading">
        <ScrollReveal className="mb-12 max-w-2xl">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading id="culture-heading">{t("title")}</SectionHeading>
          <Lead className="mt-4">{t("description")}</Lead>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 sm:grid-cols-2">
          {cultureValues.map((value) => (
            <StaggerItem key={value.title}>
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="group overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={value.image}
                    alt={value.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    loading="lazy"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6">
                  <CardTitle>{value.title}</CardTitle>
                  <BodyText className="mt-2">{value.description}</BodyText>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>

      <Section variant="surface" aria-labelledby="culture-gallery-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("galleryEyebrow")}</Eyebrow>
          <SectionHeading id="culture-gallery-heading">{t("galleryTitle")}</SectionHeading>
        </ScrollReveal>
        <GalleryGrid images={[...cultureGallery]} title={t("galleryAlt")} />
      </Section>
    </>
  );
}

export function LifeAtFdnSection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("careersUi.culture");
  const lifeAtFdn = getLocalizedLifeAtFdn(locale);

  return (
    <Section id="life-at-fdn" aria-labelledby="life-heading">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <ScrollReveal>
          <Eyebrow>{t("lifeEyebrow")}</Eyebrow>
          <SectionHeading id="life-heading">{lifeAtFdn.headline}</SectionHeading>
          <Lead className="mt-6">{lifeAtFdn.description}</Lead>
          <ul className="mt-8 space-y-3" role="list">
            {lifeAtFdn.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal direction="right">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <Image
              src={lifeAtFdn.image}
              alt={t("lifeImageAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
