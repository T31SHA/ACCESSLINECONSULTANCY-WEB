import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";

export type CtaBandProps = { title?: string; body?: string };

export function CtaBandView({
  title = "Start a conversation with our Nairobi team.",
  body = "Share the outcome your organisation is working toward. A senior strategist replies within two business days.",
  calUrl,
}: CtaBandProps & { calUrl?: string }) {
  return (
    <section className="theme-charcoal bg-charcoal text-ink-on-dark">
      <div className="container-site band grid gap-10 md:grid-cols-12 md:items-end">
        <h2 className="text-h2 md:col-span-8">{title}</h2>
        <div className="md:col-span-4">
          <p className="text-ink-on-dark-muted">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">Start a conversation</ButtonLink>
            {calUrl ? (
              <a href={calUrl} className="btn btn-outline-dark" rel="noopener noreferrer" target="_blank">Book a call</a>
            ) : (
              <a href={site.phoneHref} className="btn btn-outline-dark">Call the Nairobi office</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
