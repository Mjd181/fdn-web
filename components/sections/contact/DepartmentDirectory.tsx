"use client";

import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Department } from "@/config/contact";
import { useTranslations } from "next-intl";

type DepartmentDirectoryProps = {
  departments: Department[];
};

export default function DepartmentDirectory({ departments }: DepartmentDirectoryProps) {
  const t = useTranslations("contactUi.departments");

  return (
    <Section id="departments" aria-labelledby="departments-heading">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="departments-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <StaggerItem key={dept.id}>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-md">
              <h3 className="text-base font-semibold text-foreground">{dept.name}</h3>
              <BodyText className="mt-2 flex-1 text-sm">{dept.description}</BodyText>
              <div className="mt-4 space-y-1 border-t border-border pt-4">
                <p className="text-xs text-muted">{t("head", { name: dept.head })}</p>
                <a
                  href={`mailto:${dept.email}`}
                  className="block text-sm text-accent transition-colors hover:text-accent/80"
                >
                  {dept.email}
                </a>
                <a
                  href={`tel:${dept.phone.replace(/\s/g, "")}`}
                  className="block text-sm text-muted transition-colors hover:text-foreground"
                >
                  {dept.phone}
                </a>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  );
}
