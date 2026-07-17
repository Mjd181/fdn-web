"use client";

import { useTranslations } from "next-intl";
import {
  futureRoadmap,
  futureRoadmapDetail,
  futureRoadmapIntro,
  futureRoadmapQuote,
} from "@/config/corporate";
import { homepageImages } from "@/config/homepage";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead, BodyText } from "@/components/ui/Typography";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function FutureRoadmap() {
  const t = useTranslations("home.roadmap");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="relative overflow-hidden bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="absolute inset-0 opacity-20" aria-hidden>
        <Image
          src={homepageImages.roadmap}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mx-auto mb-20 max-w-3xl text-center">
          <Eyebrow className="text-center">{t("eyebrow")}</Eyebrow>
          <SectionHeading id="roadmap-heading">{t("title")}</SectionHeading>
          <Lead className="mx-auto mt-8 max-w-2xl">{futureRoadmapIntro}</Lead>
          <BodyText className="mx-auto mt-6 max-w-2xl">{futureRoadmapDetail}</BodyText>
        </ScrollReveal>

        <div className="relative mx-auto max-w-3xl">
          <div aria-hidden className="absolute left-4 top-0 hidden h-full w-px bg-border md:block" />

          <ol className="space-y-12" aria-label="Future roadmap">
            {futureRoadmap.map((item, index) => (
              <ScrollReveal key={item.year} delay={index * 0.08}>
                <motion.li
                  className="relative md:pl-12"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <span
                    aria-hidden
                    className="absolute left-2.5 top-1.5 hidden h-3 w-3 rounded-full border-2 border-accent bg-background md:block"
                  />
                  <time dateTime={item.year.replace("+", "")} className="text-sm font-medium tracking-wider text-accent">
                    {item.year}
                  </time>
                  <h3 className="mt-1 text-xl font-medium text-foreground">{item.title}</h3>
                  <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </motion.li>
              </ScrollReveal>
            ))}
          </ol>
        </div>

        <ScrollReveal className="mx-auto mt-20 max-w-3xl text-center">
          <blockquote className="border-l-2 border-accent pl-6 text-left text-lg italic leading-relaxed text-muted md:text-center md:border-l-0 md:pl-0">
            &ldquo;{futureRoadmapQuote}&rdquo;
          </blockquote>
        </ScrollReveal>
      </div>
    </section>
  );
}
