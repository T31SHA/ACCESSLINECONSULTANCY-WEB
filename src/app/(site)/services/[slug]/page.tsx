import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/blocks/accordion";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { getCaseStudies, getService, getServices } from "@/lib/content";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = true;
export const generateStaticParams = async () => (await getServices()).map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ ...s.seo, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const s = await getService((await params).slug);
  if (!s) notFound();
  const caseStudies = await getCaseStudies();
  const related = caseStudies.filter((c) => c.services.includes(s.slug)).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      {s.faqs.length > 0 && <JsonLd data={faqSchema(s.faqs)} />}
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]}
        title={s.title}
        lede={s.short}
      >
        <div className="mt-10"><ButtonLink href={`/contact?service=${s.slug}`} size="lg">Discuss your brief</ButtonLink></div>
      </PageHero>

      <section className="bg-paper">
        <div className="container-site band grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-h3">The problem</h2>
            <p className="mt-4 text-lg text-ink-muted">{s.problem}</p>
          </div>
          <div>
            <h2 className="text-h3">The outcome</h2>
            <p className="mt-4 text-lg text-ink-muted">{s.outcome}</p>
          </div>
        </div>
      </section>

      <section className="theme-limestone bg-limestone">
        <div className="container-site band grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2">What you get</h2>
          </div>
          <ul className="lg:col-span-7">
            {s.deliverables.map((d) => (
              <li key={d} className="border-t border-[var(--line)] py-5">{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-site band">
          <h2 className="mb-10 text-h2">How it runs</h2>
          <ol className="grid border-y border-[var(--line)] md:grid-cols-2 lg:grid-cols-4">
            {s.process.map((p, i) => (
              <li key={p.title} className={`py-8 lg:px-6 ${i > 0 ? "border-t border-[var(--line)] lg:border-t-0 lg:border-l" : ""}`}>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-2 text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="theme-charcoal bg-charcoal text-ink-on-dark">
          <div className="container-site band">
            <h2 className="mb-8 text-h2">Related programme structures</h2>
            <div className="border-t border-[var(--line)]">
              {related.map((c) => (
                <article key={c.slug} className="border-b border-[var(--line)] py-7">
                  <h3 className="text-xl"><Link href={`/work/${c.slug}`} className="hover:underline">{c.title}</Link></h3>
                  <p className="mt-2 text-ink-on-dark-muted">{c.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.faqs.length > 0 && (
        <section className="bg-paper">
          <div className="container-site band grid gap-12 lg:grid-cols-12">
            <h2 className="text-h2 lg:col-span-4">Questions</h2>
            <div className="lg:col-span-8"><Accordion items={s.faqs} /></div>
          </div>
        </section>
      )}

      <CtaBand title={`Discuss ${s.title.toLowerCase()} with our Nairobi team.`} />
    </>
  );
}
