"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Office } from "@/config/contact";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import { useState } from "react";

type OfficesDirectoryProps = {
  offices: Office[];
};

export default function OfficesDirectory({ offices }: OfficesDirectoryProps) {
  const t = useTranslations("contactUi.offices.directory");
  const [filter, setFilter] = useState<"all" | Office["category"]>("all");

  const categoryLabels = {
    hq: t("categories.hq"),
    regional: t("categories.regional"),
    international: t("categories.international"),
  } as const;

  const filtered =
    filter === "all" ? offices : offices.filter((o) => o.category === filter);

  const grouped = (["hq", "regional", "international"] as const).map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    items: filtered.filter((o) => o.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <Section id="offices" aria-labelledby="offices-heading">
      <ScrollReveal className="mb-8 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="offices-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <ScrollReveal className="mb-10 flex flex-wrap gap-2">
        {(["all", "hq", "regional", "international"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-normal",
              filter === cat
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-muted hover:text-foreground",
            )}
          >
            {cat === "all" ? t("allOffices") : categoryLabels[cat]}
          </button>
        ))}
      </ScrollReveal>

      {grouped.map((group) => (
        <div key={group.category} className="mb-12 last:mb-0">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-accent">
            {group.label}
          </h3>
          <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((office) => (
              <StaggerItem key={office.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-md">
                  <div className="border-b border-border p-6">
                    <h4 className="text-base font-semibold text-foreground group-hover:text-accent">
                      {office.name}
                    </h4>
                    <BodyText className="mt-1 text-sm">
                      {office.city}, {office.country}
                    </BodyText>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <BodyText className="text-sm">{office.address}</BodyText>
                    <div className="mt-4 space-y-1">
                      <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="block text-sm text-accent">
                        {office.phone}
                      </a>
                      <a href={`mailto:${office.email}`} className="block text-sm text-muted hover:text-foreground">
                        {office.email}
                      </a>
                    </div>
                    <div className="mt-auto pt-4">
                      <ButtonLink href={`/offices/${office.slug}`} variant="secondary" size="sm">
                        {t("viewOffice")}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      ))}
    </Section>
  );
}
