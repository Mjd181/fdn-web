"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BodyText, CardTitle } from "@/components/ui/Typography";
import type { Project, ProjectCategoryId } from "@/config/projects";
import { projectCategories } from "@/config/projects";
import { IconArrowRight } from "@/lib/icons";
import { cn } from "@/lib/cn";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

type ProjectCardProps = {
  project: Project;
  view: "grid" | "list";
};

export function ProjectCard({ project, view }: ProjectCardProps) {
  const t = useTranslations("projectsUi.listing");
  const prefersReducedMotion = useReducedMotion();

  if (view === "list") {
    return (
      <motion.article
        layout={!prefersReducedMotion}
        whileHover={prefersReducedMotion ? undefined : { x: 4 }}
        transition={{ duration: 0.3 }}
        className="group premium-card flex gap-6 overflow-hidden rounded-2xl p-4 sm:p-6"
      >
        <Link
          href={`/projects/${project.slug}`}
          className="relative h-32 w-48 shrink-0 overflow-hidden rounded-xl sm:h-36 sm:w-56"
        >
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="224px"
            loading="lazy"
          />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {project.categoryLabel}
          </span>
          <Link href={`/projects/${project.slug}`}>
            <CardTitle className="mt-1 text-xl transition-colors group-hover:text-accent">
              {project.title}
            </CardTitle>
          </Link>
          <BodyText className="mt-2 line-clamp-2">{project.description}</BodyText>
          <p className="mt-2 text-sm text-muted">
            {project.location}, {project.country} · {project.year}
          </p>
        </div>
        <ButtonLink
          href={`/projects/${project.slug}`}
          variant="ghost"
          size="sm"
          className="hidden shrink-0 self-center gap-2 sm:inline-flex"
        >
          {t("view")}
          <IconArrowRight />
        </ButtonLink>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout={!prefersReducedMotion}
      whileHover={prefersReducedMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group premium-card relative overflow-hidden rounded-2xl"
    >
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
            {project.categoryLabel}
          </span>
          <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-white/60">
            {project.location}, {project.country}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
            {t("viewProject")}
            <IconArrowRight className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-accent/40"
      />
    </motion.article>
  );
}

type SortOption = "newest" | "oldest" | "alpha";

type ProjectsListingProps = {
  projects: Project[];
  showFilters?: boolean;
  className?: string;
};

export default function ProjectsListing({
  projects,
  showFilters = true,
  className,
}: ProjectsListingProps) {
  const t = useTranslations("projectsUi.listing");
  const tCommon = useTranslations("common");
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId | "all">("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = projects
    .filter((p) => activeCategory === "all" || p.category === activeCategory)
    .filter(
      (p) =>
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase()) ||
        p.categoryLabel.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sort === "newest") return b.year - a.year;
      if (sort === "oldest") return a.year - b.year;
      return a.title.localeCompare(b.title);
    });

  return (
    <div className={className}>
      {showFilters && (
        <ScrollReveal className="mb-10 space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <input
              type="search"
              placeholder={t("searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label={t("searchAriaLabel")}
              className="h-11 w-full rounded-full border border-border bg-surface px-5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 lg:max-w-xs"
            />
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                aria-label={t("sortAriaLabel")}
                className="h-11 rounded-full border border-border bg-surface px-4 text-sm text-foreground focus:border-accent focus:outline-none"
              >
                <option value="newest">{t("sortNewest")}</option>
                <option value="oldest">{t("sortOldest")}</option>
                <option value="alpha">{t("sortAlpha")}</option>
              </select>
              <div className="flex rounded-full border border-border p-1" role="group" aria-label={t("viewModeAriaLabel")}>
                {(["grid", "list"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setView(v)}
                    aria-pressed={view === v}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      view === v
                        ? "bg-accent text-accent-foreground"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    {v === "grid" ? t("viewGrid") : t("viewList")}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t("filterAriaLabel")}>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                activeCategory === "all"
                  ? "bg-accent text-accent-foreground"
                  : "border border-border bg-surface text-muted hover:text-foreground",
              )}
            >
              {tCommon("all")}
            </button>
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  activeCategory === cat.id
                    ? "bg-accent text-accent-foreground"
                    : "border border-border bg-surface text-muted hover:text-foreground",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
      )}

      <AnimatePresence mode="popLayout">
        <motion.div
          key={`${activeCategory}-${sort}-${view}-${search}`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={cn(
            view === "grid"
              ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              : "flex flex-col gap-4",
          )}
        >
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} view={view} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border bg-surface px-8 py-20 text-center">
          <p className="text-lg text-muted-foreground">{t("emptyTitle")}</p>
          <p className="mt-3 text-sm text-muted">{t("emptyDescription")}</p>
        </div>
      )}
    </div>
  );
}
