"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { getLocalizedAbout } from "@/lib/i18n/localized-about";
import { IconArrowRight } from "@/lib/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

type VisionMissionPreviewProps = {
  showLinks?: boolean;
};

export default function VisionMissionPreview({
  showLinks = true,
}: VisionMissionPreviewProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("content.about.ui");
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const about = getLocalizedAbout(locale);
  const prefersReducedMotion = useReducedMotion();

  const cards = [
    {
      type: tNav("vision"),
      href: "/vision",
      headline: about.vision.headline,
      description: about.vision.description,
    },
    {
      type: tNav("mission"),
      href: "/mission",
      headline: about.mission.headline,
      description: about.mission.description,
    },
  ] as const;

  return (
    <Section id="vision-mission" aria-labelledby="vision-mission-heading">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("visionMissionEyebrow")}</Eyebrow>
        <SectionHeading id="vision-mission-heading">
          {t("visionMissionTitle")}
        </SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-8 lg:grid-cols-2">
        {cards.map((card) => (
          <StaggerItem key={card.href}>
            <motion.article
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <Card
                variant="elevated"
                padding="lg"
                className="group relative h-full overflow-hidden"
              >
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/5 transition-transform duration-700 group-hover:scale-150"
                />
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {card.type}
                </p>
                <CardTitle className="mt-4 text-2xl">{card.headline}</CardTitle>
                <BodyText className="mt-4">{card.description}</BodyText>
                {showLinks && (
                  <ButtonLink
                    href={card.href}
                    variant="ghost"
                    size="sm"
                    className="mt-6 inline-flex items-center gap-2 p-0 hover:text-accent"
                  >
                    {tCommon("learnMore")}
                    <IconArrowRight />
                  </ButtonLink>
                )}
              </Card>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
