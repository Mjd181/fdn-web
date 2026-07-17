"use client";

import { useTranslations } from "next-intl";
import { competitiveAdvantages } from "@/config/corporate";
import { industryImages } from "@/config/assets";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const advantageImages: Record<string, string> = {
  "long-term-partnerships": industryImages.oilGas,
  "reliable-delivery": industryImages.operations,
  "local-global": industryImages.energy,
  "agile-responsive": industryImages.training,
};

export default function CompetitiveAdvantages() {
  const t = useTranslations("home.competitiveAdvantages");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="competitive-advantages"
      aria-labelledby="competitive-advantages-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-20 max-w-3xl text-center">
          <Eyebrow className="text-center">{t("eyebrow")}</Eyebrow>
          <SectionHeading id="competitive-advantages-heading">{t("title")}</SectionHeading>
          <Lead className="mx-auto mt-8 max-w-2xl">{t("description")}</Lead>
        </ScrollReveal>

        <StaggerReveal className="grid gap-6 md:grid-cols-2">
          {competitiveAdvantages.map((item, index) => (
            <StaggerItem key={item.id}>
              <motion.article
                className="group relative overflow-hidden rounded-2xl border border-border bg-background"
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={advantageImages[item.id] ?? industryImages.energy}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"
                  />
                </div>
                <div className="relative -mt-10 px-8 pb-10">
                  <span
                    aria-hidden
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-background text-xs font-medium text-accent shadow-sm"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-xl font-medium text-foreground">
                    {t(`items.${item.id}.title`)}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {t(`items.${item.id}.description`)}
                  </p>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
