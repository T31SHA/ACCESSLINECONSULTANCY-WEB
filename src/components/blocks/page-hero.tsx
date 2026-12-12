import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { Overline } from "@/components/ui/section-heading";
import { Photo, PhotoScrim } from "@/components/ui/photo";
import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Statement hero for inner pages: always the dark forest theme, full-bleed photo background
 * when one is supplied (deep scrim keeps text ≥ 8.9:1), oversized H1 + lede on top — the same
 * bold, dark treatment as the home hero and CTA band, applied consistently across the site.
 */
export function PageHero({ crumbs, overline, title, lede, children, image, print }: {
  crumbs: Crumb[]; overline?: string; title: ReactNode; lede?: ReactNode; children?: ReactNode;
  image?: SiteImage;
  /** Mount the photograph as a physical print beside the title. */
  print?: boolean;
}) {
  const framed = Boolean(print && image);
  const portrait = Boolean(framed && image && image.height > image.width);
  return (
    <section className={cn("theme-forest grain relative isolate mb-10 overflow-clip border-b border-white/10 bg-[var(--surface)] text-[var(--fg)] md:mb-14", !framed && "on-photo")}>
      <div aria-hidden className="topo pointer-events-none absolute -right-40 -top-20 -z-10 h-[640px] w-[900px] text-sand-50 opacity-[0.05]" />
      {image && !framed && (
        <>
          <Photo image={image} ratio="" sizes="100vw" quality={50} className="absolute inset-0 -z-10" />
          <PhotoScrim className="-z-10" />
        </>
      )}
      <div className={cn("container-site relative pb-16 pt-12 md:pb-24 md:pt-16", framed && "grid items-center gap-12 lg:grid-cols-12 lg:gap-10")}>
        <div className={cn(!framed && "max-w-[72ch]", framed && "lg:col-span-7")}>
          <Breadcrumbs items={crumbs} />
          {overline && <Overline className="mb-6">{overline}</Overline>}
          <h1 className="type-depth max-w-[18ch] text-h1 text-sand-50">{title}</h1>
          {lede && <p className="mt-8 max-w-[60ch] text-lg text-mint-200 md:text-xl">{lede}</p>}
          {children}
        </div>
        {framed && image && (
          <div className="depth-print mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
            <Photo
              image={image}
              hero
              uncropped
              ratio={portrait ? "aspect-[3/4]" : "aspect-[4/3]"}
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 90vw"
              className="relative z-[1]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
