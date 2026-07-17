"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import CompanyLogo from "@/components/layout/CompanyLogo";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import NavDropdown from "@/components/layout/NavDropdown";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Link, usePathname } from "@/i18n/navigation";
import {
  aboutNavLinks,
  homeNavLinks,
  navLinks,
  servicesNavLinks,
} from "@/config/site";
import { cn } from "@/lib/cn";
import { motion, useReducedMotion } from "framer-motion";

export default function Navbar() {
  const t = useTranslations("nav");
  const tSite = useTranslations("site");
  const tCommon = useTranslations("common");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const links = isHome ? homeNavLinks : navLinks;
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const contactHref = isHome ? "/#contact" : "/contact";
  const glassActive = scrolled || !isHome || mobileOpen;

  const aboutItems = aboutNavLinks.map((link) => ({
    href: link.href,
    label: t(link.key),
  }));

  const serviceItems = servicesNavLinks.map((link) => ({
    href: link.href,
    label: t(link.key),
  }));

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          glassActive
            ? "glass-nav border-b border-border/80 shadow-sm"
            : "border-b border-transparent bg-transparent",
        )}
        initial={prefersReducedMotion ? false : { y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[5rem] max-w-7xl items-center justify-between gap-4 px-container-x lg:h-[5.5rem]"
        >
          <CompanyLogo
            englishName={tSite("legalName")}
            arabicName={tSite("arabicLegalName")}
            ariaLabel={`${tSite("legalName")} ${tCommon("home")}`}
            variant="header"
          />

          <ul className="hidden items-center gap-8 xl:gap-10 lg:flex" role="list">
            {links.map((link) => {
              if (link.key === "about") {
                return (
                  <NavDropdown
                    key={`${link.href}-${pathname}`}
                    menuKey={`about-${pathname}`}
                    label={t(link.key)}
                    items={aboutItems}
                    isActive={pathname.startsWith("/about") || pathname.startsWith("/vision") || pathname.startsWith("/mission") || pathname.startsWith("/values") || pathname.startsWith("/company")}
                  />
                );
              }
              if (link.key === "services") {
                return (
                  <NavDropdown
                    key={`${link.href}-${pathname}`}
                    menuKey={`services-${pathname}`}
                    label={t(link.key)}
                    items={serviceItems}
                    isActive={pathname.startsWith("/services")}
                  />
                );
              }
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium tracking-wide text-muted transition-colors duration-300 hover:text-foreground"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3 lg:gap-4">
            <LanguageSwitcher className="hidden lg:flex" />

            <ButtonLink
              href={contactHref}
              size="sm"
              variant="primary"
              className="hidden sm:inline-flex"
            >
              {t("contact")}
            </ButtonLink>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-foreground/30 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </motion.header>

      {mobileOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 lg:hidden"
        >
          <button
            type="button"
            className="absolute inset-0 bg-foreground/10 backdrop-blur-sm"
            aria-label="Close menu overlay"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-x-0 top-[4.5rem] max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-border glass-nav p-8 shadow-md">
            <LanguageSwitcher className="mb-8" />
            <ul className="space-y-6" role="list">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-lg font-medium text-foreground"
                    onClick={() => setMobileOpen(false)}
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
              <li className="border-t border-border pt-4">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">{t("services")}</p>
                <ul className="space-y-3 pl-2" role="list">
                  {serviceItems.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-sm text-muted" onClick={() => setMobileOpen(false)}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="pt-4">
                <ButtonLink href={contactHref} className="w-full justify-center" onClick={() => setMobileOpen(false)}>
                  {t("contact")}
                </ButtonLink>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
