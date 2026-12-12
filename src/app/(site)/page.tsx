import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { LogoMarquee } from "@/components/blocks/logo-marquee";
import { SectorTicker } from "@/components/blocks/sector-ticker";
import { StatCounter } from "@/components/blocks/stat-counter";
import { TestimonialSlider } from "@/components/blocks/testimonial-slider";
import { CaseStudyCard } from "@/components/cards/case-study-card";
import { IndustryTile } from "@/components/cards/industry-tile";
import { PostCard } from "@/components/cards/post-card";
import { LazyShortLeadForm } from "@/components/forms/lazy-short-lead-form";
import { ButtonLink } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { Stage, Tilt } from "@/components/ui/tilt";
import { Photo, PhotoScrim } from "@/components/ui/photo";
import { Overline, SectionHeading } from "@/components/ui/section-heading";
import { approach, site } from "@/content/site";
import { getCaseStudies, getClientLogos, getIndustries, getPosts, getServices, getSiteSettings, getTestimonials } from "@/lib/content";
import { images, serviceImages } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { HeroScene3D } from "@/components/motion/hero-scene-3d";
import { RevealText } from "@/components/motion/reveal-text";
import { PopImage } from "@/components/motion/pop-image";

export const metadata: Metadata = pageMetadata({
  title: "PR & Brand Strategy Agency in Nairobi",
  description: "Nairobi PR agency for media relations, strategic communications and brand strategy across Africa. Lead the change.",
  path: "/",
});

const heroLines = ["Lead the change.", "We build brands", "Africa trusts."];

const pillars = [
  { title: "Nairobi HQ · Pan-African Reach", body: "Headquartered in Nairobi, working with partners and audiences across the continent." },
  { title: "Boardroom & Field Fluency", body: "At home in executive briefings and in community-level campaigns." },
  { title: "Principal-Led Execution", body: "Senior people lead your account from first brief to final report." },
] as const;

