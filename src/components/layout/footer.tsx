import Link from "next/link";
import { site } from "@/content/site";
import { LinkedInIcon } from "@/components/ui/icons";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Logo } from "./logo";

const company = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Team", href: "/team" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

type Props = { services: { slug: string; title: string }[]; industryCount: number; socials: Partial<Record<string, string>> };

export function Footer({ services, industryCount, socials }: Props) {
  const year = new Date().getFullYear();
  return (
    <footer className="theme-charcoal bg-charcoal text-ink-on-dark">
      <div className="container-site pt-16 pb-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="text-white" aria-label={`${site.name} home`}><Logo /></Link>
            <p className="mt-6 max-w-sm text-ink-on-dark-muted">Nairobi PR and brand strategy consultancy advising corporate boards, development partners, and public institutions across East and Central Africa.</p>
            <div className="mt-8 max-w-sm">
              <h2 className="mb-3 text-sm font-semibold text-ink-on-dark">Insights by email</h2>
              <NewsletterForm />
            </div>
          </div>

          <nav aria-label="Services" className="md:col-span-3">
            <h2 className="mb-5 text-sm font-semibold text-ochre">Services</h2>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="link-draw transition-colors hover:text-ochre">{s.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company" className="md:col-span-2">
            <h2 className="mb-5 text-sm font-semibold text-ochre">Company</h2>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {company.map((l) => (
                <li key={l.href}><Link href={l.href} className="link-draw transition-colors hover:text-ochre">{l.label}</Link></li>
              ))}
              <li><Link href="/industries" className="link-draw transition-colors hover:text-ochre">Industries ({industryCount})</Link></li>
            </ul>
          </nav>
          <div className="md:col-span-2">
            <h2 className="mb-5 text-sm font-semibold text-ochre">Visit</h2>
            <address className="space-y-2.5 text-[0.9375rem] not-italic text-ink-on-dark-muted">
              <p>{site.address.street}<br />{site.address.locality}, {site.address.countryName}</p>
              <p><a href={`mailto:${site.email}`} className="text-ink-on-dark transition-colors hover:text-ochre">{site.email}</a></p>
              <p><a href={site.phoneHref} className="text-ink-on-dark transition-colors hover:text-ochre">{site.phone}</a></p>
              <p>Kenya Data Protection Act, 2019</p>
            </address>
            {socials.linkedin && (
              <a href={socials.linkedin} className="mt-6 inline-flex size-11 items-center justify-center border border-[var(--line)] hover:bg-[var(--line)]" aria-label={`${site.name} on LinkedIn`} rel="noopener noreferrer" target="_blank">
                <LinkedInIcon className="size-4" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--line)] pt-6 text-sm text-ink-on-dark-muted md:flex-row md:justify-between">
          <p>{site.legalName}, registered in Kenya. © {year}</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="transition-colors hover:text-ink-on-dark">Privacy</Link></li>
            <li><Link href="/terms" className="transition-colors hover:text-ink-on-dark">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
