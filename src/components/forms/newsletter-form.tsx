"use client";

import { useCallback, useState } from "react";
import { track } from "@/lib/analytics";
import { Turnstile } from "./turnstile";

export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [token, setToken] = useState<string>();
  const [active, setActive] = useState(false);
  const onToken = useCallback((t: string) => setToken(t), []);

  return (
    <form
      noValidate
      onFocus={() => setActive(true)}
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setState("loading");
        const res = await fetch("/api/newsletter", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: fd.get("email"), website: fd.get("website") || undefined, turnstileToken: token }),
        }).catch(() => null);
        if (res?.ok) { setState("ok"); setMsg("Thanks, you are on the list."); track("Newsletter Signup"); }
        else { setState("error"); setMsg((await res?.json().catch(() => null))?.error ?? "Something went wrong. Try again."); }
      }}
    >
      <div className="flex border border-[var(--line)] focus-within:border-ochre">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="you@organisation.com"
          className="min-h-12 w-full bg-transparent px-4 text-[0.9375rem] placeholder:text-[var(--fg-muted)] focus-visible:outline-none" />
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button type="submit" disabled={state === "loading"}
          className="btn btn-terracotta min-h-12 shrink-0 px-4">
          Subscribe
        </button>
      </div>
      <Turnstile active={active} onToken={onToken} />
      <p aria-live="polite" className="mt-2 min-h-5 text-sm text-[var(--fg-muted)]">{msg}</p>
    </form>
  );
}
