import ContactPageShell from "@/components/layout/ContactPageShell";
import OfficeDetailContent from "@/components/sections/contact/OfficeDetailContent";
import { getAllOfficeSlugs, getOfficeBySlug } from "@/config/contact";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { createLocalizedDynamicMetadata } from "@/lib/i18n/metadata";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { localBusinessJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllOfficeSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const office = getOfficeBySlug(slug);
  if (!office) return {};

  return createLocalizedDynamicMetadata({
    locale,
    title: office.name,
    description: `${office.name} — ${office.address}. Contact ${office.phone} or ${office.email}.`,
    path: `/offices/${slug}`,
    image: office.ogImage,
    keywords: [office.city, office.country, "FDN office", office.name],
  });
}

export default async function OfficeDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const office = getOfficeBySlug(slug);
  if (!office) notFound();

  const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
    { kind: "home" },
    { kind: "nav", key: "contact", path: "/contact" },
    { kind: "nav", key: "offices", path: "/offices" },
    { kind: "label", name: office.name, path: `/offices/${slug}` },
  ]);
  const webPage = webPageJsonLd({
    title: `${office.name} — ${siteConfig.name}`,
    description: `${office.name} office of ${siteConfig.legalName}.`,
    path: `/offices/${slug}`,
  });
  const localBusiness = localBusinessJsonLd({
    name: office.name,
    address: office.address,
    city: office.city,
    country: office.country,
    phone: office.phone,
    email: office.email,
    path: `/offices/${slug}`,
    image: office.ogImage,
    coordinates: office.coordinates,
  });

  return (
    <ContactPageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <OfficeDetailContent office={office} />
    </ContactPageShell>
  );
}
