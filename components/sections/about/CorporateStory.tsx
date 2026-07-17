"use client";

import { ParallaxImage, ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import { aboutImages } from "@/config/about";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

export default function CorporateStory() {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about.images");
  const about = getLocalizedAbout(locale);

  return (
    <Section id="story" aria-labelledby="story-heading">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal direction="right">
          <ParallaxImage className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lg">
            <Image
              src={aboutImages.story}
              alt={t("story")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
            />
          </ParallaxImage>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <Eyebrow>{about.story.eyebrow}</Eyebrow>
            <SectionHeading id="story-heading">{about.story.title}</SectionHeading>
            <Lead className="mt-6">{about.story.description}</Lead>
            {about.story.paragraphs.map((paragraph) => (
              <BodyText key={paragraph.slice(0, 40)} className="mt-4">
                {paragraph}
              </BodyText>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </Section>
  );
}
