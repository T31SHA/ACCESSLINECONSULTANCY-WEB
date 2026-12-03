import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Overline } from "@/components/ui/section-heading";
import { LazyFooterField } from "./lazy-footer-field";

/** Interactive band that leads into the footer: particle field + one CTA. Same surface as the footer. */
export function FooterStage() {
  return (
    <section aria-labelledby="footer-stage-title" className="theme-dark relative isolate overflow-hidden bg-[var(--surface)] text-[var(--fg)]">
      {/* CSS fallback grid shows until/unless the canvas draws */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgb(207_224_214/0.35)_1px,transparent_1px)] [background-size:22px_22px]" />
      <LazyFooterField />
      <div className="container-site relative py-24 md:py-36">
        <Overline>{site.address.locality} · {site.address.countryName}</Overline>
        <h2 id="footer-stage-title" className="mt-8 max-w-[16ch] text-h1">Have something to say? <em className="text-accent-400">Let&rsquo;s make it heard.</em></h2>
        <div className="mt-10"><ButtonLink href="/contact" size="lg" withArrow>Start a project</ButtonLink></div>
      </div>
      <div aria-hidden className="container-site"><div className="h-px bg-[var(--line)]" /></div>
    </section>
  );
}
