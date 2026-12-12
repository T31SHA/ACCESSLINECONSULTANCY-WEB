import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

type Payload = { _type?: string; slug?: string };

/**
 * Sanity GROQ-powered webhook → on-demand ISR.
 * Configure in sanity.io/manage: POST https://<site>/api/revalidate, projection `{_type, "slug": slug.current}`,
 * secret = SANITY_REVALIDATE_SECRET. The signature header is verified before anything is purged.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ error: "Revalidation is not configured." }, { status: 503 });

  const raw = await req.text();
  const supplied = req.headers.get("sanity-webhook-signature") ?? "";
  const match = /^t=(\d+)[, ]+v1=([A-Za-z0-9_-]+)$/.exec(supplied.trim());
  let valid = false;
  if (match && Number(match[1]) >= 1_609_459_200_000) {
    const expected = createHmac("sha256", secret.trim()).update(`${match[1]}.${raw}`).digest("base64url");
    const a = Buffer.from(expected); const b = Buffer.from(match[2]);
    valid = a.length === b.length && timingSafeEqual(a, b);
  }
  if (!valid) return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  let body: Payload | null;
  try { body = raw.trim() ? JSON.parse(raw) as Payload : null; } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (!body?._type) return NextResponse.json({ error: "Missing _type." }, { status: 400 });

  revalidateTag(body._type);
  revalidateTag("sanity");
  revalidatePath("/", "layout");
  return NextResponse.json({ revalidated: true, type: body._type, slug: body.slug ?? null, now: Date.now() });
}
