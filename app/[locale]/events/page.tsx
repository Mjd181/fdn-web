import MediaPageShell from "@/components/layout/MediaPageShell";
import EventsPageContent from "@/components/sections/media/EventsPageContent";
import { eventsHubImage } from "@/config/media";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLdForLocale } from "@/lib/i18n/breadcrumbs";
import { createLocalizedPageMetadata } from "@/lib/i18n/metadata";
import { organizationJsonLd, webPageJsonLd } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return createLocalizedPageMetadata({ locale, pageKey: "events", path: "/events",
  image: eventsHubImage, });
}

export default async function EventsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
 const breadcrumbs = await breadcrumbJsonLdForLocale(locale, [
   { kind: "home" },
   { kind: "nav", key: "events", path: "/events" },
 ]);
 const webPage = webPageJsonLd({
 title: `Events — ${siteConfig.name}`,
 description: `Events calendar for ${siteConfig.legalName}.`,
 path: "/events",
 });

 return (
 <MediaPageShell>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
 <EventsPageContent />
 </MediaPageShell>
 );
}
