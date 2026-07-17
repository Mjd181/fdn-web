"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { allJobs } from "@/config/careers";
import { useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { getLocalizedJob } from "@/lib/i18n/localized-data";
import { defaultTransition } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

const STEP_KEYS = [
  "personal",
  "education",
  "experience",
  "skills",
  "links",
  "coverLetter",
  "uploads",
  "review",
] as const;

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  education: { institution: string; degree: string; year: string }[];
  experience: { company: string; role: string; duration: string; description: string }[];
  skills: string;
  languages: string;
  certificates: string;
  linkedin: string;
  github: string;
  website: string;
  coverLetter: string;
  cv: File | null;
  coverLetterFile: File | null;
  certificateFiles: File[];
  portfolioFiles: File[];
};

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  education: [{ institution: "", degree: "", year: "" }],
  experience: [{ company: "", role: "", duration: "", description: "" }],
  skills: "",
  languages: "",
  certificates: "",
  linkedin: "",
  github: "",
  website: "",
  coverLetter: "",
  cv: null,
  coverLetterFile: null,
  certificateFiles: [],
  portfolioFiles: [],
};

const FILE_RULES = {
  cv: { accept: [".pdf", ".doc", ".docx"], maxMb: 10 },
  coverLetter: { accept: [".pdf"], maxMb: 5 },
  certificates: { accept: [".pdf", ".jpg", ".jpeg", ".png"], maxMb: 10 },
  portfolio: { accept: [".pdf", ".zip"], maxMb: 25 },
} as const;

function getExtension(name: string) {
  const dot = name.lastIndexOf(".");
  return dot >= 0 ? name.slice(dot).toLowerCase() : "";
}

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

