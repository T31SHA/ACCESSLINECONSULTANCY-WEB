import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks/page-hero";
import { culture, departments } from "@/content/people";
import { getJobs } from "@/lib/content";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers | PR and Communications Jobs in Nairobi",
  description: "Join a senior-led communications agency in Nairobi. Open roles in PR, strategy, SBCC, creative and events.",
  path: "/careers",
});

export default async function CareersPage() {
  const jobs = await getJobs();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Careers", path: "/careers" }]}
        title="Do the best work of your career, in Nairobi."
        lede="We hire curious people who care about how organisations speak to the people who matter most across Africa."
      />
      <section className="bg-paper">
        <div className="container-site band">
          <h2 className="mb-10 text-h2">What you can expect</h2>
          <ul className="grid gap-8 border-t border-[var(--line)] pt-8 md:grid-cols-2">
            {culture.map((c) => (
              <li key={c.title}>
                <h3 className="text-xl">{c.title}</h3>
                <p className="mt-2 text-ink-muted">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="theme-limestone bg-limestone">
        <div className="container-site band">
          <h2 className="mb-10 text-h2">Six teams, one firm</h2>
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((d) => (
              <li key={d.name} className="border-t border-[var(--line)] pt-5">
                <h3 className="text-xl">{d.name}</h3>
                <p className="mt-2 text-ink-muted">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-paper" id="roles">
        <div className="container-site band">
          <h2 className="mb-8 text-h2">{jobs.length ? `${jobs.length} open ${jobs.length === 1 ? "role" : "roles"}` : "No open roles right now"}</h2>
          {jobs.length ? (
            <ul className="border-t border-[var(--line)]">
              {jobs.map((j) => (
                <li key={j.slug} className="border-b border-[var(--line)] py-8">
                  <Link href={`/careers/${j.slug}`} className="font-display text-h3 hover:underline">{j.title}</Link>
                  <p className="mt-2 text-ink-muted">{j.department}, {j.location}, {j.type}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink-muted">Send a speculative CV to <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          )}
        </div>
      </section>
    </>
  );
}
