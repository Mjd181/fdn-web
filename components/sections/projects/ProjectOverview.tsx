"use client";

import { GalleryGrid } from "@/components/ui/ImageLightbox";
import { ParallaxImage, ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, Lead, SectionHeading } from "@/components/ui/Typography";
import type { Project } from "@/config/projects";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function ProjectOverview({ project }: { project: Project }) {
  const t = useTranslations("projectsUi.overview");

  const meta = [
    { label: t("meta.client"), value: project.client },
    { label: t("meta.industry"), value: project.industry },
    { label: t("meta.location"), value: `${project.location}, ${project.country}` },
    { label: t("meta.duration"), value: project.duration },
    { label: t("meta.year"), value: String(project.year) },
  ];

  return (
    <>
      <Section id="overview" aria-labelledby="project-overview-heading">
        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <SectionHeading id="project-overview-heading">{project.title}</SectionHeading>
            <Lead className="mt-6">{project.description}</Lead>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              {meta.map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-surface p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <ParallaxImage className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={project.gallery[0] ?? project.heroImage}
                alt={t("primaryViewAlt", { title: project.title })}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </Section>

      <Section variant="surface" aria-labelledby="services-delivered-heading">
        <ScrollReveal>
          <Eyebrow>{t("scopeEyebrow")}</Eyebrow>
          <SectionHeading id="services-delivered-heading">{t("scopeTitle")}</SectionHeading>
          <ul className="mt-8 flex flex-wrap gap-3" role="list">
            {project.servicesDelivered.map((service) => (
              <li
                key={service}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
              >
                {service}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </Section>
    </>
  );
}

export function ProjectGallerySection({ project }: { project: Project }) {
  const t = useTranslations("projectsUi.overview");

  return (
    <Section id="gallery" aria-labelledby="gallery-heading">
      <ScrollReveal className="mb-10">
        <Eyebrow>{t("galleryEyebrow")}</Eyebrow>
        <SectionHeading id="gallery-heading">{t("galleryTitle")}</SectionHeading>
        <BodyText className="mt-4">{t("galleryHint")}</BodyText>
      </ScrollReveal>
      <GalleryGrid images={project.gallery} title={project.title} />
    </Section>
  );
}
