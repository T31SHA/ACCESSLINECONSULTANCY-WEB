import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Thank You: We Have Got Your Brief",
  description: "Thanks for contacting Accessline Consultancy Limited. A senior consultant will reply personally.",
  path: "/thank-you",
  noindex: true,
});

export default async function ThankYouPage() {
  const { calUrl } = await getSiteSettings();
  return (
    <section className="container-site section">
      <h1 className="max-w-[16ch] text-h1">Thank you. We are on it.</h1>
      <p className="mt-8 max-w-[52ch] text-lg text-ink-muted">A senior consultant will reply personally. Check your inbox for a confirmation.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        {calUrl && <a href={calUrl} target="_blank" rel="noopener noreferrer" className="btn btn-terracotta">Book a call</a>}
        <ButtonLink href="/work" variant="outline" size="lg">See our work</ButtonLink>
      </div>
    </section>
  );
}
