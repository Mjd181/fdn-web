"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { DisplayHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { contactImages } from "@/config/contact";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function ContactCTA() {
  const t = useTranslations("contactUi.cta");
  const tCta = useTranslations("cta");

  return (
    <Section spacing="hero" containerSize={false} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={contactImages.hero}
          alt=""
          fill
          loading="lazy"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/60" aria-hidden />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-container-x py-section-y-sm sm:py-section-y">
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="text-accent">{t("eyebrow")}</Eyebrow>
          <DisplayHeading className="text-white">{t("title")}</DisplayHeading>
          <Lead className="mt-6 text-white/70">{t("description")}</Lead>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/request-proposal" size="lg">
              {tCta("requestProposal")}
            </ButtonLink>
            <ButtonLink href="/request-consultation" size="lg" variant="secondary">
              {tCta("bookConsultation")}
            </ButtonLink>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
