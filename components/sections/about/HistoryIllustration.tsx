"use client";

import { ParallaxImage, ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import { aboutImages } from "@/config/about";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

export default function HistoryIllustration() {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about.images");
  const about = getLocalizedAbout(locale);

  return (
    <Section variant="surface" aria-labelledby="history-intro-heading">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <ScrollReveal>
          <Eyebrow>{about.history.eyebrow}</Eyebrow>
          <SectionHeading id="history-intro-heading">
            {about.history.title}
          </SectionHeading>
          <Lead className="mt-6">{about.history.description}</Lead>
        </ScrollReveal>
        <ScrollReveal direction="right">
          <ParallaxImage className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lg">
            <Image
              src={aboutImages.history}
              alt={t("history")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
            />
          </ParallaxImage>
        </ScrollReveal>
      </div>
    </Section>
  );
}
