"use client";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DisplayHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { siteConfig } from "@/config/site";
import { defaultTransition, fadeUp } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

type ServiceHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  video?: string;
  imageAlt: string;
  breadcrumbs: { name: string; path: string }[];
};

export default function ServiceHero({
  eyebrow,
  title,
  description,
  image,
  video,
  imageAlt,
  breadcrumbs,
}: ServiceHeroProps) {
  const t = useTranslations("servicesUi.hero");
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="service-hero-heading"
      className="relative flex min-h-[75vh] items-end overflow-hidden bg-background"
    >
      <motion.div
        className="absolute inset-0"
        style={prefersReducedMotion ? undefined : { y: imageY }}
      >
        {video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={image}
            className="h-full w-full object-cover"
            aria-label={imageAlt}
          >
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
      </motion.div>

      <div aria-hidden className="hero-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-container-x pb-20 pt-36 sm:pb-28 sm:pt-44">
        <ScrollReveal>
          <Breadcrumbs items={breadcrumbs} light />
          <Eyebrow>{eyebrow}</Eyebrow>
          <span aria-hidden className="accent-line" />
          <DisplayHeading id="service-hero-heading" className="mt-8 max-w-4xl">
            {title}
          </DisplayHeading>
          <Lead className="mt-8 max-w-2xl">{description}</Lead>
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.4 }}
            className="mt-12 flex flex-col gap-4 sm:flex-row"
          >
            <ButtonLink href={`mailto:${siteConfig.email}`} external size="lg">
              {t("requestConsultation")}
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="lg">
              {t("allServices")}
            </ButtonLink>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