export default function ApplicationForm() {
  const t = useTranslations("forms.application");
  const tCommon = useTranslations("forms.common");
  const locale = useLocale() as Locale;
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();
  const searchParams = useSearchParams();
  const jobSlug = searchParams.get("job") ?? "";
  const selectedJob = jobSlug ? getLocalizedJob(jobSlug, locale) : null;

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const STEPS = useMemo(
    () => STEP_KEYS.map((key) => t(`steps.${key}`)),
    [t],
  );

  const jobOptions = useMemo(
    () =>
      allJobs
        .map((job) => {
          const localized = getLocalizedJob(job.slug, locale);
          return localized ? { slug: localized.slug, title: localized.title } : null;
        })
        .filter((job): job is { slug: string; title: string } => Boolean(job)),
    [locale],
  );

  const uploadLabels = useMemo(
    () => ({
      cv: t("uploads.cv"),
      coverLetter: t("uploads.coverLetter"),
      certificates: t("uploads.certificates"),
      portfolio: t("uploads.portfolio"),
    }),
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

  const validateFile = useCallback(
    (file: File, allowed: readonly string[], maxMb: number): string | null => {
      const ext = getExtension(file.name);
      if (!allowed.includes(ext)) {
        return t("errors.invalidFileType", { extensions: allowed.join(", ") });
      }
      if (file.size > maxMb * 1024 * 1024) {
        return t("errors.fileTooLarge", { maxMb });
      }
      return null;
    },
    [t],
  );

  const validateStep = useCallback(
    (s: number): boolean => {
      const next: Record<string, string> = {};

      if (s === 0) {
        if (!form.firstName.trim()) next.firstName = tCommon("required");
        if (!form.lastName.trim()) next.lastName = tCommon("required");
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
          next.email = tCommon("validEmailRequired");
        }
        if (!form.phone.trim()) next.phone = tCommon("required");
      }

      if (s === 6) {
        if (!form.cv) next.cv = t("errors.cvRequired");
        else {
          const err = validateFile(form.cv, FILE_RULES.cv.accept, FILE_RULES.cv.maxMb);
          if (err) next.cv = err;
        }
        if (form.coverLetterFile) {
          const err = validateFile(
            form.coverLetterFile,
            FILE_RULES.coverLetter.accept,
            FILE_RULES.coverLetter.maxMb,
          );
          if (err) next.coverLetterFile = err;
        }
        form.certificateFiles.forEach((f, i) => {
          const err = validateFile(f, FILE_RULES.certificates.accept, FILE_RULES.certificates.maxMb);
          if (err) next[`cert_${i}`] = err;
        });
        form.portfolioFiles.forEach((f, i) => {
          const err = validateFile(f, FILE_RULES.portfolio.accept, FILE_RULES.portfolio.maxMb);
          if (err) next[`port_${i}`] = err;
        });
      }

      setErrors(next);
      return Object.keys(next).length === 0;
    },
    [form, t, tCommon, validateFile],
  );

  const nextStep = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = () => {
    if (!validateStep(step)) return;
    setSubmitted(true);
  };

  const currentStepKey = STEP_KEYS[step];

  if (submitted) {
    return (
      <Section aria-labelledby="success-heading">
        <ScrollReveal className="mx-auto max-w-lg text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-2xl text-accent">
            ✓
          </div>
          <SectionHeading id="success-heading">{t("success.title")}</SectionHeading>
          <BodyText className="mt-4">
            {selectedJob
              ? t("success.descriptionWithJob", {
                  firstName: form.firstName,
                  jobTitle: selectedJob.title,
                })
              : t("success.description", { firstName: form.firstName })}
          </BodyText>
          <ButtonLink href="/careers" className="mt-8">
            {t("success.backToCareers")}
          </ButtonLink>
        </ScrollReveal>
      </Section>
    );
  }

  return (
    <Section aria-labelledby="apply-heading" spacing="compact">
      <ScrollReveal className="mb-10">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="apply-heading">
          {selectedJob ? t("applyFor", { title: selectedJob.title }) : t("submitApplication")}
        </SectionHeading>
        {selectedJob && (
          <BodyText className="mt-2">
            {selectedJob.location}, {selectedJob.country} · {selectedJob.employmentTypeLabel}
          </BodyText>
        )}
      </ScrollReveal>

      <nav aria-label={t("stepsAriaLabel")} className="mb-10 overflow-x-auto">
        <ol className="flex min-w-max gap-2" role="list">
          {STEPS.map((label, i) => (
            <li key={STEP_KEYS[i]}>
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  i === step
                    ? "bg-accent text-accent-foreground"
                    : i < step
                      ? "bg-accent/10 text-accent"
                      : "bg-surface text-muted",
                )}
              >
                {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={defaultTransition}
          className="mx-auto max-w-2xl"
        >
          {currentStepKey === "personal" && (
            <fieldset className="space-y-4">
              <legend className="sr-only">{t("legends.personal")}</legend>
              {!selectedJob && (
                <div>
                  <label htmlFor="job-select" className={labelClass}>
                    {t("fields.position")}
                  </label>
                  <select
                    id="job-select"
                    value={jobSlug}
                    onChange={(e) => router.replace(`/careers/apply?job=${e.target.value}`)}
                    className={inputClass}
                  >
                    <option value="">{t("fields.selectPosition")}</option>
                    {jobOptions.map((j) => (
                      <option key={j.slug} value={j.slug}>
                        {j.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelClass}>
                    {t("fields.firstName")}
                  </label>
                  <input
                    id="firstName"
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    className={inputClass}
                    aria-invalid={!!errors.firstName}
                  />
                  {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>
                    {t("fields.lastName")}
                  </label>
                  <input
                    id="lastName"
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    className={inputClass}
                    aria-invalid={!!errors.lastName}
                  />
                  {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  {t("fields.email")}
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={inputClass}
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
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputClass}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="country" className={labelClass}>
                    {t("fields.country")}
                  </label>
                  <input
                    id="country"
                    value={form.country}
                    onChange={(e) => update("country", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="city" className={labelClass}>
                    {t("fields.city")}
                  </label>
                  <input
                    id="city"
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </fieldset>
          )}

          {currentStepKey === "education" && (
            <fieldset className="space-y-6">
              <legend className="sr-only">{t("legends.education")}</legend>
              {form.education.map((edu, i) => (
                <div key={i} className="space-y-4 rounded-2xl border border-border p-5">
                  <div>
                    <label htmlFor={`institution-${i}`} className={labelClass}>
                      {t("fields.institution")}
                    </label>
                    <input
                      id={`institution-${i}`}
                      value={edu.institution}
                      onChange={(e) => {
                        const next = [...form.education];
                        next[i] = { ...next[i], institution: e.target.value };
                        update("education", next);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`degree-${i}`} className={labelClass}>
                        {t("fields.degree")}
                      </label>
                      <input
                        id={`degree-${i}`}
                        value={edu.degree}
                        onChange={(e) => {
                          const next = [...form.education];
                          next[i] = { ...next[i], degree: e.target.value };
                          update("education", next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`year-${i}`} className={labelClass}>
                        {t("fields.year")}
                      </label>
                      <input
                        id={`year-${i}`}
                        value={edu.year}
                        onChange={(e) => {
                          const next = [...form.education];
                          next[i] = { ...next[i], year: e.target.value };
                          update("education", next);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  update("education", [...form.education, { institution: "", degree: "", year: "" }])
                }
                className="text-sm font-semibold text-accent"
              >
                {t("actions.addEducation")}
              </button>
            </fieldset>
          )}

          {currentStepKey === "experience" && (
            <fieldset className="space-y-6">
              <legend className="sr-only">{t("legends.workExperience")}</legend>
              {form.experience.map((exp, i) => (
                <div key={i} className="space-y-4 rounded-2xl border border-border p-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`company-${i}`} className={labelClass}>
                        {t("fields.company")}
                      </label>
                      <input
                        id={`company-${i}`}
                        value={exp.company}
                        onChange={(e) => {
                          const next = [...form.experience];
                          next[i] = { ...next[i], company: e.target.value };
                          update("experience", next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`role-${i}`} className={labelClass}>
                        {t("fields.role")}
                      </label>
                      <input
                        id={`role-${i}`}
                        value={exp.role}
                        onChange={(e) => {
                          const next = [...form.experience];
                          next[i] = { ...next[i], role: e.target.value };
                          update("experience", next);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`duration-${i}`} className={labelClass}>
                      {t("fields.duration")}
                    </label>
                    <input
                      id={`duration-${i}`}
                      placeholder={t("placeholders.duration")}
                      value={exp.duration}
                      onChange={(e) => {
                        const next = [...form.experience];
                        next[i] = { ...next[i], duration: e.target.value };
                        update("experience", next);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor={`desc-${i}`} className={labelClass}>
                      {t("fields.description")}
                    </label>
                    <textarea
                      id={`desc-${i}`}
                      rows={3}
                      value={exp.description}
                      onChange={(e) => {
                        const next = [...form.experience];
                        next[i] = { ...next[i], description: e.target.value };
                        update("experience", next);
                      }}
                      className={`${inputClass} h-auto py-3`}
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  update("experience", [
                    ...form.experience,
                    { company: "", role: "", duration: "", description: "" },
                  ])
                }
                className="text-sm font-semibold text-accent"
              >
                {t("actions.addExperience")}
              </button>
            </fieldset>
          )}

          {currentStepKey === "skills" && (
            <fieldset className="space-y-4">
              <legend className="sr-only">{t("legends.skillsAndLanguages")}</legend>
              <div>
                <label htmlFor="skills" className={labelClass}>
                  {t("fields.skills")}
                </label>
                <textarea
                  id="skills"
                  rows={3}
                  placeholder={t("placeholders.skills")}
                  value={form.skills}
                  onChange={(e) => update("skills", e.target.value)}
                  className={`${inputClass} h-auto py-3`}
                />
              </div>
              <div>
                <label htmlFor="languages" className={labelClass}>
                  {t("fields.languages")}
                </label>
                <textarea
                  id="languages"
                  rows={2}
                  placeholder={t("placeholders.languages")}
                  value={form.languages}
                  onChange={(e) => update("languages", e.target.value)}
                  className={`${inputClass} h-auto py-3`}
                />
              </div>
              <div>
                <label htmlFor="certificates-text" className={labelClass}>
                  {t("fields.certifications")}
                </label>
                <textarea
                  id="certificates-text"
                  rows={2}
                  placeholder={t("placeholders.certifications")}
                  value={form.certificates}
                  onChange={(e) => update("certificates", e.target.value)}
                  className={`${inputClass} h-auto py-3`}
                />
              </div>
            </fieldset>
          )}

          {currentStepKey === "links" && (
            <fieldset className="space-y-4">
              <legend className="sr-only">{t("legends.professionalLinks")}</legend>
              <div>
                <label htmlFor="linkedin" className={labelClass}>
                  {t("fields.linkedin")}
                </label>
                <input
                  id="linkedin"
                  type="url"
                  placeholder={t("placeholders.linkedin")}
                  value={form.linkedin}
                  onChange={(e) => update("linkedin", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="github" className={labelClass}>
                  {t("fields.github")}
                </label>
                <input
                  id="github"
                  type="url"
                  placeholder={t("placeholders.github")}
                  value={form.github}
                  onChange={(e) => update("github", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="website" className={labelClass}>
                  {t("fields.websitePortfolio")}
                </label>
                <input
                  id="website"
                  type="url"
                  placeholder={t("placeholders.website")}
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                  className={inputClass}
                />
              </div>
            </fieldset>
          )}

          {currentStepKey === "coverLetter" && (
            <fieldset>
              <legend className="sr-only">{t("legends.coverLetter")}</legend>
              <label htmlFor="coverLetter" className={labelClass}>
                {t("fields.coverLetter")}
              </label>
              <textarea
                id="coverLetter"
                rows={10}
                placeholder={t("placeholders.coverLetter")}
                value={form.coverLetter}
                onChange={(e) => update("coverLetter", e.target.value)}
                className={`${inputClass} h-auto py-3`}
              />
            </fieldset>
          )}

          {currentStepKey === "uploads" && (
            <fieldset className="space-y-6">
              <legend className="sr-only">{t("legends.fileUploads")}</legend>
              {(["cv", "coverLetter", "certificates", "portfolio"] as const).map((type) => {
                const rules = FILE_RULES[type];
                const isMulti = type === "certificates" || type === "portfolio";
                const id = `upload-${type}`;
                return (
                  <div key={type}>
                    <label htmlFor={id} className={labelClass}>
                      {uploadLabels[type]}{" "}
                      {type === "cv" && <span className="text-red-500">*</span>}
                      <span className="ml-2 font-normal text-muted">
                        {t("uploads.fileHint", {
                          extensions: rules.accept.join(", "),
                          maxMb: rules.maxMb,
                        })}
                      </span>
                    </label>
                    <input
                      id={id}
                      type="file"
                      accept={rules.accept.join(",")}
                      multiple={isMulti}
                      onChange={(e) => {
                        const files = Array.from(e.target.files ?? []);
                        if (type === "cv") update("cv", files[0] ?? null);
                        else if (type === "coverLetter") update("coverLetterFile", files[0] ?? null);
                        else if (type === "certificates") update("certificateFiles", files);
                        else update("portfolioFiles", files);
                      }}
                      className="block w-full text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-accent/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-accent"
                    />
                    {type === "cv" && errors.cv && (
                      <p className="mt-1 text-xs text-red-500">{errors.cv}</p>
                    )}
                    {type === "coverLetter" && errors.coverLetterFile && (
                      <p className="mt-1 text-xs text-red-500">{errors.coverLetterFile}</p>
                    )}
                  </div>
                );
              })}
            </fieldset>
          )}

          {currentStepKey === "review" && (
            <div className="space-y-6 rounded-2xl border border-border p-6">
              <h3 className="font-semibold text-foreground">{t("review.title")}</h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-muted">{t("review.name")}</dt>
                  <dd className="font-medium">
                    {form.firstName} {form.lastName}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">{t("review.email")}</dt>
                  <dd className="font-medium">{form.email}</dd>
                </div>
                <div>
                  <dt className="text-muted">{t("review.phone")}</dt>
                  <dd className="font-medium">{form.phone}</dd>
                </div>
                {selectedJob && (
                  <div>
                    <dt className="text-muted">{t("review.position")}</dt>
                    <dd className="font-medium">{selectedJob.title}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-muted">{t("review.cv")}</dt>
                  <dd className="font-medium">{form.cv?.name ?? t("review.notUploaded")}</dd>
                </div>
              </dl>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mx-auto mt-10 flex max-w-2xl justify-between gap-4">
        <button
          type="button"
          onClick={prevStep}
          disabled={step === 0}
          className="h-12 rounded-full border border-border px-6 text-sm font-semibold transition-colors hover:bg-surface disabled:opacity-40"
        >
          {tCommon("back")}
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={nextStep}
            className="h-12 rounded-full bg-accent px-8 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            {tCommon("continue")}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="h-12 rounded-full bg-accent px-8 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            {t("submit")}
          </button>
        )}
      </div>
    </Section>
  );
}
