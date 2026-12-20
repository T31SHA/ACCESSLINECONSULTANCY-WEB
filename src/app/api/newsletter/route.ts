import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { emailConfigured, notifyInbox } from "@/lib/server/email";
import { rateLimit } from "@/lib/server/rate-limit";
import { verifyTurnstile } from "@/lib/server/turnstile";
import { clientIp, formProtectionReady, sameOrigin } from "@/lib/server/request-guard";

export const runtime = "nodejs";

const body = z.object({
  email: z.email().trim().max(254),
  website: z.string().max(500).optional(),
  turnstileToken: z.string().max(4000).optional(),
}).strict();

export async function POST(req: NextRequest) {
  if (!formProtectionReady()) return NextResponse.json({ error: "Sign-up is temporarily unavailable. Please try again later." }, { status: 503 });
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  const ip = clientIp(req);
  if (!(await rateLimit(`nl:${ip ?? "anon"}`)).success) return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });
  if (parsed.data.website) return NextResponse.json({ ok: true });
  if (!(await verifyTurnstile(parsed.data.turnstileToken, ip))) {
    return NextResponse.json({ error: "Verification failed. Please refresh and try again." }, { status: 400 });
  }
  if (!emailConfigured()) return NextResponse.json({ error: "Sign-up is temporarily unavailable. Please try again later." }, { status: 503 });

  const email = parsed.data.email.toLowerCase();
  const sent = await notifyInbox(`Newsletter signup: ${email}`, "Newsletter signup", { Email: email, "Submitted at": new Date() }, email);
  if (!sent) return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
