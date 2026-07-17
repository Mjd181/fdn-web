"use client";

import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { IconArrowRight } from "@/lib/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "next-intl";
import Link from "next/link";

export default function ExploreCorporate() {
  const locale = useLocale() as Locale;
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="explore" aria-labelledby="explore-heading">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{about.explore.eyebrow}</Eyebrow>
        <SectionHeading id="explore-heading">
          {about.explore.title}
        </SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.explore.links.map((link) => (
          <StaggerItem key={link.href}>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href={link.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 hover:bg-surface-elevated"
              >
                <CardTitle className="flex items-center justify-between gap-2">
                  {link.label}
                  <IconArrowRight className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                </CardTitle>
                <BodyText className="mt-2 flex-1">{link.description}</BodyText>
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
