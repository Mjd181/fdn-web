"use client";

import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { ContactMethod } from "@/config/contact";
import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";

const iconPaths: Record<ContactMethod["icon"], string> = {
  phone: "M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z",
  email: "M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z",
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  emergency: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
};

type ContactMethodsProps = {
  methods: ContactMethod[];
};

export default function ContactMethods({ methods }: ContactMethodsProps) {
  const t = useTranslations("contactUi.methods");
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(methods[0]?.id ?? "");

  const actionLabel = (icon: ContactMethod["icon"]) => {
    if (icon === "phone" || icon === "emergency") return t("callNow");
    if (icon === "email") return t("sendEmail");
    return t("openWhatsapp");
  };

  return (
    <Section id="contact-methods" aria-labelledby="contact-methods-heading" variant="surface">
      <ScrollReveal className="mb-12 max-w-2xl">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <SectionHeading id="contact-methods-heading">{t("title")}</SectionHeading>
      </ScrollReveal>

      <StaggerReveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {methods.map((method) => {
          const isActive = activeId === method.id;
          return (
            <StaggerItem key={method.id}>
              <motion.button
                type="button"
                onClick={() => setActiveId(method.id)}
                aria-pressed={isActive}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={defaultTransition}
                className={cn(
                  "group flex w-full flex-col rounded-2xl border p-6 text-left transition-colors duration-normal",
                  isActive
                    ? "border-accent bg-accent/5 shadow-md"
                    : "border-border bg-background hover:border-accent/40",
                )}
              >
                <span
                  className={cn(
                    "mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
                    isActive ? "bg-accent text-accent-foreground" : "bg-surface text-accent",
                  )}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                    <path d={iconPaths[method.icon]} />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-foreground">{method.label}</span>
                <span className="mt-1 text-sm text-accent">{method.value}</span>
                <BodyText className="mt-3 text-xs">{method.description}</BodyText>
              </motion.button>
            </StaggerItem>
          );
        })}
      </StaggerReveal>

      {methods.map((method) =>
        activeId === method.id ? (
          <ScrollReveal key={`action-${method.id}`} className="mt-8 flex justify-center">
            <motion.a
              href={method.href}
              target={method.href.startsWith("http") ? "_blank" : undefined}
              rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={defaultTransition}
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              {actionLabel(method.icon)}
            </motion.a>
          </ScrollReveal>
        ) : null,
      )}
    </Section>
  );
}
