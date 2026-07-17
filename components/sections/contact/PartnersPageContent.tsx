"use client";

import ContactSubnav from "@/components/layout/ContactSubnav";
import PageHero from "@/components/sections/about/PageHero";
import {
  contactImages,
  getPartnersByCategory,
  partnerBenefits,
} from "@/config/contact";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useMemo, useState } from "react";

const categoryIds = ["strategic", "technology", "government", "academic"] as const;
type CategoryId = (typeof categoryIds)[number];

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

function PartnerApplicationForm() {
  const t = useTranslations("forms.partner");
  const tCommon = useTranslations("forms.common");
  const tCategories = useTranslations("contactUi.partners.categories");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ company: "", contact: "", email: "", type: "", message: "" });

  if (submitted) {
    return (
      <div className="rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center">
        <p className="text-lg font-semibold text-foreground">{t("successTitle")}</p>
        <BodyText className="mt-2">{t("successDescription")}</BodyText>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <div>
        <label htmlFor="partner-company" className={labelClass}>
          {t("companyName")}
        </label>
        <input
          id="partner-company"
          required
          className={inputClass}
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="partner-contact" className={labelClass}>
          {t("contactName")}
        </label>
        <input
          id="partner-contact"
          required
          className={inputClass}
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="partner-email" className={labelClass}>
          {t("email")}
        </label>
        <input
          id="partner-email"
          type="email"
          required
          className={inputClass}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="partner-type" className={labelClass}>
          {t("partnershipType")}
        </label>
        <select
          id="partner-type"
          required
          className={inputClass}
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="">{tCommon("select")}</option>
          {categoryIds.map((id) => (
            <option key={id} value={id}>
              {tCategories(id)}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="partner-message" className={labelClass}>
          {t("aboutOrganization")}
        </label>
        <textarea
          id="partner-message"
          rows={4}
          className={cn(inputClass, "h-auto py-3")}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
        >
          {t("submit")}
        </button>
      </div>
    </form>
  );
}

export default function PartnersPageContent() {
  const t = useTranslations("contactUi.partners");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("strategic");

  const categories = useMemo(
    () =>
      categoryIds.map((id) => ({
        id,
        label: t(`categories.${id}`),
      })),
    [t],
  );

  const filtered = getPartnersByCategory(activeCategory);

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={contactImages.partners}
        imageAlt={t("imageAlt")}
        fullHeight
      >
        <ButtonLink href="#apply" size="lg">
          {t("becomePartner")}
        </ButtonLink>
      </PageHero>

      <ContactSubnav />

      <Section id="partners" aria-labelledby="partners-heading">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("partnersEyebrow")}</Eyebrow>
          <SectionHeading id="partners-heading">{t("partnersTitle")}</SectionHeading>
        </ScrollReveal>

        <ScrollReveal className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-normal",
                activeCategory === cat.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-muted hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </ScrollReveal>

        <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((partner) => (
            <StaggerItem key={partner.id}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-md">
                <div className="relative mb-4 h-12 w-12 overflow-hidden rounded-xl bg-background">
                  <Image src={partner.logo} alt={partner.name} fill className="object-cover" sizes="48px" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{partner.name}</h3>
                <BodyText className="mt-2 flex-1 text-sm">{partner.description}</BodyText>
              </article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>

      <Section aria-labelledby="benefits-heading" variant="surface">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("benefitsEyebrow")}</Eyebrow>
          <SectionHeading id="benefits-heading">{t("benefitsTitle")}</SectionHeading>
        </ScrollReveal>
        <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partnerBenefits.map((benefit) => (
            <StaggerItem key={benefit.title}>
              <div className="rounded-2xl border border-border bg-background p-6">
                <h3 className="text-base font-semibold text-foreground">{benefit.title}</h3>
                <BodyText className="mt-2 text-sm">{benefit.description}</BodyText>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>

      <Section id="apply" aria-labelledby="apply-heading">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("applyEyebrow")}</Eyebrow>
          <SectionHeading id="apply-heading">{t("applyTitle")}</SectionHeading>
          <BodyText className="mt-4">{t("applyDescription")}</BodyText>
        </ScrollReveal>
        <ScrollReveal>
          <PartnerApplicationForm />
        </ScrollReveal>
      </Section>
    </>
  );
}
