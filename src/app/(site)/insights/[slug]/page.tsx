import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { JsonLd } from "@/components/ui/json-ld";
import { getPost, getPosts, getTeam } from "@/lib/content";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = true;
export const generateStaticParams = async () => (await getPosts()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.excerpt, path: `/insights/${p.slug}`, type: "article" });
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function PostPage({ params }: Props) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  const [team, posts] = await Promise.all([getTeam(), getPosts()]);
  const author = team.find((m) => m.slug === p.author);
  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(p, author)} />
      <PageHero
        crumbs={[{ name: "Insights", path: "/insights" }, { name: p.title, path: `/insights/${p.slug}` }]}
        title={p.title}
        lede={p.excerpt}
      >
        <p className="mt-8 text-sm text-ink-on-dark-muted">
          {author && <><span className="font-semibold text-ink-on-dark">{author.name}</span>, </>}
          <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.readingMinutes} min read
        </p>
      </PageHero>
      <div className="container-site grid gap-12 bg-paper py-16 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Table of contents" className="lg:sticky lg:top-28">
            <p className="mb-4 text-sm font-semibold text-ink-muted">Contents</p>
            <ol className="space-y-2 text-sm">
              {p.body.map((b) => (
                <li key={b.heading}><a href={`#${anchor(b.heading)}`} className="text-ink-muted hover:text-ink">{b.heading}</a></li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="prose-site text-lg lg:col-span-8 lg:col-start-5">
          {p.body.map((b) => (
            <section key={b.heading}>
              <h2 id={anchor(b.heading)}>{b.heading}</h2>
              {b.paragraphs.map((para) => <p key={para.slice(0, 40)} className="mt-5">{para}</p>)}
            </section>
          ))}
        </article>
      </div>
      {related.length > 0 && (
        <section className="theme-limestone bg-limestone">
          <div className="container-site band">
            <h2 className="mb-8 text-h2">Related insights</h2>
            {related.map((r) => (
              <article key={r.slug} className="border-t border-[var(--line)] py-6">
                <h3 className="text-xl"><Link href={`/insights/${r.slug}`} className="hover:underline">{r.title}</Link></h3>
                <p className="mt-2 text-ink-muted">{r.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
