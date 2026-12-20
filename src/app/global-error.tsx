"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SENTRY_DSN) import("@sentry/nextjs").then((S) => S.captureException(error));
  }, [error]);
  return (
    <html lang="en-KE">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#FAFAF8", color: "#161412", padding: "15vh 24px" }}>
        <main style={{ maxWidth: 560, margin: "0 auto" }}>
          <h1 style={{ fontSize: 40, lineHeight: 1.1 }}>Something went wrong.</h1>
          <p style={{ color: "#57524C" }}>Please try again. If it keeps happening, email {site.email}.</p>
          <button onClick={reset} style={{ marginTop: 24, minHeight: 44, padding: "0 24px", borderRadius: 2, border: 0, background: "#B84A27", color: "#fff", fontWeight: 600 }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
