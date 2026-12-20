import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { cn } from "@/lib/utils";

/** Charcoal statement hero for inner pages, matching the v3 editorial system. */
export function PageHero({ crumbs, title, lede, children }: {
  crumbs: Crumb[]; overline?: string; title: ReactNode; lede?: ReactNode; children?: ReactNode;
  image?: unknown; print?: boolean;
}) {
  return (
    <section className="theme-charcoal border-b border-[var(--line)] bg-charcoal text-ink-on-dark">
      <div className="container-site pb-16 pt-14 md:pb-[68px] md:pt-[72px]">
        <Breadcrumbs items={crumbs} />
        <h1 className="max-w-[19ch] text-h1 text-ink-on-dark">{title}</h1>
        {lede && <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.65] text-ink-on-dark-muted">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

export function SubpageBand({ children, tone = "paper", className }: { children: ReactNode; tone?: "paper" | "limestone" | "charcoal" | "terracotta"; className?: string }) {
  const tones = {
    paper: "bg-paper text-ink",
    limestone: "theme-limestone bg-limestone text-ink",
    charcoal: "theme-charcoal bg-charcoal text-ink-on-dark",
    terracotta: "theme-terracotta bg-terracotta text-white",
  } as const;
  return <section className={cn("band", tones[tone], className)}>{children}</section>;
}
