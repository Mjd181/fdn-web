"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

const categoryColors: Record<string, string> = {
  "Quality Management": "text-accent",
  "Cyber Security": "text-red-400",
  Environmental: "text-green-400",
  Compliance: "text-purple-400",
  "Health & Safety": "text-orange-400",
  Training: "text-yellow-400",
  Quality: "text-cyan-400",
};

export default function CertificationsGrid() {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about.ui");
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section aria-labelledby="certifications-heading">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{about.certifications.eyebrow}</Eyebrow>
        <SectionHeading id="certifications-heading">
          {about.certifications.title}
        </SectionHeading>
        <BodyText className="mt-4">{t("certificationsIntro")}</BodyText>
      </ScrollReveal>

      <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {about.certifications.items.map((cert) => (
          <StaggerItem key={cert.id}>
            <motion.article
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 hover:shadow-lg"
            >
              <div
                aria-hidden
                className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/5 transition-transform duration-700 group-hover:scale-150"
              />
              <span
                className={`relative text-xs font-semibold uppercase tracking-wider ${categoryColors[cert.category] ?? "text-accent"}`}
              >
                {cert.category}
              </span>
              <CardTitle className="relative mt-4">{cert.title}</CardTitle>
              <BodyText className="relative mt-3 flex-1">{cert.description}</BodyText>
              <div className="relative mt-6 border-t border-border pt-4">
                <p className="text-xs text-muted">{cert.issuer}</p>
                <time
                  dateTime={cert.year}
                  className="mt-1 block text-sm font-semibold text-accent"
                >
                  {t("since", { year: cert.year })}
                </time>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
