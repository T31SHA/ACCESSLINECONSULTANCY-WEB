import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { getCaseStudies, getCaseStudy, getIndustries, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = true;
export const generateStaticParams = async () => (await getCaseStudies()).map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.summary.slice(0, 155), path: `/work/${c.slug}`, type: "article" });
}

export default async function CaseStudyPage({ params }: Props) {
  const c = await getCaseStudy((await params).slug);
  if (!c) notFound();
  const [caseStudies, services, industries] = await Promise.all([getCaseStudies(), getServices(), getIndustries()]);
  const industry = industries.find((i) => i.slug === c.industry);
  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      <PageHero
        crumbs={[{ name: "Work", path: "/work" }, { name: c.title, path: `/work/${c.slug}` }]}
        title={c.title}
        lede={c.summary}
      >
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm text-ink-on-dark-muted">
          <div><dt>Industry</dt><dd className="mt-1 font-semibold text-ink-on-dark"><Link href={`/industries/${c.industry}`} className="hover:underline">{industry?.title}</Link></dd></div>
          <div><dt>Services</dt><dd className="mt-1 font-semibold text-ink-on-dark">{c.services.map((s) => services.find((x) => x.slug === s)?.title).filter(Boolean).join(", ")}</dd></div>
        </dl>
      </PageHero>

      <section className="bg-paper">
        <div className="container-site band grid gap-8 lg:grid-cols-12">
          <h2 className="text-h3 lg:col-span-3">The challenge</h2>
          <p className="text-lg text-ink-muted lg:col-span-9">{c.challenge}</p>
        </div>
      </section>

      <section className="theme-limestone bg-limestone">
        <div className="container-site band grid gap-8 lg:grid-cols-12">
          <h2 className="text-h3 lg:col-span-3">Our approach</h2>
          <ul className="lg:col-span-9">
            {c.approach.map((a) => (
              <li key={a} className="border-t border-[var(--line)] py-5 text-lg">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-charcoal bg-charcoal text-ink-on-dark">
        <div className="container-site band">
          <h2 className="text-h2">Publication status</h2>
          <p className="mt-5 max-w-[68ch] text-ink-on-dark-muted">{c.publicationStatus ?? "Illustrative programme structure pending verified client names and audited metrics."}</p>
        </div>
      </section>

      {next && next.slug !== c.slug && (
        <Link href={`/work/${next.slug}`} className="block border-b border-[var(--line)] bg-paper">
          <div className="container-site py-16">
            <p className="text-sm font-semibold text-terracotta">Next programme structure</p>
            <p className="mt-4 font-display text-h2">{next.title}</p>
          </div>
        </Link>
      )}
      <CtaBand />
    </>
  );
}
