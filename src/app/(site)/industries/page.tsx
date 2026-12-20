import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { getIndustries } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve Across Africa",
  description: "Sector-fluent communications for corporates, NGOs, government, health, education, technology, sustainability, FMCG and financial services.",
  path: "/industries",
});

export default async function IndustriesPage() {
  const industries = await getIndustries();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        title="Fluent across eleven sectors of enterprise and public life."
        lede="Every sector has its own regulators, audiences and unwritten rules. Our strategists know them."
      />
      <section className="bg-paper">
        <div className="container-site band">
          <div className="grid border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {industries.map((ind) => (
              <article key={ind.slug} className="border-b border-[var(--line)] py-7">
                <h2 className="text-xl font-semibold">
                  <Link href={`/industries/${ind.slug}`} className="hover:underline hover:underline-offset-4">{ind.title}</Link>
                </h2>
                <p className="mt-2.5 text-sm leading-[1.62] text-ink-muted">{ind.short}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
