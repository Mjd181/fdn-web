import MediaPageShell from "@/components/layout/MediaPageShell";
import MediaGalleryContent from "@/components/sections/media/MediaGalleryContent";
import { mediaGalleryImage } from "@/config/media";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "media", path: "/media",
  image: mediaGalleryImage, });
}

export default async function MediaGalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "mediaGallery", path: "/media" },
 ]);
 const webPage = webPageJsonLd({
 title: `Media Gallery — ${siteConfig.name}`,
 description: `Media gallery for ${siteConfig.legalName}.`,
 path: "/media",
 });

 return (
 <MediaPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
 <MediaGalleryContent />
 </MediaPageShell>
 );
}
