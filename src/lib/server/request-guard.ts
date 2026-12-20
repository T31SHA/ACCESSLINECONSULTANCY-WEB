import "server-only";
import type { NextRequest } from "next/server";

const isProd = () => process.env.NODE_ENV === "production";

/** Production form posts fail closed when Turnstile or Upstash is missing. Dev, unit tests and the dry-run E2E harness stay usable. */
export function formProtectionReady() {
  if (!isProd()) return true;
  if (process.env.EMAIL_DRY_RUN === "1" && process.env.ALLOW_EMAIL_DRY_RUN === "1") return true;
  return Boolean(
    process.env.TURNSTILE_SECRET_KEY &&
      process.env.UPSTASH_REDIS_REST_URL &&
      process.env.UPSTASH_REDIS_REST_TOKEN,
  );
}

/**
 * Client IP for rate limiting. Hostinger terminates TLS and sets x-real-ip / x-forwarded-for.
 * Never trust spoofable cf-connecting-ip. Prefer the proxy-authored x-real-ip, then the last
 * X-Forwarded-For hop added by the trusted reverse proxy.
 */
export function clientIp(req: NextRequest): string | null {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = req.headers.get("x-forwarded-for");
  if (!forwarded) return null;
  const hops = forwarded.split(",").map((part) => part.trim()).filter(Boolean);
  return hops.at(-1) ?? null;
}

function allowedOrigins(req: NextRequest) {
  const origins = new Set<string>([req.nextUrl.origin]);
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try { origins.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).origin); } catch { /* ignore invalid site URL */ }
  }
  if (!isProd()) origins.add("http://localhost:3000");
  return origins;
}

/** Browser form POSTs must present a matching Origin or Referer. Production rejects missing both. */
export function sameOrigin(req: NextRequest) {
  const source = req.headers.get("origin") ?? req.headers.get("referer");
  if (!source) return !isProd() || (process.env.EMAIL_DRY_RUN === "1" && process.env.ALLOW_EMAIL_DRY_RUN === "1");
  try {
    return allowedOrigins(req).has(new URL(source).origin);
  } catch {
    return false;
  }
}
