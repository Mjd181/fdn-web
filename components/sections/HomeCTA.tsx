"use client";

import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { homepageImages } from "@/config/homepage";
import { defaultTransition, fadeUp } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function HomeCTA() {
  const t = useTranslations("home.contact");
  const tSite = useTranslations("site");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl border border-border shadow-lg">
            <div className="absolute inset-0">
              <Image
                src={homepageImages.contact}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
                loading="lazy"
                aria-hidden
              />
              <div className="absolute inset-0 bg-background/92" aria-hidden />
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={defaultTransition}
              className="relative px-8 py-20 sm:px-16 sm:py-28 lg:px-24"
            >
              <div className="max-w-xl">
                <Eyebrow>{t("eyebrow")}</Eyebrow>
                <span aria-hidden className="accent-line" />
                <SectionHeading id="contact-heading" className="mt-8">
                  {t("title")}
                </SectionHeading>
                <Lead className="mt-8 max-w-prose">{t("description")}</Lead>

                <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                  <ButtonLink href={`mailto:${tSite("email")}`} external size="lg">
                    {t("cta")}
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="secondary" size="lg">
                    {t("profile")}
                  </ButtonLink>
                </div>
              </div>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
