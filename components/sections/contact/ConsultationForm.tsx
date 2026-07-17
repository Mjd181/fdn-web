"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import {
  consultationServices,
  meetingLocations,
  meetingTypes,
} from "@/config/contact";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  meetingType: string;
  preferredDate: string;
  preferredTime: string;
  meetingLocation: string;
  notes: string;
};

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  meetingType: "",
  preferredDate: "",
  preferredTime: "",
  meetingLocation: "",
  notes: "",
};

const preferredTimes = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

export default function ConsultationForm() {
  const t = useTranslations("forms.consultation");
  const tCommon = useTranslations("forms.common");
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const STEPS = useMemo(
    () => [t("steps.service"), t("steps.meeting"), t("steps.schedule"), t("steps.review")],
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
      if (!form.name.trim()) e.name = tCommon("required");
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = tCommon("validEmailRequired");
      if (!form.service) e.service = tCommon("required");
    }
    if (s === 1) {
      if (!form.meetingType) e.meetingType = tCommon("required");
      if (!form.meetingLocation) e.meetingLocation = tCommon("required");
    }
    if (s === 2) {
      if (!form.preferredDate) e.preferredDate = tCommon("required");
      if (!form.preferredTime) e.preferredTime = tCommon("required");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  if (submitted) {
    return (
      <Section containerSize="md" aria-live="polite">
        <ScrollReveal className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-2xl text-accent">
            ✓
          </div>
          <SectionHeading>{t("successTitle")}</SectionHeading>
          <BodyText className="mx-auto mt-4 max-w-md">
            {t("successDescription", {
              name: form.name,
              date: form.preferredDate,
              time: form.preferredTime,
            })}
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
    <Section containerSize="md" aria-labelledby="consultation-form-heading">
      <ScrollReveal className="mb-8">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="consultation-form-heading">{t("title")}</SectionHeading>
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
              <div>
                <label htmlFor="name" className={labelClass}>
                  {t("fields.fullName")}
                </label>
                <input
                  id="name"
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  {t("fields.email")}
                </label>
                <input
                  id="email"
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>
                  {t("fields.phone")}
                </label>
                <input
                  id="phone"
                  type="tel"
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="company" className={labelClass}>
                  {t("fields.company")}
                </label>
                <input
                  id="company"
                  className={inputClass}
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="service" className={labelClass}>
                  {t("fields.serviceRequired")}
                </label>
                <select
                  id="service"
                  className={inputClass}
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  aria-invalid={!!errors.service}
                >
                  <option value="">{t("fields.selectService")}</option>
                  {consultationServices.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service}</p>}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4">
              <div>
                <label htmlFor="meetingType" className={labelClass}>
                  {t("fields.meetingType")}
                </label>
                <select
                  id="meetingType"
                  className={inputClass}
                  value={form.meetingType}
                  onChange={(e) => update("meetingType", e.target.value)}
                  aria-invalid={!!errors.meetingType}
                >
                  <option value="">{t("fields.selectType")}</option>
                  {meetingTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.meetingType && <p className="mt-1 text-xs text-red-500">{errors.meetingType}</p>}
              </div>
              <div>
                <label htmlFor="meetingLocation" className={labelClass}>
                  {t("fields.meetingLocation")}
                </label>
                <select
                  id="meetingLocation"
                  className={inputClass}
                  value={form.meetingLocation}
                  onChange={(e) => update("meetingLocation", e.target.value)}
                  aria-invalid={!!errors.meetingLocation}
                >
                  <option value="">{t("fields.selectLocation")}</option>
                  {meetingLocations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
                {errors.meetingLocation && (
                  <p className="mt-1 text-xs text-red-500">{errors.meetingLocation}</p>
                )}
              </div>
              <div>
                <label htmlFor="notes" className={labelClass}>
                  {t("fields.additionalNotes")}
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  className={cn(inputClass, "h-auto py-3")}
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="preferredDate" className={labelClass}>
                  {t("fields.preferredDate")}
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  className={inputClass}
                  value={form.preferredDate}
                  onChange={(e) => update("preferredDate", e.target.value)}
                  aria-invalid={!!errors.preferredDate}
                />
                {errors.preferredDate && <p className="mt-1 text-xs text-red-500">{errors.preferredDate}</p>}
              </div>
              <div>
                <label htmlFor="preferredTime" className={labelClass}>
                  {t("fields.preferredTime")}
                </label>
                <select
                  id="preferredTime"
                  className={inputClass}
                  value={form.preferredTime}
                  onChange={(e) => update("preferredTime", e.target.value)}
                  aria-invalid={!!errors.preferredTime}
                >
                  <option value="">{t("fields.selectTime")}</option>
                  {preferredTimes.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
                {errors.preferredTime && <p className="mt-1 text-xs text-red-500">{errors.preferredTime}</p>}
              </div>
            </div>
          )}

          {step === 3 && (
            <dl className="space-y-3 rounded-2xl border border-border bg-surface p-6 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.name")}</dt>
                <dd className="font-medium">{form.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.email")}</dt>
                <dd className="font-medium">{form.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.service")}</dt>
                <dd className="font-medium">{form.service}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.meetingType")}</dt>
                <dd className="font-medium">{form.meetingType}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.location")}</dt>
                <dd className="font-medium">{form.meetingLocation}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.date")}</dt>
                <dd className="font-medium">{form.preferredDate}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t("review.time")}</dt>
                <dd className="font-medium">{form.preferredTime}</dd>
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
            onClick={() => {
              if (validateStep(step)) setSubmitted(true);
            }}
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            {t("submit")}
          </button>
        )}
      </div>
    </Section>
  );
}
