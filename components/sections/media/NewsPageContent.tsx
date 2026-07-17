"use client";

import dynamic from "next/dynamic";
import PageHero from "@/components/sections/about/PageHero";
import {
  allArticles,
  getFeaturedArticles,
  getPopularArticles,
  getTrendingArticles,
  mediaHubImage,
} from "@/config/media";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { useTranslations } from "next-intl";
import ArticleCard from "./ArticleCard";
import MediaSubnav from "./MediaSubnav";

const ArticleListing = dynamic(() => import("./ArticleListing"));
const NewsletterSubscription = dynamic(() => import("./NewsletterSubscription"));

export default function NewsPageContent() {
  const t = useTranslations("mediaUi.news");
  const featured = getFeaturedArticles();
  const trending = getTrendingArticles();
  const popular = getPopularArticles();

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={mediaHubImage}
        imageAlt={t("imageAlt")}
        fullHeight
      >
        <ButtonLink href="#latest" size="lg">{t("browseLatest")}</ButtonLink>
      </PageHero>
      <MediaSubnav />

      {featured[0] && (
        <Section spacing="compact" aria-labelledby="featured-heading">
          <ScrollReveal className="mb-8">
            <h2 id="featured-heading" className="text-sm font-semibold uppercase tracking-wider text-accent">
              {t("featured")}
            </h2>
          </ScrollReveal>
          <ArticleCard article={featured[0]} variant="featured" />
        </Section>
      )}

      <section id="latest" className="py-section-y-sm sm:py-section-y">
        <div className="mx-auto max-w-7xl px-container-x">
          <ArticleListing
            articles={[...allArticles]}
            popular={popular}
            trending={trending}
          />
        </div>
      </section>

      <NewsletterSubscription />
    </>
  );
}
