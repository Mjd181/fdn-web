import CompanyLogo from "@/components/layout/CompanyLogo";
import { getTranslations } from "next-intl/server";
import {
  aboutNavLinks,
  footerQuickLinks,
  servicesNavLinks,
  siteConfig,
} from "@/config/site";
import { Link } from "@/i18n/navigation";
import {
  IconInstagram,
  IconLinkedIn,
  IconTwitter,
  IconYoutube,
} from "@/lib/icons";

const socialLinks = [
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: IconLinkedIn },
  { href: siteConfig.social.twitter, label: "Twitter", icon: IconTwitter },
  { href: siteConfig.social.instagram, label: "Instagram", icon: IconInstagram },
  { href: siteConfig.social.youtube, label: "YouTube", icon: IconYoutube },
] as const;

export default async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tSite = await getTranslations("site");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-container-x py-24 lg:py-32">
        <div className="grid gap-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <CompanyLogo
              englishName={tSite("legalName")}
              arabicName={tSite("arabicLegalName")}
              ariaLabel={tSite("legalName")}
              variant="footer"
              href={null}
            />
            <p className="mt-8 max-w-sm text-base leading-relaxed text-muted">
              {tSite("footerTagline")}
            </p>
            <div className="mt-10 flex gap-4" role="list" aria-label={t("followUs")}>
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tSite("name")} ${label}`}
                  className="flex h-10 w-10 items-center justify-center border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-foreground">
              {t("explore")}
            </h3>
            <ul className="mt-6 space-y-4" role="list">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-foreground">
              {t("services")}
            </h3>
            <ul className="mt-6 space-y-4" role="list">
              {servicesNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-foreground">
              {t("about")}
            </h3>
            <ul className="mt-6 space-y-4" role="list">
              {aboutNavLinks.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-foreground">
              {t("contact")}
            </h3>
            <address className="mt-6 space-y-4 not-italic">
              <p className="text-sm leading-relaxed text-muted">{tSite("address")}</p>
              <p>
                <a
                  href={`mailto:${tSite("email")}`}
                  dir="ltr"
                  className="inline-block text-sm text-muted transition-colors hover:text-foreground"
                >
                  {tSite("email")}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${tSite("phone").replace(/\s/g, "")}`}
                  dir="ltr"
                  className="inline-block text-sm text-muted transition-colors hover:text-foreground"
                >
                  {tSite("phone")}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-border px-container-x py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted">
            {t("copyright", { year })}
          </p>
          <div className="flex gap-10 text-xs text-muted">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
