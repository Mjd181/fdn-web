"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
        <p className="text-eyebrow uppercase tracking-[0.28em] text-accent">Error</p>
        <h1 className="mt-6 text-3xl font-medium">Something went wrong</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          An unexpected error occurred. Please try again or contact support if the
          problem persists.
        </p>
        <button
          type="button"
          onClick={reset}
          className="btn-premium mt-10 rounded-lg px-8 py-3 text-sm font-medium uppercase tracking-[0.12em]"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
