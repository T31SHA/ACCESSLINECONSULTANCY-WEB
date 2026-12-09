"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const live = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scene root. Pointer position drives the back plane and the type, without re-rendering. */
export function Stage({
  children,
  className,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section
      ref={ref}
      aria-labelledby={labelledBy}
      className={cn("stage", className)}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || !live()) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", ((e.clientX - r.left) / r.width).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - r.top) / r.height).toFixed(3));
      }}
      onPointerLeave={() => {
        ref.current?.style.removeProperty("--px");
        ref.current?.style.removeProperty("--py");
      }}
    >
      {children}
    </section>
  );
}

/**
 * A physical slab: resting angle, a back edge, a specular highlight, and a shadow
 * that slides opposite the pointer. Still for coarse pointers and reduced motion.
 */
export function Tilt({ children, className, max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn("slab", className)}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || !live()) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--shift", px.toFixed(3));
      }}
      onPointerLeave={() => {
        const el = ref.current;
        if (!el) return;
        el.style.removeProperty("--ry");
        el.style.removeProperty("--rx");
        el.style.removeProperty("--mx");
        el.style.removeProperty("--my");
        el.style.removeProperty("--shift");
      }}
    >
      <span aria-hidden className="slab-edge" />
      <span aria-hidden className="slab-light" />
      <div className="slab-face">{children}</div>
    </div>
  );
}
