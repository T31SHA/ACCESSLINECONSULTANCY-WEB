import type { Metadata } from "next";
import Link from "next/link";
import { HeroScene3D } from "@/components/motion/hero-scene-3d";
import { PillarServices } from "@/components/home/pillar-services";
import { ButtonLink } from "@/components/ui/button";
import { approach } from "@/content/site";
import { getCaseStudies, getIndustries, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "PR and Brand Strategy Agency in Nairobi",
  description: "Nairobi PR agency for media relations, strategic communications and brand strategy across Africa. Lead the change.",
  path: "/",
});

const credentials = [
  { title: "Nairobi Headquarters", body: "Based on the 10th Floor of Ecobank Towers in Nairobi CBD, advising organisations across East and Central Africa." },
  { title: "Boardroom and Field Fluency", body: "We move seamlessly from executive and regulatory briefings to community dialogues and behaviour change campaigns." },
  { title: "Principal-Led Execution", body: "Senior strategists lead every brief from formative audience research through launch, media engagement, and evaluation." },
] as const;

const principles = [
  { title: "Truth before volume", body: "Every campaign starts with verifiable evidence and a clear point of view rather than press release clutter." },
  { title: "Local fluency as strategy", body: "We understand county realities, regional newsrooms, and cultural nuance as strategic assets rather than afterthoughts." },
  { title: "Measured outcomes", body: "We define success in trust earned, sentiment shifted, and measurable behaviour change rather than vanity impressions." },
  { title: "Candid counsel", body: "Leadership teams rely on us for honest advice under pressure, especially when a reputation or policy mandate is at stake." },
] as const;

