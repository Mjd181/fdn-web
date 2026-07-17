"use client";

import { ParallaxImage, ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import { aboutImages } from "@/config/about";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

export default function CompanyOverview() {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about");
  const about = getLocalizedAbout(locale);

  return (
    <>
      <Section aria-labelledby="company-overview-heading">
        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            <Eyebrow>{t("ui.companyOverviewEyebrow")}</Eyebrow>
            <SectionHeading id="company-overview-heading">
              {about.companyOverview.headline}
            </SectionHeading>
            <Lead className="mt-6">{about.companyOverview.description}</Lead>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <ParallaxImage className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={aboutImages.company}
                alt={t("images.company")}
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

      <Section variant="surface" aria-labelledby="company-highlights-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("ui.highlightsEyebrow")}</Eyebrow>
          <SectionHeading id="company-highlights-heading">
            {t("ui.highlightsTitle")}
          </SectionHeading>
        </ScrollReveal>

        <ScrollReveal>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.companyOverview.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-background p-6"
              >
                <dt className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {item.label}
                </dt>
                <dd className="mt-2 text-lg font-medium text-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </Section>
    </>
  );
}
