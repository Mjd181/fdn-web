"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const PublicWidgets = dynamic(() => import("@/components/layout/PublicWidgets"), { ssr: false });

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
  const t = useTranslations("common");

  return (
    <>
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        {t("skipToContent")}
      </Link>
      {children}
      <PublicWidgets />
    </>
  );
}
