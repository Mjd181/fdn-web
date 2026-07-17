"use client";

import dynamic from "next/dynamic";
import ContactSubnav from "@/components/layout/ContactSubnav";
import PageHero from "@/components/sections/about/PageHero";
import BusinessHours from "@/components/sections/contact/BusinessHours";
import type { Office } from "@/config/contact";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { BodyText, Eyebrow, SectionHeading } from "@/components/ui/Typography";
import Image from "next/image";
import { useTranslations } from "next-intl";

const OfficeMap = dynamic(() => import("@/components/contact/OfficeMap"), {
  ssr: false,
  loading: () => <MapLoading />,
});

function MapLoading() {
  const t = useTranslations("contactUi.offices.detail");
  return (
    <div className="flex h-[400px] items-center justify-center rounded-2xl bg-surface">
      <p className="text-sm text-muted">{t("loadingMap")}</p>
    </div>
  );
}

type OfficeDetailContentProps = {
  office: Office;
};

function getDirectionsUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export default function OfficeDetailContent({ office }: OfficeDetailContentProps) {
  const t = useTranslations("contactUi.offices.detail");
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");

  return (
    <>
      <div className="mx-auto max-w-7xl px-container-x pt-6">
        <Breadcrumbs
          items={[
            { name: tCommon("home"), path: "/" },
            { name: tNav("offices"), path: "/offices" },
            { name: office.name, path: `/offices/${office.slug}` },
          ]}
        />
      </div>

      <PageHero
        eyebrow={`${office.city}, ${office.country}`}
        title={office.name}
        description={office.address}
        image={office.heroImage}
        imageAlt={t("exteriorAlt", { name: office.name })}
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink
            href={getDirectionsUrl(office.coordinates.lat, office.coordinates.lng)}
            external
            size="lg"
          >
            {t("getDirections")}
          </ButtonLink>
          <ButtonLink href={`mailto:${office.email}`} size="lg" variant="secondary">
            {t("emailOffice")}
          </ButtonLink>
        </div>
      </PageHero>

      <ContactSubnav />

      <Section aria-labelledby="office-details-heading">
        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <Eyebrow>{t("contactEyebrow")}</Eyebrow>
            <SectionHeading id="office-details-heading" className="mb-6">
              {t("contactTitle")}
            </SectionHeading>
            <dl className="space-y-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t("fields.address")}</dt>
                <dd className="mt-1 text-sm text-foreground">{office.address}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t("fields.phone")}</dt>
                <dd className="mt-1">
                  <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="text-sm text-accent">
                    {office.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t("fields.email")}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${office.email}`} className="text-sm text-accent">
                    {office.email}
                  </a>
                </dd>
              </div>
              {office.whatsapp && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t("fields.whatsapp")}</dt>
                  <dd className="mt-1 text-sm text-foreground">{office.whatsapp}</dd>
                </div>
              )}
            </dl>
          </ScrollReveal>

          <ScrollReveal>
            <Eyebrow>{t("leadershipEyebrow")}</Eyebrow>
            <SectionHeading className="mb-6">{t("leadershipTitle")}</SectionHeading>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-base font-semibold text-foreground">{office.managementContact.name}</p>
              <p className="text-sm text-muted">{office.managementContact.title}</p>
              <div className="mt-4 space-y-1">
                <a href={`mailto:${office.managementContact.email}`} className="block text-sm text-accent">
                  {office.managementContact.email}
                </a>
                <a href={`tel:${office.managementContact.phone.replace(/\s/g, "")}`} className="block text-sm text-muted hover:text-foreground">
                  {office.managementContact.phone}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Section>

      <BusinessHours hours={office.businessHours} title={t("cityHours", { city: office.city })} />

      <Section aria-labelledby="gallery-heading" variant="surface">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("galleryEyebrow")}</Eyebrow>
          <SectionHeading id="gallery-heading">{t("galleryTitle")}</SectionHeading>
        </ScrollReveal>
        <StaggerReveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {office.gallery.map((img) => (
            <StaggerItem key={img.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  className="object-cover transition-transform duration-slow hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Section>

      <Section aria-labelledby="map-heading">
        <ScrollReveal className="mb-8 max-w-2xl">
          <Eyebrow>{t("locationEyebrow")}</Eyebrow>
          <SectionHeading id="map-heading">{t("locationTitle")}</SectionHeading>
        </ScrollReveal>
        <ScrollReveal>
          <div className="h-[450px] overflow-hidden rounded-2xl border border-border">
            <OfficeMap offices={[office]} singleOffice activeSlug={office.slug} />
          </div>
        </ScrollReveal>
      </Section>

      <Section aria-labelledby="landmarks-heading" variant="surface" spacing="compact">
        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <Eyebrow>{t("nearbyEyebrow")}</Eyebrow>
            <SectionHeading id="landmarks-heading">{t("nearbyTitle")}</SectionHeading>
            <ul className="mt-4 space-y-2" role="list">
              {office.nearbyLandmarks.map((landmark) => (
                <li key={landmark} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {landmark}
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal>
            <Eyebrow>{t("directionsEyebrow")}</Eyebrow>
            <SectionHeading>{t("directionsTitle")}</SectionHeading>
            <BodyText className="mt-4">{office.directions}</BodyText>
            <div className="mt-6">
              <ButtonLink
                href={getDirectionsUrl(office.coordinates.lat, office.coordinates.lng)}
                external
              >
                {t("openInMaps")}
              </ButtonLink>
            </div>
          </ScrollReveal>
        </div>
      </Section>
    </>
  );
}
