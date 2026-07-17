"use client";

import { ParallaxImage, ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, Lead } from "@/components/ui/Typography";
import { aboutImages } from "@/config/about";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { defaultTransition } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-accent/5 blur-3xl"
          style={{
            width: `${300 + i * 100}px`,
            height: `${300 + i * 100}px`,
            left: `${10 + i * 30}%`,
            top: `${20 + i * 15}%`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 12 + i * 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function ChairmanMessageSection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about");
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      aria-labelledby="chairman-message-heading"
      containerSize={false}
      className="relative overflow-hidden"
    >
      <AnimatedBackground />

      <div className="relative mx-auto max-w-7xl px-container-x">
        <div className="grid items-start gap-16 lg:grid-cols-5 lg:gap-20">
          <ScrollReveal direction="right" className="lg:col-span-2">
            <ParallaxImage className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={aboutImages.chairman}
                alt={t("images.chairman", {
                  name: about.chairman.name,
                  title: about.chairman.title,
                })}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xl font-bold text-white">{about.chairman.name}</p>
                <p className="text-sm text-white/70">{about.chairman.title}</p>
              </div>
            </ParallaxImage>
          </ScrollReveal>

          <div className="lg:col-span-3">
            <ScrollReveal>
              <Eyebrow>{t("ui.chairmanEyebrow")}</Eyebrow>
              <h2
                id="chairman-message-heading"
                className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                {about.chairman.greeting}
              </h2>
            </ScrollReveal>

            <div className="relative mt-10 space-y-6">
              <div
                aria-hidden
                className="absolute -left-6 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-border to-transparent lg:block"
              />

              {about.chairman.paragraphs.map((paragraph, index) => (
                <ScrollReveal key={paragraph.slice(0, 30)} delay={index * 0.1}>
                  <Lead className="text-foreground/90">{paragraph}</Lead>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.4}>
              <div className="mt-12 border-t border-border pt-8">
                <BodyText>{about.chairman.closing}</BodyText>
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...defaultTransition, delay: 0.2 }}
                  className="mt-6"
                >
                  <p className="font-serif text-2xl italic text-foreground">
                    {about.chairman.signature}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {about.chairman.signatureTitle}
                  </p>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
