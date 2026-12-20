import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks/page-hero";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Insights on PR, Media and Strategy",
  description: "Perspectives on media relations, strategic communications, SBCC and brand building in Kenya and across Africa.",
  path: "/insights",
});

export default async function InsightsPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero crumbs={[{ name: "Insights", path: "/insights" }]} title="Thinking from the front line of African communications." lede="Notes on media relations, strategy, research and behaviour change, published when the work is ready for public reading." />
      <section className="bg-paper">
        <div className="container-site band">
          {posts.length === 0 ? (
            <p className="max-w-[60ch] text-ink-muted">Approved insights will appear here once Accessline leadership releases them. Until then, write to our Nairobi team if you want a conversation about a live brief.</p>
          ) : (
            <div className="border-t border-[var(--line)]">
              {posts.map((p) => (
                <article key={p.slug} className="border-b border-[var(--line)] py-8">
                  <p className="text-sm font-semibold text-terracotta">{p.category}</p>
                  <h2 className="mt-2 text-2xl"><Link href={`/insights/${p.slug}`} className="hover:underline">{p.title}</Link></h2>
                  <p className="mt-3 max-w-[68ch] text-ink-muted">{p.excerpt}</p>
                  <p className="mt-3 text-sm text-ink-muted"><time dateTime={p.date}>{formatDate(p.date)}</time>, {p.readingMinutes} min read</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
