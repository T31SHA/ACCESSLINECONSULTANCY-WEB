"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SENTRY_DSN) import("@sentry/nextjs").then((S) => S.captureException(error));
  }, [error]);
  return (
    <section className="container-site section">
      <h1 className="max-w-[16ch] text-h1">Something went wrong.</h1>
      <p className="mt-6 max-w-[52ch] text-lg text-ink-muted">Please try again, or email {site.email}.</p>
      <button onClick={reset} className="btn btn-terracotta mt-10">Try again</button>
    </section>
  );
}
