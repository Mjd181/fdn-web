"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import {
  rfpBudgetRanges,
  rfpIndustries,
} from "@/config/contact";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";

type FormData = {
  companyName: string;
  companySize: string;
  website: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  projectTitle: string;
  projectDescription: string;
  industry: string;
  budget: string;
  timeline: string;
  attachments: File[];
  preferredContact: "email" | "phone" | "whatsapp";
};

const initialFormData: FormData = {
  companyName: "",
  companySize: "",
  website: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  projectTitle: "",
  projectDescription: "",
  industry: "",
  budget: "",
  timeline: "",
  attachments: [],
  preferredContact: "email",
};

const companySizes = ["1–50", "51–200", "201–1000", "1000+"];

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const labelClass = "mb-1.5 block text-sm font-medium text-foreground";
const selectClass = inputClass;

export default function RFPForm() {
  const t = useTranslations("forms.rfp");
  const tCommon = useTranslations("forms.common");
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const STEPS = useMemo(
    () => [
      t("steps.company"),
      t("steps.project"),
      t("steps.budgetTimeline"),
      t("steps.attachments"),
      t("steps.contact"),
      t("steps.review"),
    ],
    [t],
  );

  const update = useCallback(<K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  }, []);

  const validateStep = (s: number): boolean => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!form.companyName.trim()) e.companyName = tCommon("required");
      if (!form.contactName.trim()) e.contactName = tCommon("required");
      if (!form.contactEmail.trim() || !/\S+@\S+\.\S+/.test(form.contactEmail))
        e.contactEmail = tCommon("validEmailRequired");
    }
    if (s === 1) {
      if (!form.projectTitle.trim()) e.projectTitle = tCommon("required");
      if (!form.projectDescription.trim()) e.projectDescription = tCommon("required");
      if (!form.industry) e.industry = tCommon("required");
    }
    if (s === 2) {
      if (!form.budget) e.budget = tCommon("required");
      if (!form.timeline.trim()) e.timeline = tCommon("required");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = () => {
    if (validateStep(step)) setSubmitted(true);
  };

  if (submitted) {
    return (
      <Section containerSize="md" aria-live="polite">
        <ScrollReveal className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-2xl text-accent">
            ✓
          </div>
          <SectionHeading>{t("successTitle")}</SectionHeading>
          <BodyText className="mx-auto mt-4 max-w-md">
            {t("successDescription", { name: form.contactName })}
          </BodyText>
          <div className="mt-8 flex justify-center gap-4">
            <ButtonLink href="/contact">{tCommon("backToContact")}</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              {tCommon("returnHome")}
            </ButtonLink>
          </div>
        </ScrollReveal>
      </Section>
    );
  }

  return (
    <Section containerSize="md" aria-labelledby="rfp-form-heading">
      <ScrollReveal className="mb-8">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="rfp-form-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <div
        className="mb-8"
        role="progressbar"
        aria-valuenow={step + 1}
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-label={tCommon("formProgress")}
      >
        <div className="flex items-center justify-between text-xs text-muted">
          <span>{tCommon("stepOf", { current: step + 1, total: STEPS.length })}</span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
          <motion.div
            className="h-full bg-accent"
            animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            transition={defaultTransition}
          />
        </div>
        <ol className="mt-4 hidden gap-2 sm:flex" role="list">
          {STEPS.map((s, i) => (
            <li
              key={s}
              className={cn(
                "flex-1 rounded-lg px-2 py-1.5 text-center text-xs font-medium",
                i <= step ? "bg-accent/10 text-accent" : "bg-surface text-muted",
              )}
            >
              {s}
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, x: -20 }}
          transition={defaultTransition}
        >
          {step === 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="companyName" className={labelClass}>
                  {t("fields.companyName")}
                </label>
                <input
                  id="companyName"
                  className={inputClass}
                  value={form.companyName}
                  onChange={(e) => update("companyName", e.target.value)}
                  aria-invalid={!!errors.companyName}
                />
                {errors.companyName && <p className="mt-1 text-xs text-red-500">{errors.companyName}</p>}
              </div>
              <div>
                <label htmlFor="companySize" className={labelClass}>
                  {t("fields.companySize")}
                </label>
                <select
                  id="companySize"
                  className={selectClass}
                  value={form.companySize}
                  onChange={(e) => update("companySize", e.target.value)}
                >
                  <option value="">{tCommon("select")}</option>
                  {companySizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="website" className={labelClass}>
                  {t("fields.website")}
                </label>
                <input
                  id="website"
                  type="url"
                  className={inputClass}
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="contactName" className={labelClass}>
                  {t("fields.contactName")}
                </label>
                <input
                  id="contactName"
                  className={inputClass}
                  value={form.contactName}
                  onChange={(e) => update("contactName", e.target.value)}
                  aria-invalid={!!errors.contactName}
                />
                {errors.contactName && <p className="mt-1 text-xs text-red-500">{errors.contactName}</p>}
              </div>
              <div>
                <label htmlFor="contactEmail" className={labelClass}>
                  {t("fields.email")}
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  className={inputClass}
                  value={form.contactEmail}
                  onChange={(e) => update("contactEmail", e.target.value)}
                  aria-invalid={!!errors.contactEmail}
                />
                {errors.contactEmail && <p className="mt-1 text-xs text-red-500">{errors.contactEmail}</p>}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4">
              <div>
                <label htmlFor="projectTitle" className={labelClass}>
                  {t("fields.projectTitle")}
                </label>
                <input
                  id="projectTitle"
                  className={inputClass}
                  value={form.projectTitle}
                  onChange={(e) => update("projectTitle", e.target.value)}
                  aria-invalid={!!errors.projectTitle}
                />
                {errors.projectTitle && <p className="mt-1 text-xs text-red-500">{errors.projectTitle}</p>}
              </div>
              <div>
                <label htmlFor="industry" className={labelClass}>
                  {t("fields.industry")}
                </label>
                <select
                  id="industry"
                  className={selectClass}
                  value={form.industry}
                  onChange={(e) => update("industry", e.target.value)}
                  aria-invalid={!!errors.industry}
                >
                  <option value="">{t("fields.selectIndustry")}</option>
                  {rfpIndustries.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
                {errors.industry && <p className="mt-1 text-xs text-red-500">{errors.industry}</p>}
              </div>
              <div>
                <label htmlFor="projectDescription" className={labelClass}>
                  {t("fields.projectDescription")}
                </label>
                <textarea
                  id="projectDescription"
                  rows={5}
                  className={cn(inputClass, "h-auto py-3")}
                  value={form.projectDescription}
                  onChange={(e) => update("projectDescription", e.target.value)}
                  aria-invalid={!!errors.projectDescription}
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-red-500">{errors.projectDescription}</p>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="budget" className={labelClass}>
                  {t("fields.budgetRange")}
                </label>
                <select
                  id="budget"
                  className={selectClass}
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  aria-invalid={!!errors.budget}
                >
                  <option value="">{t("fields.selectBudget")}</option>
                  {rfpBudgetRanges.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
                {errors.budget && <p className="mt-1 text-xs text-red-500">{errors.budget}</p>}
              </div>
              <div>
                <label htmlFor="timeline" className={labelClass}>
                  {t("fields.timeline")}
                </label>
                <input
                  id="timeline"
                  className={inputClass}
                  placeholder={t("fields.timelinePlaceholder")}
                  value={form.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  aria-invalid={!!errors.timeline}
                />
                {errors.timeline && <p className="mt-1 text-xs text-red-500">{errors.timeline}</p>}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <label htmlFor="attachments" className={labelClass}>
                {t("fields.attachments")}
              </label>
              <input
                id="attachments"
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                className="w-full rounded-xl border border-dashed border-border bg-surface px-4 py-8 text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:text-sm file:font-semibold file:text-accent-foreground"
                onChange={(e) => update("attachments", Array.from(e.target.files ?? []))}
              />
              <BodyText className="mt-2 text-xs">{t("fields.attachmentsHint")}</BodyText>
              {form.attachments.length > 0 && (
                <ul className="mt-3 space-y-1" role="list">
                  {form.attachments.map((f) => (
                    <li key={f.name} className="text-sm text-foreground">
                      {f.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-4">
              <div>
                <label htmlFor="contactPhone" className={labelClass}>
                  {t("fields.phoneNumber")}
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  className={inputClass}
                  value={form.contactPhone}
                  onChange={(e) => update("contactPhone", e.target.value)}
                />
              </div>
              <fieldset>
                <legend className={labelClass}>{t("fields.preferredContact")}</legend>
                <div className="mt-2 flex flex-wrap gap-3">
                  {(["email", "phone", "whatsapp"] as const).map((method) => (
                    <label
                      key={method}
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm has-[:checked]:border-accent has-[:checked]:bg-accent/5"
                    >
                      <input
                        type="radio"
                        name="preferredContact"
                        value={method}
                        checked={form.preferredContact === method}
                        onChange={() => update("preferredContact", method)}
                        className="accent-accent"
                      />
                      {t(`fields.${method}`)}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 5 && (
            <dl className="space-y-3 rounded-2xl border border-border bg-surface p-6 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.company")}</dt>
                <dd className="font-medium">{form.companyName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.contact")}</dt>
                <dd className="font-medium">{form.contactName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.email")}</dt>
                <dd className="font-medium">{form.contactEmail}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.project")}</dt>
                <dd className="font-medium">{form.projectTitle}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.industry")}</dt>
                <dd className="font-medium">{form.industry}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.budget")}</dt>
                <dd className="font-medium">{form.budget}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.timeline")}</dt>
                <dd className="font-medium">{form.timeline}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.preferredContact")}</dt>
                <dd className="font-medium">{t(`fields.${form.preferredContact}`)}</dd>
              </div>
            </dl>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={prev}
          disabled={step === 0}
          className="rounded-full px-6 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-foreground disabled:opacity-40"
        >
          {tCommon("back")}
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            {tCommon("continue")}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            {t("submit")}
          </button>
        )}
      </div>
    </Section>
  );
}
