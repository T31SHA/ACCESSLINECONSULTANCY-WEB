import type { Metadata } from "next";
import { PageHero } from "@/components/blocks/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { culture } from "@/content/people";
import { getTeam } from "@/lib/content";
import { personSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Team | Communications Experts in Nairobi",
  description: "Meet the strategists, media specialists, researchers and creatives behind Accessline Consultancy Limited in Nairobi.",
  path: "/team",
});

const practices = [
  { title: "Reputation and Corporate Affairs", role: "Senior Practice Lead", body: "Directs executive positioning, tier-one media relations, crisis preparedness, and regulatory communications." },
  { title: "Research, SBCC and MEL", role: "Evidence and Behaviour Practice", body: "Leads formative audience studies, behaviour change architecture, and monitoring, evaluation and learning." },
  { title: "Creative, Events and Capability", role: "Production and Training Practice", body: "Oversees editorial design, documentary storytelling, policy summits, and spokesperson media coaching." },
];

export default async function TeamPage() {
  const team = await getTeam();
  return (
    <>
      {team.filter((m) => !m.sample).map((m) => <JsonLd key={m.slug} data={personSchema(m)} />)}
      <PageHero
        crumbs={[{ name: "Team", path: "/team" }]}
        title="Practice leadership, held to one editorial standard."
        lede="A senior-led team that has sat in newsrooms, boardrooms, ministries and communities. Verified portraits and biographies will appear here once Accessline leadership confirms them."
      />
      <section className="bg-paper">
        <div className="container-site band">
          {team.length > 0 ? (
            <ul className="grid gap-10 border-t border-[var(--line)] pt-8 md:grid-cols-3">
              {team.map((m) => (
                <li key={m.slug}>
                  <h2 className="text-[21px]">{m.name}</h2>
                  <p className="mt-2 text-sm font-semibold text-terracotta-hover">{m.role}</p>
                  <p className="mt-3 text-sm text-ink-muted">{m.bio}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-10 border-t border-[var(--line)] pt-8 md:grid-cols-3">
              {practices.map((p) => (
                <article key={p.title}>
                  <h2 className="text-[21px]">{p.title}</h2>
                  <p className="mt-2 text-sm font-semibold text-terracotta">{p.role}</p>
                  <p className="mt-3 text-sm leading-[1.64] text-ink-muted">{p.body}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="theme-limestone bg-limestone">
        <div className="container-site band">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-h2">How we work together</h2>
            <ButtonLink href="/careers" variant="outline">Join the Nairobi team</ButtonLink>
          </div>
          <ul className="grid gap-8 border-t border-[var(--line)] pt-8 md:grid-cols-2 lg:grid-cols-4">
            {culture.map((c) => (
              <li key={c.title}>
                <h3 className="text-xl">{c.title}</h3>
                <p className="mt-2 text-ink-muted">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
