"use client";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { GalleryGrid } from "@/components/ui/ImageLightbox";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, DisplayHeading, Eyebrow } from "@/components/ui/Typography";
import type { Article, ArticleSection } from "@/config/media";
import { allArticles, getRelatedArticles } from "@/config/media";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";
import ArticleCard, { formatDate } from "./ArticleCard";
import MediaSubnav from "./MediaSubnav";

function ArticleBody({ sections }: { sections: ArticleSection[] }) {
  return (
    <div className="prose prose-lg max-w-none">
      {sections.map((section, i) => {
        if (section.type === "heading") {
          return (
            <h2 key={section.id} id={section.id} className="mt-10 scroll-mt-32 text-2xl font-bold text-foreground first:mt-0">
              {section.content}
            </h2>
          );
        }
        if (section.type === "quote") {
          return (
            <blockquote key={i} className="my-8 border-l-4 border-accent pl-6">
              <p className="text-lg italic text-foreground">&ldquo;{section.content}&rdquo;</p>
              {section.attribution && (
                <cite className="mt-2 block text-sm not-italic text-muted">— {section.attribution}</cite>
              )}
            </blockquote>
          );
        }
        if (section.type === "image") {
          return (
            <figure key={i} className="my-8 overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10]">
                <Image src={section.src} alt={section.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 720px" loading="lazy" />
              </div>
              {section.caption && <figcaption className="mt-2 text-center text-sm text-muted">{section.caption}</figcaption>}
            </figure>
          );
        }
        return (
          <p key={i} className="mt-4 text-base leading-relaxed text-muted">
            {section.content}
          </p>
        );
      })}
    </div>
  );
}

function SocialShare({ title, url }: { title: string; url: string }) {
  const t = useTranslations("mediaUi.article");
  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${encoded}&text=${text}` },
    { label: "Email", href: `mailto:?subject=${text}&body=${encoded}` },
  ];

  return (
    <div className="flex items-center gap-3" aria-label={t("share")}>
      <span className="text-sm font-medium text-muted">{t("share")}</span>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
          aria-label={t("shareOn", { platform: link.label })}
        >
          {link.label[0]}
        </a>
      ))}
    </div>
  );
}

type ArticlePageContentProps = {
  article: Article;
};

export default function ArticlePageContent({ article }: ArticlePageContentProps) {
  const t = useTranslations("mediaUi.article");
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const breadcrumbs = [
    { name: tCommon("home"), path: "/" },
    { name: tNav("news"), path: "/news" },
    { name: article.title, path: `/news/${article.slug}` },
  ];

  const related = getRelatedArticles(article.relatedSlugs);
  const articleIndex = allArticles.findIndex((a) => a.slug === article.slug);
  const prev = articleIndex > 0 ? allArticles[articleIndex - 1] : null;
  const next = articleIndex < allArticles.length - 1 ? allArticles[articleIndex + 1] : null;
  const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://fdn.org"}/news/${article.slug}`;

  return (
    <>
      <section ref={ref} aria-labelledby="article-hero-heading" className="relative flex min-h-[60vh] items-end overflow-hidden">
        <motion.div className="absolute inset-0" style={prefersReducedMotion ? undefined : { y: imageY }}>
          <Image src={article.heroImage} alt={article.title} fill priority className="object-cover" sizes="100vw" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-container-x pb-16 pt-36 sm:pb-20 sm:pt-44">
          <ScrollReveal>
            <Breadcrumbs items={breadcrumbs} light />
            <Eyebrow className="text-accent">{article.categoryLabel}</Eyebrow>
            <DisplayHeading id="article-hero-heading" className="max-w-4xl text-white">
              {article.title}
            </DisplayHeading>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image src={article.author.avatar} alt={article.author.name} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{article.author.name}</p>
                  <p className="text-xs text-white/60">{article.author.role}</p>
                </div>
              </div>
              <span aria-hidden className="text-white/30">·</span>
              <time dateTime={article.publishedDate} className="text-sm text-white/60">
                {formatDate(article.publishedDate, locale)}
              </time>
              <span aria-hidden className="text-white/30">·</span>
              <span className="text-sm text-white/60">{t("minRead", { minutes: article.readingTimeMinutes })}</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <MediaSubnav />

      <Section aria-labelledby="article-content">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <article>
            <ScrollReveal className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-8">
              <SocialShare title={article.title} url={shareUrl} />
              {article.pdfUrl && (
                <a
                  href={article.pdfUrl}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                  download
                >
                  {t("downloadPdf")}
                </a>
              )}
            </ScrollReveal>

            <ScrollReveal>
              <BodyText className="text-lg text-foreground">{article.excerpt}</BodyText>
            </ScrollReveal>

            <ScrollReveal className="mt-8">
              <ArticleBody sections={article.sections} />
            </ScrollReveal>

            {article.videoUrl && (
              <ScrollReveal className="mt-12">
                <h3 className="mb-4 text-lg font-semibold text-foreground">{t("video")}</h3>
                <div className="relative aspect-video overflow-hidden rounded-2xl">
                  <iframe
                    src={article.videoUrl}
                    title={t("videoTitle", { title: article.title })}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </ScrollReveal>
            )}

            {article.gallery && article.gallery.length > 0 && (
              <ScrollReveal className="mt-12">
                <h3 className="mb-6 text-lg font-semibold text-foreground">{t("gallery")}</h3>
                <GalleryGrid images={article.gallery.map((g) => g.src)} title={article.title} />
              </ScrollReveal>
            )}

            <ScrollReveal className="mt-10 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">
                  {tag}
                </span>
              ))}
            </ScrollReveal>
          </article>

          <aside className="hidden lg:block" aria-label={t("tocAriaLabel")}>
            <nav className="sticky top-36 rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">{t("contents")}</h3>
              <ol className="mt-4 space-y-2" role="list">
                {article.tableOfContents.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section variant="surface" aria-labelledby="related-heading">
          <ScrollReveal className="mb-8">
            <Eyebrow>{t("relatedEyebrow")}</Eyebrow>
            <h2 id="related-heading" className="text-2xl font-bold text-foreground">{t("relatedTitle")}</h2>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Section>
      )}

      <Section spacing="compact" aria-label={t("navAriaLabel")}>
        <div className="grid gap-6 sm:grid-cols-2">
          {prev ? (
            <Link href={`/news/${prev.slug}`} className="group rounded-2xl border border-border p-6 transition-colors hover:border-accent/40">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t("previous")}</p>
              <p className="mt-2 font-semibold text-foreground transition-colors group-hover:text-accent">{prev.title}</p>
            </Link>
          ) : <div />}
          {next && (
            <Link href={`/news/${next.slug}`} className="group rounded-2xl border border-border p-6 text-right transition-colors hover:border-accent/40 sm:col-start-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t("next")}</p>
              <p className="mt-2 font-semibold text-foreground transition-colors group-hover:text-accent">{next.title}</p>
            </Link>
          )}
        </div>
      </Section>
    </>
  );
}
