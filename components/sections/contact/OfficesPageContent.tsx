"use client";

import dynamic from "next/dynamic";
import ContactSubnav from "@/components/layout/ContactSubnav";
import PageHero from "@/components/sections/about/PageHero";
import { contactImages, offices } from "@/config/contact";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { useTranslations } from "next-intl";

const OfficesDirectory = dynamic(() => import("./OfficesDirectory"));
const OfficeMap = dynamic(() => import("@/components/contact/OfficeMap"), {
  ssr: false,
  loading: () => <MapLoading />,
});

function MapLoading() {
  const t = useTranslations("contactUi.hub");
  return (
    <div className="flex h-[400px] items-center justify-center rounded-2xl bg-surface">
      <p className="text-sm text-muted">{t("loadingMap")}</p>
    </div>
  );
}

export default function OfficesPageContent() {
  const t = useTranslations("contactUi.offices.hub");

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={contactImages.offices}
        imageAlt={t("imageAlt")}
        fullHeight
      >
        <ButtonLink href="#offices" size="lg">
          {t("browseOffices")}
        </ButtonLink>
      </PageHero>

      <ContactSubnav />

      <Section aria-labelledby="offices-map-heading" spacing="compact">
        <ScrollReveal className="mb-8 max-w-2xl">
          <h2 id="offices-map-heading" className="text-sm font-semibold uppercase tracking-wider text-accent">
            {t("mapEyebrow")}
          </h2>
          <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
            {t("mapTitle")}
          </p>
        </ScrollReveal>
        <ScrollReveal>
          <div className="h-[450px] overflow-hidden rounded-2xl border border-border">
            <OfficeMap offices={offices} zoom={3} />
          </div>
        </ScrollReveal>
      </Section>

      <OfficesDirectory offices={offices} />
    </>
  );
}
