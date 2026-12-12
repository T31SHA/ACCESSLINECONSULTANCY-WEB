"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** One global IntersectionObserver for [data-reveal] elements (12px / 400ms / 60ms stagger). */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vh = window.innerHeight;
    const cleanups: Array<() => void> = [];

    const all = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    // Anything already on screen stays visible (no hide-then-fade flash, no LCP delay).
    const els = all.filter((el) => {
      const r = el.getBoundingClientRect();
      const onScreen = r.top < vh && r.bottom > 0;
      if (onScreen) el.classList.add("is-visible");
      return !onScreen;
    });
    root.classList.add("js");

    const hasObserver = "IntersectionObserver" in window;
    if (!hasObserver) {
      els.forEach((el) => el.classList.add("is-visible"));
    } else if (els.length) {
      const io = new IntersectionObserver(
        (entries) => {
          let i = 0;
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            el.style.setProperty("--reveal-i", String(i++));
            el.classList.add("is-visible");
            io.unobserve(el);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
      );
      els.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    if (!reduced && hasObserver) {
      // Above-the-fold headings stay put so they can paint as LCP. The rest reveal on entry.
      const pending = Array.from(document.querySelectorAll<HTMLElement>(".reveal-text:not(.motion-ready)")).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top >= vh || r.bottom <= 0;
      });
      if (pending.length) {
        const io = new IntersectionObserver((entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add("motion-ready");
            io.unobserve(e.target);
          }
        }, { threshold: 0.15 });
        pending.forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());
      }
    }

    if (!reduced && !CSS.supports("animation-timeline: view()")) {
      const pops = Array.from(document.querySelectorAll<HTMLElement>(".pop-image"));
      for (const el of pops) {
        el.classList.add("motion-observed");
        const r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.classList.add("is-in-view");
      }
      if (hasObserver && pops.length) {
        const io = new IntersectionObserver((entries) => {
          for (const e of entries) e.target.classList.toggle("is-in-view", e.isIntersecting);
        }, { threshold: 0.15 });
        pops.forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());
      }
    }

    // Chrome paints the bar on the scroll timeline. Older browsers fall back to one rAF on scroll.
    if (!CSS.supports("animation-timeline: scroll()")) {
      const bar = document.querySelector<HTMLElement>(".scroll-progress");
      if (bar) {
        bar.classList.add("is-js");
        let frame = 0;
        const update = () => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.setProperty("--scroll-progress", max > 0 ? `${(window.scrollY / max) * 100}%` : "0%");
          });
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        cleanups.push(() => {
          cancelAnimationFrame(frame);
          window.removeEventListener("scroll", update);
          window.removeEventListener("resize", update);
        });
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);
  return null;
}
