"use client";

import { ParallaxImage, ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { useTranslations } from "next-intl";
import Image from "next/image";

type ServiceOverviewProps = {
  headline: string;
  paragraphs: string[];
  overviewImage: string;
  overviewImageFit?: "cover" | "contain";
  secondaryImage: string;
  serviceTitle: string;
};

export default function ServiceOverview({
  headline,
  paragraphs,
  overviewImage,
  overviewImageFit = "cover",
  secondaryImage,
  serviceTitle,
}: ServiceOverviewProps) {
  const t = useTranslations("servicesUi.sections.overview");

  return (
    <Section id="overview" aria-labelledby="overview-heading">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading id="overview-heading">{headline}</SectionHeading>
          {paragraphs.map((p) => (
            <BodyText key={p.slice(0, 40)} className="mt-4 first:mt-6">
              {p}
            </BodyText>
          ))}
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.1}>
          <div className="space-y-6">
            <ParallaxImage
              className={`relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ${
                overviewImageFit === "contain" ? "bg-[#0b2239]" : ""
              }`}
            >
              <Image
                src={overviewImage}
                alt={t("imageAltOperations", { service: serviceTitle })}
                fill
                className={overviewImageFit === "contain" ? "object-contain" : "object-cover"}
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
              />
            </ParallaxImage>
            <div className="relative aspect-[16/7] overflow-hidden rounded-2xl shadow-md">
              <Image
                src={secondaryImage}
                alt={t("imageAltDelivery", { service: serviceTitle })}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
