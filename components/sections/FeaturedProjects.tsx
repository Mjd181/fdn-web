"use client";

import { useTranslations } from "next-intl";
import { ProjectCard } from "@/components/sections/projects/ProjectsListing";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow } from "@/components/ui/Typography";
import {
  getFeaturedProjects,
  projectCategories,
  type ProjectCategoryId,
} from "@/config/projects";
import { cn } from "@/lib/cn";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

export default function FeaturedProjects() {
  const t = useTranslations("home.projects");
  const tCommon = useTranslations("common");
  const prefersReducedMotion = useReducedMotion();
  const featured = getFeaturedProjects();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId | "all">("all");

  const categoriesInFeatured = useMemo(() => {
    const ids = new Set(featured.map((p) => p.category));
    return projectCategories.filter((c) => ids.has(c.id));
  }, [featured]);

  const filtered =
    activeCategory === "all"
      ? featured
      : featured.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-surface py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <SectionHeading id="projects-heading">{t("title")}</SectionHeading>
          </div>
          <ButtonLink href="/projects" variant="secondary">
            {t("viewAll")}
          </ButtonLink>
        </ScrollReveal>

        <ScrollReveal className="mb-14">
          <div
            className="flex flex-wrap gap-3"
            role="tablist"
            aria-label={t("title")}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-normal",
                activeCategory === "all"
                  ? "bg-foreground text-background"
                  : "border border-border bg-background text-muted hover:border-foreground/20 hover:text-foreground",
              )}
            >
              {tCommon("all")}
            </button>
            {categoriesInFeatured.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-normal",
                  activeCategory === cat.id
                    ? "bg-foreground text-background"
                    : "border border-border bg-background text-muted hover:border-foreground/20 hover:text-foreground",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-8 md:grid-cols-2"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} view="grid" />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
