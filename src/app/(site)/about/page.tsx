import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/page-hero";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us | Nairobi PR Agency",
  description: "Accessline Consultancy Limited is a Nairobi strategic communications and PR agency helping organisations across Africa lead the change.",
  path: "/about",
});

const standards = [
  { title: "Principal-led counsel", body: "The senior strategists who shape your proposal remain actively responsible for delivery, crisis judgment, and stakeholder briefings." },
  { title: "Evidence before creative", body: "We test assumptions with target audiences, county gatekeepers, and journalists before committing client budgets to production." },
  { title: "Data protection and ethics", body: "All research, stakeholder outreach, and digital engagement adhere to the Kenya Data Protection Act, 2019 and informed consent standards." },
];

const practices = [
  { title: "Reputation and Corporate Affairs", role: "Senior Practice Lead", body: "Directs executive positioning, tier-one media relations, crisis preparedness, and regulatory communications for corporate and public-sector clients." },
  { title: "Research, SBCC and MEL", role: "Evidence and Behaviour Practice", body: "Leads formative audience studies, social and behaviour change architecture, and monitoring, evaluation, and learning frameworks across multi-county programmes." },
  { title: "Creative, Events and Capability", role: "Production and Training Practice", body: "Oversees editorial design, documentary storytelling, policy summits, experiential launches, and spokesperson media coaching." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        title="Built in Nairobi for organisations with something consequential to say."
        lede={`${site.name} brings together senior media strategists, social researchers, creative directors, and evaluation specialists under one roof at Ecobank Towers.`}
      />
      <section className="bg-paper">
        <div className="container-site band grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-h2">Why organisations partner with Accessline.</h2>
            <p className="mt-5 text-ink-muted">Across East and Central Africa, the distance between boardroom intent and public understanding often determines whether an initiative succeeds. Many agencies separate corporate PR from development research, or creative production from measurement.</p>
            <p className="mt-4 text-ink-muted">We built Accessline to close that gap. Our teams pair newsroom instinct with formative social research so every message is culturally fluent, strategically sound, and verifiable in the field.</p>
          </div>
          <div className="border-t border-[var(--line)]">
            {standards.map((s) => (
              <div key={s.title} className="border-b border-[var(--line)] py-5">
                <h3 className="text-[19px]">{s.title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="theme-limestone bg-limestone">
        <div className="container-site band">
          <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="text-h2">Practice leadership and team structure.</h2>
            <p className="text-ink-muted">Individual partner biographies and verified portraits are scheduled for insertion once finalised by Accessline leadership. Below is the operating practice structure that anchors every brief.</p>
          </div>
          <div className="grid gap-10 border-t border-[var(--line)] pt-8 md:grid-cols-3">
            {practices.map((p) => (
              <article key={p.title}>
                <h3 className="text-[21px]">{p.title}</h3>
                <p className="mt-2 text-sm font-semibold text-terracotta-hover">{p.role}</p>
                <p className="mt-3 text-sm leading-[1.64] text-ink-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
