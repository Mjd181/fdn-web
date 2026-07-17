"use client";

import { useMessages, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { allJobs, careersStats } from "@/config/careers";
import { homepageImages } from "@/config/homepage";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { IconArrowRight } from "@/lib/icons";
import { Link } from "@/i18n/navigation";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function HomeCareers() {
  const t = useTranslations("home.careers");
  const tCommon = useTranslations("common");
  const messages = useMessages();
  const careerStatLabels = (messages as { home: { careerStatLabels: Record<string, string> } }).home.careerStatLabels;
  const prefersReducedMotion = useReducedMotion();
  const featuredJobs = allJobs.slice(0, 4);

  return (
    <section
      id="careers"
      aria-labelledby="careers-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <div className="grid items-center gap-20 lg:grid-cols-2 lg:gap-28">
          <ScrollReveal direction="right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={homepageImages.careers}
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
              <SectionHeading id="careers-heading">{t("title")}</SectionHeading>
              <Lead className="mt-8 max-w-prose">{t("description")}</Lead>
            </ScrollReveal>

            <StaggerReveal className="mt-12 grid grid-cols-2 gap-8">
              {careersStats.slice(0, 2).map((stat) => (
                <StaggerItem key={stat.label}>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="block text-3xl font-medium tracking-tight text-foreground"
                  />
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                    {careerStatLabels[stat.label] ?? stat.label}
                  </p>
                </StaggerItem>
              ))}
            </StaggerReveal>

            <StaggerReveal className="mt-12 space-y-4">
              {featuredJobs.map((job) => (
                <StaggerItem key={job.slug}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Link
                      href={`/careers/${job.slug}`}
                      className="group premium-card flex items-center justify-between gap-4 rounded-xl px-6 py-5"
                    >
                      <div>
                        <p className="font-medium text-foreground transition-colors group-hover:text-accent">
                          {job.title}
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {job.departmentLabel} · {job.location}, {job.country}
                        </p>
                      </div>
                      <IconArrowRight className="shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerReveal>

            <ScrollReveal className="mt-12">
              <ButtonLink href="/careers" size="lg">
                {tCommon("viewOpenPositions")}
              </ButtonLink>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