export default async function HomePage() {
  const [services, industries, caseStudies] = await Promise.all([getServices(), getIndustries(), getCaseStudies()]);

  return (
    <>
      <section className="theme-charcoal bg-charcoal text-ink-on-dark" aria-labelledby="hero-title">
        <div className="container-site py-10 md:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div>
              <h1 id="hero-title" className="max-w-[15ch] text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink-on-dark">
                Lead the change with communications that earn public trust.
              </h1>
              <p className="mt-6 max-w-[48ch] text-lg leading-[1.62] text-ink-on-dark-muted">
                Accessline Consultancy Limited is a Nairobi PR and brand strategy agency shaping how corporates, development partners, and public institutions speak to the people who matter most across Africa.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <ButtonLink href="/contact" size="lg">Start a conversation</ButtonLink>
                <ButtonLink href="/services" variant="outline" tone="dark" size="lg">Explore ten disciplines</ButtonLink>
              </div>
            </div>
            <HeroScene3D />
          </div>

          <div className="mt-12 grid gap-9 border-t border-[var(--line)] pt-8 md:grid-cols-3">
            {credentials.map((item) => (
              <div key={item.title}>
                <h2 className="text-lg font-semibold text-ink-on-dark">{item.title}</h2>
                <p className="mt-2 text-sm leading-[1.6] text-ink-on-dark-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-terracotta bg-terracotta text-white" aria-labelledby="manifesto-title">
        <div className="container-site band grid gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <h2 id="manifesto-title" className="max-w-[16ch] text-[clamp(2.125rem,3.8vw,3.375rem)] font-bold leading-[1.05] tracking-[-0.035em]">
              An Africa whose stories are told with clarity, credibility, and pride.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-white/90">
              Public trust is never bought through volume. We build strategic communications that respect the intelligence of citizens, boards, regulators, and communities across the continent.
            </p>
          </div>
          <div className="border-t border-[rgb(246_242_236_/_0.24)]">
            {principles.map((p) => (
              <article key={p.title} className="grid gap-4 border-b border-[rgb(246_242_236_/_0.24)] py-6 md:grid-cols-[180px_minmax(0,1fr)] md:gap-6">
                <h3 className="text-[19px] font-semibold">{p.title}</h3>
                <p className="text-[15px] leading-[1.62] text-white/90">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink" aria-labelledby="services-title">
        <div className="container-site band">
          <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 id="services-title" className="text-h2">Ten disciplines organised into three integrated pillars.</h2>
            <p className="max-w-[52ch] text-ink-muted">Every Accessline engagement draws from the exact mix of communications, research, and production capabilities required to move an audience, keeping strategy and execution accountable to one coherent narrative.</p>
          </div>
          <PillarServices services={services} />
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] pt-7">
            <p className="max-w-[62ch] text-[15px] text-ink-muted">Not certain which combination of disciplines fits your brief? Share the outcome you need and we will structure the right team.</p>
            <Link href="/services" className="text-action">View full service specifications</Link>
          </div>
        </div>
      </section>

      <section className="theme-limestone bg-limestone text-ink" aria-labelledby="approach-title">
        <div className="container-site band">
          <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 id="approach-title" className="text-h2">Four stages from noise to lasting narrative.</h2>
            <p className="max-w-[52ch] text-ink-muted">Every brief follows a disciplined sequence that grounds creative work in field evidence and connects daily execution to board-level outcomes.</p>
          </div>
          <div className="grid border-y border-[var(--line)] md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <div key={step.title} className={`py-9 lg:px-7 ${i > 0 ? "border-t border-[var(--line)] lg:border-t-0 lg:border-l" : ""} ${i === 0 ? "lg:pl-0" : ""}`}>
                <h3 className="text-[26px] font-bold">{step.title}</h3>
                <p className="mt-3.5 text-[15px] leading-[1.64] text-ink-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-charcoal bg-charcoal text-ink-on-dark" aria-labelledby="work-title">
        <div className="container-site band">
          <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 id="work-title" className="text-h2">Selected work built around measurable outcomes.</h2>
            <p className="max-w-[52ch] text-ink-on-dark-muted">Our engagements are documented as transparent programme summaries. The illustrative structures below await client-verified partner names, permissions, and audited metrics before public launch.</p>
          </div>
          <div className="border-t border-[var(--line)]">
            {caseStudies.map((cs) => (
              <article key={cs.slug} className="grid gap-6 border-b border-[var(--line)] py-9 lg:grid-cols-[240px_minmax(0,1.4fr)_minmax(0,0.75fr)] lg:gap-10">
                <p className="text-sm font-semibold leading-normal text-ochre">{cs.client}</p>
                <div>
                  <h3 className="text-2xl font-semibold leading-[1.18]">
                    <Link href={`/work/${cs.slug}`} className="hover:underline hover:underline-offset-4">{cs.title}</Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-on-dark-muted">{cs.summary}</p>
                </div>
                <div className="text-sm leading-[1.6] text-ink-on-dark-muted">
                  <strong className="mb-1 block text-[13px] font-semibold text-ink-on-dark">Publication status</strong>
                  {cs.publicationStatus}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-6 border-t border-[var(--line)] pt-7 lg:grid-cols-[240px_minmax(0,1fr)]">
            <h3 className="text-lg font-semibold">Client roster and verified metrics</h3>
            <p className="max-w-[68ch] text-[15px] leading-[1.65] text-ink-on-dark-muted">Placeholder partner names and unverified headline statistics are excluded from this site. Approved client marks, named testimonials, and audited programme metrics will be published here once confirmed by Accessline leadership.</p>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink" aria-labelledby="sectors-title">
        <div className="container-site band">
          <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 id="sectors-title" className="text-h2">Fluent across eleven sectors of enterprise and public life.</h2>
            <p className="max-w-[52ch] text-ink-muted">Our strategists advise corporate boards, development partners, and public institutions across the sectors shaping East and Central Africa.</p>
          </div>
          <div className="grid border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {industries.map((ind) => (
              <article key={ind.slug} className="border-b border-[var(--line)] py-7">
                <h3 className="text-xl font-semibold">
                  <Link href={`/industries/${ind.slug}`} className="hover:underline hover:underline-offset-4">{ind.title}</Link>
                </h3>
                <p className="mt-2.5 text-sm leading-[1.62] text-ink-muted">{ind.short}</p>
              </article>
            ))}
            <article className="border-b border-[var(--line)] py-7">
              <h3 className="text-xl font-semibold text-terracotta">Working across sector boundaries?</h3>
              <p className="mt-2.5 text-sm leading-[1.62] text-ink-muted">Many of our briefs sit at the intersection of corporate strategy, public policy, and community impact.</p>
              <Link href="/contact" className="text-action mt-4 inline-flex">Discuss your sector</Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
