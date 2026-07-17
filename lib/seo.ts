import { aboutImages } from "@/config/about";
import { homepageImages } from "@/config/homepage";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fdn.org";

export function getSiteUrl() {
  return siteUrl.replace(/\/$/, "");
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  image = aboutImages.og,
  keywords = [],
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} — ${siteConfig.name}`;
  const url = `${getSiteUrl()}${path}`;

  return {
    title: fullTitle,
    description,
    keywords: [siteConfig.name, siteConfig.legalName, ...keywords],
    authors: [{ name: siteConfig.legalName }],
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: siteConfig.legalName,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
    alternates: { canonical: url },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${getSiteUrl()}${item.path}`,
    })),
  };
}

export function webPageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: `${getSiteUrl()}${path}`,
    isPartOf: { "@type": "WebSite", name: siteConfig.legalName, url: getSiteUrl() },
    publisher: { "@type": "Organization", name: siteConfig.legalName },
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  image,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${getSiteUrl()}${path}`,
    image,
    provider: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
    areaServed: "Worldwide",
  };
}

export function projectJsonLd({
  name,
  description,
  path,
  image,
  location,
  client,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  location: string;
  client: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url: `${getSiteUrl()}${path}`,
    image,
    locationCreated: {
      "@type": "Place",
      name: location,
    },
    creator: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
    sponsor: {
      "@type": "Organization",
      name: client,
    },
  };
}

export function jobPostingJsonLd(job: {
  title: string;
  description: string;
  path: string;
  datePosted: string;
  employmentType: string;
  location: string;
  country: string;
  salaryRange?: string;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    url: `${getSiteUrl()}${job.path}`,
    datePosted: job.datePosted,
    employmentType: job.employmentType,
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.legalName,
      sameAs: getSiteUrl(),
      logo: `${getSiteUrl()}/assets/logo-full.png`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: job.country === "Remote" ? "Worldwide" : job.country,
      },
    },
  };

  if (job.salaryRange) {
    schema.baseSalary = {
      "@type": "MonetaryAmount",
      currency: "AED",
      value: { "@type": "QuantitativeValue", value: job.salaryRange },
    };
  }

  return schema;
}

export function createArticleMetadata({
  title,
  description,
  path,
  image,
  publishedDate,
  authorName,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedDate: string;
  authorName: string;
  keywords?: string[];
}): Metadata {
  const base = createPageMetadata({ title, description, path, image, keywords });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: publishedDate,
      authors: [authorName],
    },
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedDate: string;
  authorName: string;
  tags: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${getSiteUrl()}${article.path}`,
    image: article.image,
    datePublished: article.publishedDate,
    author: {
      "@type": "Person",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      logo: { "@type": "ImageObject", url: `${getSiteUrl()}/logo.svg` },
    },
    keywords: article.tags.join(", "),
    mainEntityOfPage: `${getSiteUrl()}${article.path}`,
  };
}

export function createHomeMetadata(): Metadata {
  return {
    title: siteConfig.title,
    description: siteConfig.description,
    keywords: [
      "FDN",
      "Future Dimensions National",
      "enterprise solutions",
      "technology",
      "construction",
      "oil and gas",
      "AI",
      "cybersecurity",
      "sustainability",
    ],
    authors: [{ name: siteConfig.legalName }],
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://fdn.org",
      siteName: siteConfig.legalName,
      title: siteConfig.title,
      description: siteConfig.description,
      images: [
        {
          url: homepageImages.og,
          width: 1200,
          height: 630,
          alt: `${siteConfig.legalName} — Corporate Headquarters`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
      images: [homepageImages.og],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: "https://fdn.org",
    logo: `${getSiteUrl()}/assets/logo-full.png`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Muscat",
      addressCountry: "OM",
      streetAddress: siteConfig.address,
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
    foundingDate: "2025",
    areaServed: "Sultanate of Oman",
  };
}

export function localBusinessJsonLd(office: {
  name: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  path: string;
  image?: string;
  coordinates: { lat: number; lng: number };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${siteConfig.legalName} — ${office.name}`,
    image: office.image,
    url: `${getSiteUrl()}${office.path}`,
    telephone: office.phone,
    email: office.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressCountry: office.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: office.coordinates.lat,
      longitude: office.coordinates.lng,
    },
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
  };
}
