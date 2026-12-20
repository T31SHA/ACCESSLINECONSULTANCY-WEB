import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Work | Communications Case Archive",
  description: "Illustrative programme structures from Accessline Consultancy Limited, published with a clear verification standard.",
  path: "/work",
});

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Work", path: "/work" }]}
        title="Case archive structured around clarity and restraint."
        lede="Each engagement is presented with the challenge, the strategic approach, and the verified result. All illustrative case entries below await client-approved names and audited figures prior to publication."
      />
      <section className="bg-paper">
        <div className="container-site band">
          <div className="border-t border-[var(--line)]">
            {caseStudies.map((cs) => (
              <article key={cs.slug} className="grid gap-6 border-b border-[var(--line)] py-9 lg:grid-cols-[240px_minmax(0,1.4fr)_minmax(0,0.75fr)]">
                <p className="text-sm font-semibold text-terracotta">{cs.client}</p>
                <div>
                  <h2 className="text-2xl font-semibold">
                    <Link href={`/work/${cs.slug}`} className="hover:underline hover:underline-offset-4">{cs.title}</Link>
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted">{cs.challenge}</p>
                </div>
                <div className="text-sm leading-[1.6] text-ink-muted">
                  <strong className="mb-1 block text-[13px] font-semibold text-ink">Client confirmation pending</strong>
                  {cs.publicationStatus}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-6 border-t border-[var(--line)] pt-7 lg:grid-cols-[240px_minmax(0,1fr)]">
            <h2 className="text-lg font-semibold">Verification standard</h2>
            <p className="max-w-[68ch] text-[15px] leading-[1.65] text-ink-muted">Accessline does not publish invented metrics or placeholder client logos. Named engagements and audited outcomes are added only with formal partner clearance.</p>
          </div>
        </div>
      </section>
      <CtaBand title="Your outcome next?" />
    </>
  );
}
