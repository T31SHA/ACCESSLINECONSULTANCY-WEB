"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Perspective image entrance with a CSS view-timeline exit and an observer fallback. */
export function PopImage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches || CSS.supports("animation-timeline: view()")) return;
    node.classList.add("motion-observed");
    const observer = new IntersectionObserver(([entry]) => node.classList.toggle("is-in-view", entry.isIntersecting), { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={cn("pop-image", className)}>{children}</div>;
}
