import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import LocaleBootScript from "@/components/layout/LocaleBootScript";
import LocaleHtmlAttributes from "@/components/layout/LocaleHtmlAttributes";
import RootLayoutClient from "@/components/layout/RootLayoutClient";
import { routing, type Locale } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const site = messages.site as {
    title: string;
    description: string;
    name: string;
    legalName: string;
  };

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: site.title,
      template: `%s — ${site.name}`,
    },
    description: site.description,
    icons: { icon: "/favicon.svg" },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_AE" : "en_US",
      siteName: site.legalName,
      title: site.title,
      description: site.description,
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
    },
    robots: { index: true, follow: true },
    alternates: {
      languages: {
        en: `${getSiteUrl()}/en`,
        ar: `${getSiteUrl()}/ar`,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <LocaleBootScript locale={locale as Locale} />
      <LocaleHtmlAttributes />
      <RootLayoutClient>{children}</RootLayoutClient>
    </NextIntlClientProvider>
  );
}
