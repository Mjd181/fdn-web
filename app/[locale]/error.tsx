"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("common");

  useEffect(() => {
    console.error("[Error]", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-6 py-24 text-center">
      <p className="text-eyebrow uppercase tracking-[0.28em] text-accent">{t("error")}</p>
      <h1 className="mt-6 text-3xl font-medium text-foreground">{t("error")}</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        {t("errorDescription")}
      </p>
      <button
        type="button"
        onClick={reset}
        className="btn-premium mt-10 rounded-lg px-8 py-3 text-sm font-medium uppercase tracking-[0.12em]"
      >
        {t("tryAgain")}
      </button>
    </div>
  );
}
