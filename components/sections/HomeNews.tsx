"use client";

import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerReveal, StaggerItem } from "@/components/ui/ScrollReveal";
import { SectionHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { getFeaturedArticles } from "@/config/media";
import { IconArrowRight } from "@/lib/icons";
import { Link } from "@/i18n/navigation";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function HomeNews() {
  const t = useTranslations("home.news");
  const tCommon = useTranslations("common");
  const prefersReducedMotion = useReducedMotion();
  const articles = getFeaturedArticles().slice(0, 3);

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="relative bg-background py-section-y-sm sm:py-section-y"
    >
      <div className="mx-auto max-w-7xl px-container-x">
        <ScrollReveal className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <SectionHeading id="news-heading">{t("title")}</SectionHeading>
            <Lead className="mt-6 max-w-prose">{t("description")}</Lead>
          </div>
          <ButtonLink href="/news" variant="secondary">
            {t("viewAll")}
          </ButtonLink>
        </ScrollReveal>

        <StaggerReveal className="grid gap-8 lg:grid-cols-3">
          {articles.map((article, index) => (
            <StaggerItem key={article.slug}>
              <motion.article
                className="group premium-card flex h-full flex-col overflow-hidden rounded-2xl"
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/news/${article.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden"
                >
                  <Image
                    src={article.heroImage}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    priority={index === 0}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted">
                    <span className="text-accent">{article.categoryLabel}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={article.publishedDate}>
                      {new Date(article.publishedDate).toLocaleDateString(undefined, {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                  <Link href={`/news/${article.slug}`}>
                    <h3 className="mt-4 text-xl font-medium leading-snug text-foreground transition-colors group-hover:text-accent">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/news/${article.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
                  >
                    {tCommon("readArticle")}
                    <IconArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
