import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { servicePillars } from "@/content/site";
import { getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "PR, Strategy and Communications Services",
  description: "PR and media relations, strategic communications, SBCC, research, training, events and creative: one integrated team in Nairobi.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  const labelFor = (slug: string) => servicePillars.find((p) => (p.slugs as readonly string[]).includes(slug))?.label ?? "";
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        title="Ten disciplines operating under one editorial standard."
        lede="From boardroom strategy and crisis media relations to community-level social behaviour change and rigorous evaluation frameworks, every Accessline practice works together to build enduring public trust."
      />
      <section className="bg-paper">
        <div className="container-site band">
          <div className="grid gap-x-14 md:grid-cols-2">
            {services.map((s) => (
              <article key={s.slug} className="border-b border-[var(--line)] py-7">
                <div className="mb-2.5 flex items-baseline justify-between gap-4">
                  <h2 className="text-[21px] font-semibold">
                    <Link href={`/services/${s.slug}`} className="hover:underline hover:underline-offset-4">{s.title}</Link>
                  </h2>
                  <span className="whitespace-nowrap text-[13px] font-semibold text-terracotta">{labelFor(s.slug)}</span>
                </div>
                <p className="text-[15px] leading-[1.62] text-ink-muted">{s.short}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] pt-7">
            <p className="text-ink-muted">Need a tailored multi-disciplinary proposal for a tender, launch, or multi-county programme?</p>
            <ButtonLink href="/contact">Discuss your brief</ButtonLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
