"use client";

import { useState } from "react";
import PageHero from "@/components/sections/about/PageHero";
import { allEvents, eventsHubImage, getPastEvents, getUpcomingEvents } from "@/config/media";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, CardTitle, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { formatDate } from "./ArticleCard";
import MediaSubnav from "./MediaSubnav";

function EventCard({ event }: { event: (typeof allEvents)[number] }) {
  const t = useTranslations("mediaUi.events");
  const locale = useLocale();

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 50vw"
          loading="lazy"
        />
        <span className={cn(
          "absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold",
          event.status === "upcoming" ? "bg-accent text-accent-foreground" : "bg-black/60 text-white",
        )}>
          {event.status === "upcoming" ? t("upcoming") : t("past")}
        </span>
      </div>
      <div className="p-6">
        <time dateTime={event.date} className="text-xs font-semibold uppercase tracking-wider text-accent">
          {formatDate(event.date, locale)}{event.endDate ? ` – ${formatDate(event.endDate, locale)}` : ""}
        </time>
        <CardTitle className="mt-2">{event.title}</CardTitle>
        <BodyText className="mt-2 line-clamp-2">{event.description}</BodyText>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
          <span>{event.time}</span>
          <span aria-hidden>·</span>
          <span>{event.location}</span>
          <span aria-hidden>·</span>
          <span className="capitalize">{event.format}</span>
        </div>
        {event.status === "upcoming" && event.registrationUrl && (
          <ButtonLink href={event.registrationUrl} external size="sm" className="mt-4">
            {t("register")}
          </ButtonLink>
        )}
      </div>
    </article>
  );
}

function CalendarView({ events }: { events: typeof allEvents }) {
  const locale = useLocale();
  const months = [...new Set(events.map((e) => e.date.slice(0, 7)))].sort();

  return (
    <div className="space-y-8">
      {months.map((month) => {
        const monthEvents = events.filter((e) => e.date.startsWith(month));
        const label = new Date(`${month}-01`).toLocaleDateString(locale === "ar" ? "ar-OM" : "en-US", { year: "numeric", month: "long" });
        return (
          <div key={month}>
            <h3 className="mb-4 text-lg font-semibold text-foreground">{label}</h3>
            <div className="space-y-3">
              {monthEvents.map((event) => (
                <div key={event.slug} className="flex items-start gap-4 rounded-xl border border-border p-4">
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <span className="text-lg font-bold leading-none">{new Date(event.date).getDate()}</span>
                    <span className="text-[10px] uppercase">{new Date(event.date).toLocaleDateString(locale === "ar" ? "ar-OM" : "en-US", { month: "short" })}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{event.title}</p>
                    <p className="text-sm text-muted">{event.time} · {event.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function EventsPageContent() {
  const t = useTranslations("mediaUi.events");
  const [view, setView] = useState<"grid" | "calendar">("grid");
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={eventsHubImage}
        imageAlt={t("imageAlt")}
      />
      <MediaSubnav />

      <Section aria-labelledby="upcoming-heading">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <ScrollReveal>
            <Eyebrow>{t("upcomingEyebrow")}</Eyebrow>
            <SectionHeading id="upcoming-heading">{t("upcomingTitle")}</SectionHeading>
          </ScrollReveal>
          <div className="flex gap-2" role="tablist" aria-label={t("viewModeAriaLabel")}>
            <button
              type="button"
              role="tab"
              aria-selected={view === "grid"}
              onClick={() => setView("grid")}
              className={cn("rounded-full px-4 py-2 text-sm font-medium", view === "grid" ? "bg-accent text-accent-foreground" : "border border-border text-muted")}
            >
              {t("grid")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "calendar"}
              onClick={() => setView("calendar")}
              className={cn("rounded-full px-4 py-2 text-sm font-medium", view === "calendar" ? "bg-accent text-accent-foreground" : "border border-border text-muted")}
            >
              {t("calendar")}
            </button>
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((event, i) => (
              <ScrollReveal key={event.slug} delay={i * 0.05}>
                <EventCard event={event} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal>
            <CalendarView events={upcoming} />
          </ScrollReveal>
        )}
      </Section>

      <Section variant="surface" aria-labelledby="past-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("pastEyebrow")}</Eyebrow>
          <SectionHeading id="past-heading">{t("pastTitle")}</SectionHeading>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {past.map((event, i) => (
            <ScrollReveal key={event.slug} delay={i * 0.05}>
              <EventCard event={event} />
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}
