import { siteConfig } from "@/config/site";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("common");

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      role="status"
      aria-live="polite"
      aria-label={t("loadingPage")}
    >
      <div className="flex flex-col items-center gap-8">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 border border-border" />
          <div className="absolute inset-0 animate-spin border-2 border-transparent border-t-accent" />
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-muted">
          {siteConfig.name}
        </p>
      </div>
    </div>
  );
}
