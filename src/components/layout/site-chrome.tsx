import Script from "next/script";
import { Suspense } from "react";
import { JsonLd } from "@/components/ui/json-ld";
import { getIndustries, getServices, getSiteSettings } from "@/lib/content";
import { organizationSchema } from "@/lib/schema";
import { Footer } from "./footer";
import { Header } from "./header";

export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const [services, industries, settings] = await Promise.all([getServices(), getIndustries(), getSiteSettings()]);
  const nav = services.map(({ slug, title, short, icon }) => ({ slug, title, short, icon }));
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-terracotta focus:px-5 focus:py-3 focus:font-semibold focus:text-white">
        Skip to content
      </a>
      <Header services={nav} />
      <main id="main" tabIndex={-1} className="focus:outline-none">{children}</main>
      <Suspense>
        <Footer services={nav} industryCount={industries.length} socials={settings.socials} />
      </Suspense>
      <JsonLd data={organizationSchema(settings.socials)} />
      {plausibleDomain && (
        <Script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.tagged-events.outbound-links.js" strategy="lazyOnload" />
      )}
    </>
  );
}
