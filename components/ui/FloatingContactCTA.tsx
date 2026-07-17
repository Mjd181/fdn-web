"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export default function FloatingContactCTA() {
  const t = useTranslations("cta");
  const tCommon = useTranslations("common");
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 start-6 z-40 sm:bottom-8 sm:start-8">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.95 }}
            transition={defaultTransition}
            className="mb-3 flex flex-col gap-2 rounded-2xl border border-border bg-background p-3 shadow-lg"
            role="menu"
            aria-label={t("contactOptions")}
          >
            <ButtonLink href="/request-proposal" size="sm" className="w-full justify-start">
              {t("requestProposal")}
            </ButtonLink>
            <ButtonLink
              href="/request-consultation"
              size="sm"
              variant="secondary"
              className="w-full justify-start"
            >
              {t("bookConsultation")}
            </ButtonLink>
            <ButtonLink href="/contact" size="sm" variant="secondary" className="w-full justify-start">
              {tCommon("contact")}
            </ButtonLink>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? t("closeContactMenu") : t("openContactMenu")}
        aria-expanded={expanded}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        className={cn(
          "flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-lg transition-shadow hover:shadow-xl",
          "bg-foreground text-background",
        )}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden
        >
          <path d="M3 4a2 2 0 012-2h10a2 2 0 012 2v6a2 2 0 01-2 2H5.414l-3.707 3.707A1 1 0 011 14.586V4z" />
        </svg>
        {t("getInTouch")}
      </motion.button>
    </div>
  );
}
