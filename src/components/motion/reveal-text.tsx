"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Word-mask reveal that keeps the authored phrase as the accessible name. */
export function RevealText({ children, className, id }: { children: string; className?: string; id?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reveal = () => el.classList.add("motion-ready");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      reveal(); observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <span ref={ref} className={cn("reveal-text", className)}><span id={id} className="sr-only">{children}</span>{children.split(/\s+/).map((word, i) => <span key={`${word}-${i}`} aria-hidden="true" className="reveal-word" style={{ "--word-index": i } as React.CSSProperties}>{word}</span>)}</span>;
}
