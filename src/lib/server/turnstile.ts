import "server-only";

/** Verifies a Cloudflare Turnstile token. Production fails closed when the secret is unset. */
export async function verifyTurnstile(token: string | undefined, ip?: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.NODE_ENV !== "production" || (process.env.EMAIL_DRY_RUN === "1" && process.env.ALLOW_EMAIL_DRY_RUN === "1");
  if (!token) return false;
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return process.env.NODE_ENV !== "production";
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return process.env.NODE_ENV !== "production";
  }
}
