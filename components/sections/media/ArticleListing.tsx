"use client";

import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Eyebrow } from "@/components/ui/Typography";
import type { Article } from "@/config/media";
import { newsCategories } from "@/config/media";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import ArticleCard from "./ArticleCard";

type ArticleListingProps = {
  articles: Article[];
  title?: string;
  showSidebar?: boolean;
  popular?: Article[];
  trending?: Article[];
};

export default function ArticleListing({
  articles,
  title,
  showSidebar = true,
  popular = [],
  trending = [],
}: ArticleListingProps) {
  const t = useTranslations("mediaUi.listing");
  const prefersReducedMotion = useReducedMotion();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [tag, setTag] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    articles.forEach((a) => a.tags.forEach((tagItem) => tags.add(tagItem)));
    return Array.from(tags).sort();
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      if (category !== "all" && a.category !== category) return false;
      if (tag !== "all" && !a.tags.includes(tag)) return false;
      if (dateFilter !== "all") {
        const months = dateFilter === "30d" ? 1 : dateFilter === "90d" ? 3 : 12;
        const cutoff = new Date();
        cutoff.setMonth(cutoff.getMonth() - months);
        if (new Date(a.publishedDate) < cutoff) return false;
      }
      if (search) {
        const q = search.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.tags.some((tagItem) => tagItem.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [articles, category, tag, dateFilter, search]);

  const selectClass =
    "h-10 rounded-full border border-border bg-background px-4 text-sm focus:border-accent focus:outline-none";

  return (
    <div className="grid gap-12 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <ScrollReveal className="mb-8">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title ?? t("defaultTitle")}
          </h2>
          <p className="mt-2 text-muted">{t("articlesCount", { count: filtered.length })}</p>
        </ScrollReveal>

        <ScrollReveal className="mb-8 space-y-4">
          <input
            type="search"
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={t("searchAriaLabel")}
            className="h-11 w-full rounded-full border border-border bg-surface px-5 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          <div className="flex flex-wrap gap-3">
            <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label={t("filterCategory")} className={selectClass}>
              <option value="all">{t("allCategories")}</option>
              {newsCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
            <select value={tag} onChange={(e) => setTag(e.target.value)} aria-label={t("filterTag")} className={selectClass}>
              <option value="all">{t("allTags")}</option>
              {allTags.map((tagItem) => (
                <option key={tagItem} value={tagItem}>{tagItem}</option>
              ))}
            </select>
            <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} aria-label={t("filterDate")} className={selectClass}>
              <option value="all">{t("allTime")}</option>
              <option value="30d">{t("last30Days")}</option>
              <option value="90d">{t("last90Days")}</option>
              <option value="365d">{t("lastYear")}</option>
            </select>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${search}-${category}-${tag}-${dateFilter}`}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {filtered.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-muted">{t("empty")}</p>
        )}
      </div>

      {showSidebar && (
        <aside className="space-y-10" aria-label={t("sidebarAriaLabel")}>
          {trending.length > 0 && (
            <ScrollReveal>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">{t("trending")}</h3>
              <div className="space-y-4">
                {trending.slice(0, 5).map((a) => (
                  <ArticleCard key={a.slug} article={a} variant="compact" />
                ))}
              </div>
            </ScrollReveal>
          )}
          {popular.length > 0 && (
            <ScrollReveal>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">{t("popular")}</h3>
              <div className="space-y-4">
                {popular.slice(0, 5).map((a) => (
                  <ArticleCard key={a.slug} article={a} variant="compact" />
                ))}
              </div>
            </ScrollReveal>
          )}
        </aside>
      )}
    </div>
  );
}

export function CategoryPills({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  const t = useTranslations("mediaUi.listing");
  const tCommon = useTranslations("common");

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label={t("categoriesAriaLabel")}>
      <button
        type="button"
        role="tab"
        aria-selected={active === "all"}
        onClick={() => onChange("all")}
        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === "all" ? "bg-accent text-accent-foreground" : "border border-border text-muted hover:text-foreground"}`}
      >
        {tCommon("all")}
      </button>
      {newsCategories.map((c) => (
        <button
          key={c.id}
          type="button"
          role="tab"
          aria-selected={active === c.id}
          onClick={() => onChange(c.id)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === c.id ? "bg-accent text-accent-foreground" : "border border-border text-muted hover:text-foreground"}`}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
