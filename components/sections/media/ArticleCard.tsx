"use client";

import { BodyText, CardTitle } from "@/components/ui/Typography";
import type { Article } from "@/config/media";
import { cn } from "@/lib/cn";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

type ArticleCardProps = {
  article: Article;
  variant?: "default" | "featured" | "compact";
  className?: string;
};

export default function ArticleCard({ article, variant = "default", className }: ArticleCardProps) {
  const t = useTranslations("mediaUi.article");
  const locale = useLocale();
  const prefersReducedMotion = useReducedMotion();

  if (variant === "featured") {
    return (
      <motion.article
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        className={cn("group relative overflow-hidden rounded-3xl", className)}
      >
        <Link href={`/news/${article.slug}`} className="block">
          <div className="relative aspect-[16/9] sm:aspect-[21/9]">
            <Image
              src={article.heroImage}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 1200px"
              priority
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 p-6 sm:p-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                {article.categoryLabel}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
                {article.title}
              </h2>
              <p className="mt-3 line-clamp-2 max-w-2xl text-sm text-white/70 sm:text-base">
                {article.excerpt}
              </p>
              <p className="mt-4 text-xs text-white/50">
                {formatDate(article.publishedDate, locale)} · {t("minRead", { minutes: article.readingTimeMinutes })}
              </p>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  if (variant === "compact") {
    return (
      <article className={cn("group", className)}>
        <Link href={`/news/${article.slug}`} className="flex gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
            <Image src={article.heroImage} alt={article.title} fill className="object-cover" sizes="64px" loading="lazy" />
          </div>
          <div>
            <CardTitle className="text-sm transition-colors group-hover:text-accent">{article.title}</CardTitle>
            <p className="mt-1 text-xs text-muted">{formatDate(article.publishedDate, locale)}</p>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={cn("group overflow-hidden rounded-2xl border border-border bg-surface", className)}
    >
      <Link href={`/news/${article.slug}`}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={article.heroImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {article.categoryLabel}
          </span>
          <CardTitle className="mt-2 line-clamp-2 transition-colors group-hover:text-accent">
            {article.title}
          </CardTitle>
          <BodyText className="mt-2 line-clamp-2">{article.excerpt}</BodyText>
          <p className="mt-3 text-xs text-muted">
            {formatDate(article.publishedDate, locale)} · {t("minRead", { minutes: article.readingTimeMinutes })}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

export function formatDate(dateStr: string, locale = "en") {
  return new Date(dateStr).toLocaleDateString(locale === "ar" ? "ar-OM" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
