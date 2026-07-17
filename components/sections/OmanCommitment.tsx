"use client";

import { useTranslations } from "next-intl";
import {
  omanCommitmentDetail,
  omanCommitmentIntro,
  omanCommitmentPillars,
  omanCommitmentStats,
} from "@/config/corporate";
import { homepageImages } from "@/config/homepage";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead, BodyText } from "@/components/ui/Typography";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function OmanCommitment() {
  const t = useTranslations("home.omanCommitment");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="oman-commitment"
      aria-labelledby="oman-commitment-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <div className="grid items-center gap-20 lg:grid-cols-2 lg:gap-28">
          <ScrollReveal direction="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={homepageImages.oman}
                alt={t("title")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal>
              <Eyebrow>{t("eyebrow")}</Eyebrow>
              <SectionHeading id="oman-commitment-heading">{t("title")}</SectionHeading>
              <Lead className="mt-8 max-w-prose">{omanCommitmentIntro}</Lead>
              <BodyText className="mt-6 max-w-prose">{omanCommitmentDetail}</BodyText>
            </ScrollReveal>

            <StaggerReveal className="mt-12 grid gap-6 sm:grid-cols-2">
              {omanCommitmentPillars.map((pillar) => (
                <StaggerItem key={pillar.id}>
                  <motion.div
                    className="premium-card rounded-2xl p-6"
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  >
                    <h3 className="text-base font-medium text-foreground">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
        </div>

        <ScrollReveal className="mt-20">
          <div className="grid gap-8 md:grid-cols-3">
            {omanCommitmentStats.map((stat) => (
              <div
                key={stat.label}
                className="premium-card rounded-2xl p-8 text-center"
              >
                <p className="text-4xl font-medium tracking-tight text-accent">{stat.value}</p>
                <p className="mt-2 text-sm font-medium uppercase tracking-wider text-foreground">
                  {stat.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{stat.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
