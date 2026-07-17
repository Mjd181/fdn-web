"use client";

import { useState } from "react";
import PageHero from "@/components/sections/about/PageHero";
import { galleryPhotos, galleryVideos, mediaGalleryImage } from "@/config/media";
import { GalleryGrid } from "@/components/ui/ImageLightbox";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import Image from "next/image";
import { useTranslations } from "next-intl";
import MediaSubnav from "./MediaSubnav";

export default function MediaGalleryContent() {
  const t = useTranslations("mediaUi.gallery");
  const tEvents = useTranslations("mediaUi.events");
  const [photoFilter, setPhotoFilter] = useState("all");
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const photoCategories = [
    { id: "all", label: t("categories.all") },
    { id: "office", label: t("categories.office") },
    { id: "events", label: t("categories.events") },
    { id: "projects", label: t("categories.projects") },
    { id: "team", label: t("categories.team") },
  ] as const;

  const filteredPhotos =
    photoFilter === "all"
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category === photoFilter);

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={mediaGalleryImage}
        imageAlt={t("imageAlt")}
      />
      <MediaSubnav />

      <Section aria-labelledby="photos-heading">
        <ScrollReveal className="mb-8">
          <Eyebrow>{t("photosEyebrow")}</Eyebrow>
          <SectionHeading id="photos-heading">{t("photosTitle")}</SectionHeading>
        </ScrollReveal>

        <ScrollReveal className="mb-8 flex flex-wrap gap-2">
          {photoCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setPhotoFilter(cat.id)}
              aria-pressed={photoFilter === cat.id}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                photoFilter === cat.id ? "bg-accent text-accent-foreground" : "border border-border text-muted hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </ScrollReveal>

        <GalleryGrid
          images={filteredPhotos.map((p) => p.src)}
          title={t("gridTitle")}
        />
      </Section>

      <Section variant="surface" aria-labelledby="videos-heading">
        <ScrollReveal className="mb-10">
          <Eyebrow>{t("videosEyebrow")}</Eyebrow>
          <SectionHeading id="videos-heading">{t("videosTitle")}</SectionHeading>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {galleryVideos.map((video, i) => (
            <ScrollReveal key={video.id} delay={i * 0.05}>
              <article className="overflow-hidden rounded-2xl border border-border bg-background">
                {activeVideo === video.id ? (
                  <div className="relative aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video.id)}
                    className="group relative block w-full aspect-video"
                    aria-label={tEvents("playVideo", { title: video.title })}
                  >
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 50vw"
                      loading="lazy"
                    />
                    <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/40">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-2xl text-black">▶</span>
                    </div>
                    <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-0.5 text-xs text-white">
                      {video.duration}
                    </span>
                  </button>
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground">{video.title}</h3>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}