export default async function HomePage() {
  const [services, industries, caseStudies, posts, testimonials, clientLogos, { stats }] = await Promise.all([
    getServices(), getIndustries(), getCaseStudies(), getPosts(), getTestimonials(), getClientLogos(), getSiteSettings(),
  ]);
  const industryTitle = (slug: string) => industries.find((i) => i.slug === slug)?.title;
  return (
    <>
      {/* ─── Hero: full-bleed Nairobi photograph, type set over the scrim ─── */}
      <Stage labelledBy="hero-title" className="theme-forest grain relative isolate min-h-[calc(100svh-4rem)] overflow-clip bg-forest-900 text-sand-50 md:min-h-[calc(100svh-4.5rem)]">
        <Photo
          image={images["hero-nairobi-skyline"]}
          hero
          uncropped
          ratio=""
          quality={65}
          className="hero-backplane absolute inset-0 -z-10"
          sizes="100vw"
        />
        <PhotoScrim className="-z-10" />
        <HeroScene3D />
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10 text-sand-50 opacity-40" />
        <div className="container-site relative flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-8 py-6 md:min-h-[calc(100svh-4.5rem)] md:py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <Overline className="text-sand-50">{site.positioning}</Overline>
            <p className="readout inline-flex items-center gap-2 self-start whitespace-nowrap border border-white/20 px-3 py-1.5 text-sand-50 sm:self-auto">
              <span aria-hidden className="size-1.5 bg-accent-400" />
              {services.length} disciplines · {industries.length} sectors
            </p>
          </div>

          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              {/* One line per phrase at every width, so the font swap can't change the line count (CLS). */}
              <h1 id="hero-title" className="type-depth text-display whitespace-nowrap [font-size:min(var(--text-display),calc((100vw-40px)/9.4))] lg:[font-size:min(var(--text-display),calc((min(100vw,1320px)-80px)/11))]">
                {heroLines.map((line, i) => (
                  <span key={line} className="split-line" style={{ ["--line-i" as string]: i }}>
                    {i === 0 ? <em className="text-accent-400">{line}</em> : <span className="text-sand-50">{line}</span>}
                  </span>
                ))}
              </h1>
              <p className="mt-8 max-w-[46ch] text-lg text-sand-50 md:text-xl">
                Strategic communications, PR and behaviour change for corporates, NGOs and governments, built in Nairobi for audiences across the continent.
              </p>
              <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                <Magnetic><ButtonLink href="/contact" size="lg" withArrow className="w-full sm:w-auto">Start a project</ButtonLink></Magnetic>
                <ButtonLink href={caseStudies.length ? "/work" : "/services"} variant="outline" size="lg" prefetch={false} className="w-full sm:w-auto">
                  {caseStudies.length ? "See our work" : "Explore services"}
                </ButtonLink>
              </div>
            </div>

            <Tilt className="slab-glass border border-white/25 p-6 lg:col-span-4">
              <aside aria-label="From our Nairobi office">
                <p className="readout text-accent-400">Nairobi CBD</p>
                <Overline className="mt-5 text-sand-50">From our Nairobi office</Overline>
                <p className="mt-4 font-display text-2xl leading-snug text-sand-50">
                  Counsel for boardrooms, ministries and NGOs, delivered by senior people from our Nairobi headquarters.
                </p>
                <Link href="/about" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-400 underline-offset-4 hover:underline">
                  Inside Accessline <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                </Link>
              </aside>
            </Tilt>
          </div>

          <ul className="grid border-t border-white/15 md:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.title} className="border-white/15 py-5 md:px-6 md:py-6 md:first:pl-0 md:[&:not(:last-child)]:border-r">
                <p className="font-display text-3xl italic leading-none text-accent-400">{`0${i + 1}`}</p>
                <p className="mt-3 text-base font-semibold leading-tight">{p.title}</p>
                <p className="mt-1.5 text-[0.9375rem] text-sand-50/80">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Stage>

      <SectorTicker items={industries} />

      {/* Separate Suspense boundary: React hydrates everything below the hero as its own unit,
          splitting one long hydration task (TBT) without changing the server HTML. */}
      <Suspense>
      <LogoMarquee logos={clientLogos} />

      {/* ─── Stats ─── */}
      {stats.length > 0 && (
        <section className="section container-site" aria-labelledby="stats-title">
          <h2 id="stats-title" className="sr-only">Accessline in numbers</h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {stats.map((s) => <StatCounter key={s.label} {...s} />)}
          </div>
        </section>
      )}

      {/* ─── Services ─── */}
      <section className={cn("section container-site", stats.length > 0 && "pt-0")} aria-labelledby="services-title">
        <SectionHeading
          overline="What we do"
          title={<RevealText id="services-title">{`${services.length} disciplines. One clear narrative.`}</RevealText>}
          action={<ButtonLink href="/services" variant="arrow">All services</ButtonLink>}
        />
        <ul className="border-t border-[var(--line)]">
          {services.map((s, i) => {
            const photo = serviceImages[s.slug];
            return (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  data-reveal
                  className="group grid gap-4 border-b border-[var(--line)] py-6 transition-colors hover:bg-mint-50 sm:grid-cols-12 sm:items-center sm:gap-6 sm:py-7"
                >
                  <span className="font-display text-3xl italic leading-none text-forest-700 sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sm:col-span-6">
                    <h3 className="font-display text-[clamp(1.75rem,1.2rem+1.2vw,2.5rem)] leading-none tracking-[-0.03em]">{s.title}</h3>
                    <span className="mt-2 block max-w-[52ch] text-[0.9375rem] text-[var(--fg-muted)]">{s.short}</span>
                  </span>
                  {photo ? (
                    <div className="depth-photo hidden sm:col-span-4 sm:col-start-9 sm:block">
                      <PopImage><Photo
                        image={photo}
                        ratio="aspect-[16/10]"
                        sizes="(min-width: 1024px) 280px, 30vw"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      /></PopImage>
                    </div>
                  ) : (
                    <span className="hidden sm:col-span-4 sm:block" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="theme-forest grain relative isolate mt-8 flex flex-col justify-between gap-8 overflow-hidden bg-[var(--surface)] p-6 text-[var(--fg)] md:flex-row md:items-end md:p-10">
          <div aria-hidden className="topo pointer-events-none absolute inset-0 -z-10 text-sand-50 opacity-[0.06]" />
              <div>
            <Overline className="mb-5">One senior team</Overline>
            <p className="max-w-[18ch] font-display text-[clamp(1.75rem,1.2rem+1.4vw,2.75rem)] leading-[1.02] tracking-[-0.03em]">Not sure which discipline? <em className="text-accent-400">Bring us the outcome.</em></p>
            <p className="mt-4 max-w-[46ch] text-[var(--fg-muted)]">We integrate PR, research and behaviour change around a single objective, then staff it with the people who will actually do the work.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/contact" withArrow>Start a project</ButtonLink>
            <ButtonLink href="/services" variant="arrow" className="text-sand-50">Compare services</ButtonLink>
          </div>
        </div>
      </section>

      {/* ─── Work ─── */}
      {caseStudies.length > 0 && (
        <section className="theme-dark grain section bg-[var(--surface)] text-[var(--fg)]" aria-labelledby="work-title">
          <div className="container-site">
            <SectionHeading
              overline="Selected work"
              title={<RevealText id="work-title">Outcomes, not output.</RevealText>}
              action={<ButtonLink href="/work" variant="arrow">All case studies</ButtonLink>}
            />
            <div className="stage grid gap-12 md:grid-cols-3 md:gap-8">
              {caseStudies.slice(0, 3).map((cs, i) => <CaseStudyCard key={cs.slug} index={i} cs={cs} industryTitle={industryTitle(cs.industry)} />)}
            </div>
          </div>
        </section>
      )}

      {/* ─── Approach ─── */}
      {/* Dark band when there are no case studies, so light and dark sections still alternate. */}
      <section className={cn("section", !caseStudies.length && "theme-dark bg-[var(--surface)] text-[var(--fg)]")} aria-labelledby="approach-title">
        <div className="container-site">
          <SectionHeading overline="How we work" title={<RevealText id="approach-title">Four steps from noise to narrative.</RevealText>} />
          <ol className="grid border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => (
              <li key={a.n} data-reveal className="flex flex-col border-b border-[var(--line)] py-8 md:border-r md:px-6 md:first:pl-0 lg:[&:nth-child(2)]:border-r lg:[&:nth-child(4)]:border-r-0">
                <p className={cn("font-display text-5xl italic leading-none", caseStudies.length ? "text-forest-700" : "text-accent-400")}>{a.n}</p>
                <h3 className="mt-8 text-h3">{a.title}</h3>
                <p className="mt-3 text-[var(--fg-muted)]">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── Industries ─── */}
      <section className="section bg-mint-50" aria-labelledby="industries-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Overline className="mb-5">Industries</Overline>
              <h2 className="text-h2"><RevealText id="industries-title">Fluent in your sector.</RevealText></h2>
              <p className="mt-6 text-[var(--fg-muted)]">{industries.length} sectors, each with its own regulators, audiences and unwritten rules. We know them.</p>
            </div>
          </div>
          <ul className="border-t border-[var(--line)] lg:col-span-8">
            {industries.map((ind, i) => <IndustryTile key={ind.slug} industry={ind} index={i} />)}
          </ul>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      {testimonials.length > 0 && (
        <section className="section container-site">
          <TestimonialSlider items={testimonials} />
        </section>
      )}

      {/* ─── Insights ─── */}
      {posts.length > 0 && (
        <section className="section container-site border-t border-[var(--line)]" aria-labelledby="insights-title">
          <SectionHeading
            overline="Insights"
            title={<RevealText id="insights-title">Thinking from the front line.</RevealText>}
            action={<ButtonLink href="/insights" variant="arrow">All insights</ButtonLink>}
          />
          <div className="stage grid gap-12 md:grid-cols-3 md:gap-8">
            {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}

      {/* ─── CTA + short form ─── */}
      <section className="theme-forest on-photo grain relative isolate overflow-hidden bg-forest-900" aria-labelledby="cta-title">
        <PopImage className="absolute inset-0 -z-10"><Photo image={images["home-cta-nairobi-cbd-night"]} sizes="100vw" ratio="" quality={50} className="absolute inset-0" /></PopImage>
        <PhotoScrim className="-z-10" />
        <div className="section container-site relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-display"><RevealText id="cta-title">Let&apos;s talk.</RevealText></h2>
            <p className="mt-6 max-w-[40ch] text-lg text-[var(--fg-muted)]">A senior reply, not an account-exec relay.</p>
            <ul className="mt-10 space-y-3">
              <li><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"><ArrowDownRight aria-hidden className="size-4" /> {site.email}</a></li>
              <li><Link href="/contact" prefetch={false} className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"><ArrowDownRight aria-hidden className="size-4" /> Detailed brief form</Link></li>
            </ul>
          </div>
          <div className="stage lg:col-span-7">
          <div className="slab slab-soft bg-sand-50 p-6 text-ink-950 [--fg:var(--color-ink-950)] [--fg-muted:var(--color-slate-600)] [--line:rgb(15_23_20/0.12)] [--surface-raised:#fff] md:p-10">
            <LazyShortLeadForm />
          </div>
          </div>
        </div>
      </section>
      </Suspense>
    </>
  );
}
