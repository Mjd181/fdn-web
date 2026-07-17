"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { ceoQuote } from "@/config/about";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { useLocale } from "next-intl";
import Image from "next/image";

export default function CEOQuoteBlock() {
  const locale = useLocale() as Locale;
  const about = getLocalizedAbout(locale);

  return (
    <Section
      id="ceo-quote"
      aria-labelledby="ceo-quote-heading"
      variant="accent"
      containerSize="md"
    >
      <ScrollReveal>
        <figure className="relative text-center">
          <blockquote>
            <p
              id="ceo-quote-heading"
              className="text-2xl font-medium leading-relaxed tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              &ldquo;{about.ceo.quote}&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-10 flex flex-col items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-accent/30 ring-offset-2 ring-offset-background">
              <Image
                src={ceoQuote.image}
                alt=""
                fill
                className="object-cover"
                sizes="64px"
                loading="lazy"
                aria-hidden
              />
            </div>
            <div>
              <cite className="not-italic">
                <p className="text-lg font-semibold text-foreground">
                  {about.ceo.name}
                </p>
                <p className="text-sm text-muted">{about.ceo.title}</p>
              </cite>
            </div>
          </figcaption>
        </figure>
      </ScrollReveal>
    </Section>
  );
}
