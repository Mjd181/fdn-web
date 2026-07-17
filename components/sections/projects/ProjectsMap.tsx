"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import type { Project } from "@/config/projects";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

type ProjectsMapProps = {
  projects: Project[];
};

function latLngToXY(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  return { x, y };
}

export default function ProjectsMap({ projects }: ProjectsMapProps) {
  const t = useTranslations("projectsUi.map");
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="map"
      aria-labelledby="map-heading"
      variant="surface"
      containerSize={false}
      className="overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-12 max-w-2xl">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <SectionHeading id="map-heading">{t("title")}</SectionHeading>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative aspect-[2/1] overflow-hidden rounded-3xl border border-border bg-background">
            <svg
              viewBox="0 0 100 50"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(198,169,107,0.15)" />
                  <stop offset="100%" stopColor="rgba(198,169,107,0)" />
                </radialGradient>
              </defs>
              <rect width="100" height="50" fill="url(#mapGlow)" />
              {[10, 20, 30, 40].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="0"
                  y1={y}
                  x2="100"
                  y2={y}
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="0.1"
                />
              ))}
              {[20, 40, 60, 80].map((x) => (
                <line
                  key={`v-${x}`}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="50"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="0.1"
                />
              ))}
              <ellipse
                cx="55"
                cy="28"
                rx="18"
                ry="12"
                fill="none"
                stroke="rgba(198,169,107,0.2)"
                strokeWidth="0.2"
              />
            </svg>

            {projects.map((project, index) => {
              const { x, y } = latLngToXY(
                project.coordinates.lat,
                project.coordinates.lng,
              );
              return (
                <motion.div
                  key={project.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="group absolute"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {!prefersReducedMotion && (
                    <motion.span
                      className="absolute inset-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30"
                      animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                      aria-hidden
                    />
                  )}
                  <span
                    className="relative block h-3 w-3 rounded-full border-2 border-accent bg-accent shadow-lg shadow-accent/50"
                    title={`${project.title} — ${project.location}`}
                  />
                  <div className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium shadow-lg group-hover:block">
                    {project.location}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <ul className="mt-6 flex flex-wrap gap-3" role="list" aria-label={t("locationsAriaLabel")}>
            {projects.slice(0, 8).map((p) => (
              <li
                key={p.slug}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted"
              >
                {p.location}, {p.country}
              </li>
            ))}
            {projects.length > 8 && (
              <li className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted">
                {t("more", { count: projects.length - 8 })}
              </li>
            )}
          </ul>
        </ScrollReveal>
      </div>
    </Section>
  );
}
