"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";

type NewsletterState = "idle" | "confirming" | "success";

export default function NewsletterSubscription({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("mediaUi.newsletter");
  const prefersReducedMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<NewsletterState>("idle");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("invalidEmail"));
      return;
    }
    setError("");
    setState("confirming");
    setTimeout(() => setState("success"), 800);
  };

  if (state === "success") {
    return (
      <div className={cn("rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center", compact && "p-6")}>
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-xl text-accent">
          ✓
        </div>
        <SectionHeading className="text-xl">{t("successTitle")}</SectionHeading>
        <BodyText className="mt-2">{t("successDescription")}</BodyText>
      </div>
    );
  }

  const content = (
    <AnimatePresence mode="wait">
      <motion.div
        key={state}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={defaultTransition}
      >
        {!compact && (
          <ScrollReveal className="mb-8 text-center">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <SectionHeading>{t("title")}</SectionHeading>
            <BodyText className="mx-auto mt-4 max-w-lg">{t("description")}</BodyText>
          </ScrollReveal>
        )}
        <form
          onSubmit={handleSubmit}
          className={cn(
            "flex flex-col gap-3 sm:flex-row",
            compact ? "max-w-md" : "mx-auto max-w-lg",
          )}
          aria-label={t("ariaLabel")}
        >
          <label htmlFor="newsletter-email" className="sr-only">{t("emailLabel")}</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder={t("emailPlaceholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={state === "confirming"}
            className="h-12 flex-1 rounded-full border border-border bg-background px-5 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={state === "confirming"}
            className="h-12 shrink-0 rounded-full bg-accent px-8 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-60"
          >
            {state === "confirming" ? t("subscribing") : t("subscribe")}
          </button>
        </form>
        {error && <p className="mt-2 text-center text-xs text-red-500">{error}</p>}
        {state === "confirming" && (
          <p className="mt-3 text-center text-sm text-muted">{t("confirming")}</p>
        )}
      </motion.div>
    </AnimatePresence>
  );

  if (compact) return content;

  return (
    <Section aria-labelledby="newsletter-heading" variant="surface">
      {content}
    </Section>
  );
}
