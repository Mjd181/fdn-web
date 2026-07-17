"use client";

import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { BusinessHour } from "@/config/contact";
import { useTranslations } from "next-intl";

type BusinessHoursProps = {
  hours: BusinessHour[];
  title?: string;
};

export default function BusinessHours({
  hours,
  title,
}: BusinessHoursProps) {
  const t = useTranslations("contactUi.hours");

  return (
    <Section aria-labelledby="business-hours-heading" spacing="compact">
      <ScrollReveal className="mb-8 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="business-hours-heading">{title ?? t("defaultTitle")}</SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="mx-auto max-w-lg">
        {hours.map((item) => (
          <StaggerItem key={item.day}>
            <div className="flex items-center justify-between border-b border-border py-4 last:border-0">
              <span className="text-sm font-medium text-foreground">{item.day}</span>
              <BodyText className="text-sm">{item.hours}</BodyText>
            </div>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
