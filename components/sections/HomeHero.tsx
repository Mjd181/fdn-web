"use client";

import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconArrowDown } from "@/lib/icons";
import { heroAssets } from "@/config/assets";
import { defaultTransition, ease, fadeUp } from "@/lib/motion";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HomeHero() {
  const t = useTranslations("home.hero");
  const tSite = useTranslations("site");
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-background"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={prefersReducedMotion ? undefined : { y: backgroundY }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroAssets.poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={heroAssets.video} type="video/mp4" />
        </video>
        <div className="hero-vignette absolute inset-0 bg-background/55" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20"
          aria-hidden
        />
      </motion.div>

      <motion.div
        className="relative mx-auto w-full max-w-7xl px-container-x pb-24 pt-40 lg:pb-32 lg:pt-52"
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        variants={fadeUp}
        transition={{ ...defaultTransition, delay: 0.15 }}
      >
        <p className="text-eyebrow uppercase tracking-[0.28em] text-accent">
          {tSite("tagline")}
        </p>
        <span aria-hidden className="accent-line mt-6" />

        <h1 className="display-heading mt-8 max-w-4xl text-5xl text-foreground sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
          {tSite("slogan")}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-[1.85] text-muted sm:text-xl">
          {tSite("description")}
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:gap-5">
          <ButtonLink href="/services" size="lg">
            {t("ctaServices")}
          </ButtonLink>
          <ButtonLink href="/#industries" variant="secondary" size="lg">
            {t("ctaIndustries")}
          </ButtonLink>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label={t("scroll")}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-accent"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8, ease }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em]">{t("scroll")}</span>
        <IconArrowDown className="animate-scroll-indicator" />
      </motion.a>
    </section>
  );
}
