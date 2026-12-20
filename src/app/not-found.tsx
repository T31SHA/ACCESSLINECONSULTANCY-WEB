import { SiteChrome } from "@/components/layout/site-chrome";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="container-site section">
        <h1 className="max-w-[16ch] text-h1">This page is not on the site.</h1>
        <p className="mt-8 max-w-[48ch] text-lg text-ink-muted">The address may have changed. Use one of these routes instead.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/services" variant="outline">Services</ButtonLink>
          <ButtonLink href="/contact" variant="ghost">Contact</ButtonLink>
        </div>
      </section>
    </SiteChrome>
  );
}
