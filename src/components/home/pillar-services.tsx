"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { servicePillars } from "@/content/site";
import type { Service } from "@/content/types";

export function PillarServices({ services }: { services: Service[] }) {
  const [pillar, setPillar] = useState<(typeof servicePillars)[number]["id"] | "all">("reputation");
  const visible = useMemo(() => {
    if (pillar === "all") return services;
    const slugs = servicePillars.find((p) => p.id === pillar)?.slugs ?? [];
    return services.filter((s) => (slugs as readonly string[]).includes(s.slug));
  }, [pillar, services]);

  const labelFor = (slug: string) => servicePillars.find((p) => (p.slugs as readonly string[]).includes(slug))?.label ?? "";

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-7 border-b border-[var(--line)]" role="tablist" aria-label="Service pillars">
        {servicePillars.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={pillar === p.id}
            className={`-mb-px border-b-2 pb-3.5 text-[15px] font-semibold ${pillar === p.id ? "border-terracotta text-ink" : "border-transparent text-ink-muted"}`}
            onClick={() => setPillar(p.id)}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={pillar === "all"}
          className={`-mb-px border-b-2 pb-3.5 text-[15px] font-semibold ${pillar === "all" ? "border-terracotta text-ink" : "border-transparent text-ink-muted"}`}
          onClick={() => setPillar("all")}
        >
          All ten disciplines
        </button>
      </div>
      <div className="grid gap-x-14 md:grid-cols-2">
        {visible.map((s) => (
          <article key={s.slug} className="border-b border-[var(--line)] py-7">
            <div className="mb-2.5 flex items-baseline justify-between gap-4">
              <h3 className="text-[21px] font-semibold">
                <Link href={`/services/${s.slug}`} className="hover:underline hover:underline-offset-4">{s.title}</Link>
              </h3>
              <span className="whitespace-nowrap text-[13px] font-semibold text-terracotta">{labelFor(s.slug)}</span>
            </div>
            <p className="text-[15px] leading-[1.62] text-ink-muted">{s.short}</p>
          </article>
        ))}
      </div>
    </>
  );
}
