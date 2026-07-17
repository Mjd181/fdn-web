"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import PageHero from "@/components/sections/about/PageHero";
import { allArticles, getArticlesByTopic, insightTopics, insightsHubImage } from "@/config/media";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { useTranslations } from "next-intl";
import ArticleCard from "./ArticleCard";
import MediaSubnav from "./MediaSubnav";

const ArticleListing = dynamic(() => import("./ArticleListing"));
const NewsletterSubscription = dynamic(() => import("./NewsletterSubscription"));

export default function InsightsPageContent() {
  const t = useTranslations("mediaUi.insights");
  const tListing = useTranslations("mediaUi.listing");
  const [activeTopic, setActiveTopic] = useState("all");
  const filtered = activeTopic === "all" ? allArticles : getArticlesByTopic(activeTopic);

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={insightsHubImage}
        imageAlt={t("imageAlt")}
        fullHeight
      />
      <MediaSubnav />

      <Section spacing="compact" aria-label={t("topicsAriaLabel")}>
        <ScrollReveal>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t("topicsAriaLabel")}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTopic === "all"}
              onClick={() => setActiveTopic("all")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeTopic === "all" ? "bg-accent text-accent-foreground" : "border border-border text-muted hover:text-foreground"}`}
            >
              {t("allTopics")}
            </button>
            {insightTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={activeTopic === topic.id}
                onClick={() => setActiveTopic(topic.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeTopic === topic.id ? "bg-accent text-accent-foreground" : "border border-border text-muted hover:text-foreground"}`}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </Section>

      <section className="py-section-y-sm sm:py-section-y">
        <div className="mx-auto max-w-7xl px-container-x">
          {activeTopic === "all" ? (
            <ArticleListing articles={[...allArticles]} title={t("allInsights")} showSidebar={false} />
          ) : (
            <>
              <ScrollReveal className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  {t("topicInsights", { topic: insightTopics.find((topicItem) => topicItem.id === activeTopic)?.label ?? "" })}
                </h2>
                <p className="mt-2 text-muted">
                  {tListing("articlesCount", { count: filtered.length })}
                </p>
              </ScrollReveal>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <NewsletterSubscription />
    </>
  );
}
