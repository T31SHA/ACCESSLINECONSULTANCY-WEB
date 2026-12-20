import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { getCaseStudies, getIndustries, getIndustry, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = true;
export const generateStaticParams = async () => (await getIndustries()).map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = await getIndustry((await params).slug);
  if (!i) return {};
  return pageMetadata({ ...i.seo, path: `/industries/${i.slug}` });
}

export default async function IndustryPage({ params }: Props) {
  const ind = await getIndustry((await params).slug);
  if (!ind) notFound();
  const [caseStudies, services] = await Promise.all([getCaseStudies(), getServices()]);
  const related = caseStudies.filter((c) => c.industry === ind.slug);
  const used = new Set(related.flatMap((c) => c.services));
  const disciplines = used.size ? services.filter((s) => used.has(s.slug)) : services;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }, { name: ind.title, path: `/industries/${ind.slug}` }]}
        title={ind.title}
        lede={ind.short}
      />
      <section className="bg-paper" aria-labelledby="challenges-title">
        <div className="container-site band grid gap-12 lg:grid-cols-12">
          <h2 id="challenges-title" className="text-h2 lg:col-span-5">The challenges</h2>
          <ul className="lg:col-span-7">
            {ind.challenges.map((c) => (
              <li key={c} className="border-t border-[var(--line)] py-6 text-xl">{c}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="theme-charcoal bg-charcoal text-ink-on-dark" aria-labelledby="approach-title">
        <div className="container-site band grid gap-8 lg:grid-cols-12">
          <h2 id="approach-title" className="text-h3 lg:col-span-4">Our approach</h2>
          <p className="text-h2 font-medium lg:col-span-8">{ind.approach}</p>
        </div>
      </section>
      <section className="bg-paper" aria-labelledby="disciplines-title">
        <div className="container-site band">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="disciplines-title" className="text-h3">Disciplines we bring to {ind.title.toLowerCase()}</h2>
            <Link href="/services" className="text-action">All services</Link>
          </div>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {disciplines.map((d) => (
              <li key={d.slug} className="border-t border-[var(--line)] py-5">
                <Link href={`/services/${d.slug}`} className="font-semibold hover:underline">{d.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {related.length > 0 && (
        <section className="theme-limestone bg-limestone">
          <div className="container-site band">
            <h2 className="mb-8 text-h2">{ind.title} in practice</h2>
            {related.map((c) => (
              <article key={c.slug} className="border-t border-[var(--line)] py-6">
                <h3 className="text-xl"><Link href={`/work/${c.slug}`} className="hover:underline">{c.title}</Link></h3>
                <p className="mt-2 text-ink-muted">{c.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
