"use client";

import ContactSubnav from "@/components/layout/ContactSubnav";
import PageHero from "@/components/sections/about/PageHero";
import {
  contactImages,
  investmentOpportunities,
  investorDocuments,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import { useState } from "react";

const investorEmail = "investors@fdn.org";

const statItems = [
  { key: "countries", value: "45+" },
  { key: "employees", value: "12,000+" },
  { key: "projects", value: "500+" },
  { key: "revenue", value: "18% YoY" },
] as const;

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

function InvestorContactForm() {
  const t = useTranslations("forms.investor");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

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
        <label htmlFor="inv-name" className={labelClass}>
          {t("fullName")}
        </label>
        <input
          id="inv-name"
          required
          className={inputClass}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="inv-email" className={labelClass}>
          {t("email")}
        </label>
        <input
          id="inv-email"
          type="email"
          required
          className={inputClass}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="inv-company" className={labelClass}>
          {t("institution")}
        </label>
        <input
          id="inv-company"
          className={inputClass}
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="inv-message" className={labelClass}>
          {t("message")}
        </label>
        <textarea
          id="inv-message"
          required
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

export default function InvestorsPageContent() {
  const t = useTranslations("contactUi.investors");

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={contactImages.investors}
        imageAlt={t("imageAlt")}
        fullHeight
      >
        <ButtonLink href="#downloads" size="lg">
          {t("viewDocuments")}
        </ButtonLink>
      </PageHero>

      <ContactSubnav />

      <Section aria-labelledby="overview-heading">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("overviewEyebrow")}</Eyebrow>
          <SectionHeading id="overview-heading">{t("overviewTitle")}</SectionHeading>
        </ScrollReveal>
        <ScrollReveal>
          <div className="grid gap-8 lg:grid-cols-2">
            <BodyText>{t("overviewText", { legalName: siteConfig.legalName })}</BodyText>
            <div className="grid grid-cols-2 gap-4">
              {statItems.map((stat) => (
                <div key={stat.key} className="rounded-2xl border border-border bg-surface p-4 text-center">
                  <p className="text-2xl font-bold text-accent">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted">{t(`stats.${stat.key}`)}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Section>

      <Section aria-labelledby="opportunities-heading" variant="surface">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("opportunitiesEyebrow")}</Eyebrow>
          <SectionHeading id="opportunities-heading">{t("opportunitiesTitle")}</SectionHeading>
        </ScrollReveal>
        <StaggerReveal className="grid gap-6 sm:grid-cols-2">
          {investmentOpportunities.map((opp) => (
            <StaggerItem key={opp.id}>
              <article className="rounded-2xl border border-border bg-background p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">{opp.sector}</span>
                <h3 className="mt-2 text-base font-semibold text-foreground">{opp.title}</h3>
                <BodyText className="mt-2 text-sm">{opp.description}</BodyText>
              </article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>

      <Section id="downloads" aria-labelledby="downloads-heading">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("downloadsEyebrow")}</Eyebrow>
          <SectionHeading id="downloads-heading">{t("downloadsTitle")}</SectionHeading>
          <BodyText className="mt-4">{t("downloadsNote")}</BodyText>
        </ScrollReveal>
        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-6 py-4 font-semibold text-foreground">{t("table.document")}</th>
                  <th className="hidden px-6 py-4 font-semibold text-foreground sm:table-cell">
                    {t("table.type")}
                  </th>
                  <th className="hidden px-6 py-4 font-semibold text-foreground md:table-cell">
                    {t("table.year")}
                  </th>
                  <th className="px-6 py-4 font-semibold text-foreground">{t("table.size")}</th>
                  <th className="px-6 py-4 font-semibold text-foreground">
                    <span className="sr-only">{t("table.download")}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {investorDocuments.map((doc) => (
                  <tr key={doc.id} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 font-medium text-foreground">{doc.title}</td>
                    <td className="hidden px-6 py-4 text-muted sm:table-cell">{doc.type}</td>
                    <td className="hidden px-6 py-4 text-muted md:table-cell">{doc.year}</td>
                    <td className="px-6 py-4 text-muted">{doc.size}</td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        className="text-sm font-medium text-accent transition-colors hover:text-accent/80"
                        aria-label={t("table.downloadAriaLabel", { title: doc.title })}
                      >
                        {t("table.download")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Section>

      <Section aria-labelledby="investor-contact-heading" variant="surface">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("contactEyebrow")}</Eyebrow>
          <SectionHeading id="investor-contact-heading">{t("contactTitle")}</SectionHeading>
          <BodyText className="mt-4">
            {t.rich("contactDescription", {
              email: () => (
                <a href={`mailto:${investorEmail}`} className="text-accent">
                  {investorEmail}
                </a>
              ),
            })}
          </BodyText>
        </ScrollReveal>
        <ScrollReveal>
          <InvestorContactForm />
        </ScrollReveal>
      </Section>
    </>
  );
}
