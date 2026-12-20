import type { Metadata } from "next";
import { MapEmbed } from "@/components/blocks/map-embed";
import { PageHero } from "@/components/blocks/page-hero";
import { WhatsAppLink } from "@/components/blocks/whatsapp-link";
import { LeadForm } from "@/components/forms/lead-form";
import { site } from "@/content/site";
import { getIndustries, getServices, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us | Start a Conversation",
  description: "Brief Accessline Consultancy Limited on your PR, communications or research project. 10th Floor, Ecobank Towers, Nairobi.",
  path: "/contact",
});

export default async function ContactPage() {
  const [services, industries, { calUrl }] = await Promise.all([getServices(), getIndustries(), getSiteSettings()]);
  const opt = ({ slug, title }: { slug: string; title: string }) => ({ slug, title });
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Start a conversation with our Nairobi team."
        lede="Share the outcome your organisation is working toward, the audiences you need to reach, and the timeline ahead. A senior strategist responds within two business days."
      />
      <section className="bg-paper">
        <div className="container-site band grid gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <LeadForm services={services.map(opt)} industries={industries.map(opt)} />
          </div>
          <aside aria-label="Nairobi office" className="border-t border-[var(--line)]">
            <div className="border-b border-[var(--line)] py-5">
              <strong className="mb-1 block text-[13px] font-semibold text-terracotta">Nairobi Office</strong>
              <span>{site.legalName}<br />{site.address.street}, {site.address.locality}, {site.address.countryName}</span>
            </div>
            <div className="border-b border-[var(--line)] py-5">
              <strong className="mb-1 block text-[13px] font-semibold text-terracotta">Telephone</strong>
              <a href={site.phoneHref}>{site.phone}</a>
            </div>
            <div className="border-b border-[var(--line)] py-5">
              <strong className="mb-1 block text-[13px] font-semibold text-terracotta">Email</strong>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="border-b border-[var(--line)] py-5">
              <strong className="mb-1 block text-[13px] font-semibold text-terracotta">Data Protection</strong>
              <span>All inquiries are handled in compliance with the Kenya Data Protection Act, 2019.</span>
            </div>
            <div className="py-5">
              <WhatsAppLink className="text-action" />
              {calUrl && <a href={calUrl} target="_blank" rel="noopener noreferrer" className="text-action mt-4 inline-flex">Book a discovery call</a>}
            </div>
            <div className="pt-4"><MapEmbed /></div>
          </aside>
        </div>
      </section>
    </>
  );
}
