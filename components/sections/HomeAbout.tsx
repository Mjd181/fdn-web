"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { homepageImages } from "@/config/homepage";
import { getLocalizedAboutTimeline } from "@/lib/i18n/homepage";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";

export default function HomeAbout() {
  const t = useTranslations("home.about");
  const locale = useLocale() as Locale;
  const messages = useMessages();
  const timeline = getLocalizedAboutTimeline(locale, messages as never);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <div className="grid items-start gap-20 lg:grid-cols-2 lg:gap-28">
          <ScrollReveal direction="right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={homepageImages.about}
                alt={t("title")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-background/95 px-8 py-7">
                <p className="text-4xl font-medium tracking-tight text-foreground">2025</p>
                <p className="mt-1 text-sm text-muted">{t("yearsLabel")}</p>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal>
              <Eyebrow>{t("eyebrow")}</Eyebrow>
              <SectionHeading id="about-heading">{t("title")}</SectionHeading>
              <Lead className="mt-8 max-w-prose">{t("description")}</Lead>
            </ScrollReveal>

            <div className="relative mt-16">
              <div aria-hidden className="absolute left-4 top-0 h-full w-px bg-border" />

              <ol className="space-y-12" aria-label="Company timeline">
                {timeline.map((item) => (
                  <ScrollReveal key={item.year}>
                    <li className="relative pl-12">
                      <span
                        aria-hidden
                        className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background"
                      />
                      <time dateTime={item.year} className="text-sm font-medium tracking-wider text-accent">
                        {item.year}
                      </time>
                      <h3 className="mt-1 text-lg font-medium text-foreground">{item.title}</h3>
                      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </li>
                  </ScrollReveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
