"use client";

import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { ServiceIcon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

// Radix Dialog (focus trap, scroll lock) only ships when the menu is first used.
const loadMobileMenu = () => void import("./mobile-menu");
const MobileMenu = dynamic(() => import("./mobile-menu").then((m) => m.MobileMenu), { ssr: false });

export type NavService = { slug: string; title: string; short: string; icon: string };

export function Header({ services }: { services: NavService[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const megaRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hoverOpened = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => { if (!megaOpen) hoverOpened.current = false; }, [megaOpen]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(false);
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [megaOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    // Floating glass pill: the header overlaps the top of every page (-mb = its own height) so each dark hero runs
    // under it; heroes add the same 84px to their top padding (see PageHero / home hero / HEADER_OFFSET).
    <header className="pointer-events-none sticky top-0 z-50 -mb-[84px] h-[84px] px-3 pt-3 md:px-4">
      <div
        className={cn(
          "pointer-events-auto relative mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-6 rounded-pill border pl-5 pr-2.5 transition-[background-color,border-color,box-shadow] duration-300 md:pl-7",
          scrolled
            ? "border-[rgb(15_23_20/0.08)] bg-[rgb(248_247_243/0.86)] shadow-[0_10px_40px_-12px_rgb(9_34_22/0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "border-[rgb(255_255_255/0.5)] bg-[rgb(248_247_243/0.94)] shadow-[0_8px_30px_-14px_rgb(9_34_22/0.45)] backdrop-blur-xl",
        )}
      >
        <Link href="/" aria-label={`${site.name} home`} className="text-black">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              "mega" in item && item.mega ? (
                <li
                  key={item.href}
                  ref={megaRef}
                  onMouseEnter={() => { clearTimeout(closeTimer.current); if (!megaOpen) hoverOpened.current = true; setMegaOpen(true); }}
                  onMouseLeave={() => { closeTimer.current = setTimeout(() => setMegaOpen(false), 150); }}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="mega-services"
                    onClick={(e) => {
                      // A mouse click right after hover-open shouldn't immediately close the panel.
                      if (e.detail > 0 && hoverOpened.current) { hoverOpened.current = false; return; }
                      hoverOpened.current = false;
                      setMegaOpen((o) => !o);
                    }}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1 rounded-pill px-4 text-[0.9375rem] font-medium transition-colors hover:bg-mint-50",
                      (isActive(item.href) || megaOpen) && "bg-mint-50 font-semibold text-forest-700",
                    )}
                  >
                    {item.label}
                    <ChevronDown aria-hidden strokeWidth={1.5} className={cn("size-4 transition-transform", megaOpen && "rotate-180")} />
                  </button>
                  <div
                    id="mega-services"
                    hidden={!megaOpen}
                    className="absolute inset-x-0 top-full"
                  >
                    {/* Anchored to the header container (not the trigger), so it never clips at 1024–1280px. */}
                    <div className="container-site pt-2">
                    <div className="mx-auto grid w-[min(920px,calc(100vw-48px))] grid-cols-12 gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-raised)] p-3 shadow-hover">
                      <ul className="col-span-8 grid grid-cols-2 gap-1">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              aria-current={pathname === `/services/${s.slug}` ? "page" : undefined}
                              className="group/item flex gap-3 rounded-md p-3 transition-colors hover:bg-mint-50 aria-[current=page]:bg-mint-50"
                            >
                              <ServiceIcon name={s.icon} className="mt-0.5 size-5 shrink-0 text-forest-500 transition-transform duration-200 group-hover/item:scale-110 motion-reduce:transform-none" />
                              <span>
                                <span className="block text-sm font-semibold">{s.title}</span>
                                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[var(--fg-muted)]">{s.short}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="theme-forest col-span-4 flex flex-col justify-between rounded-md bg-[var(--surface)] p-6 text-[var(--fg)]">
                        <div>
                          <p className="eyebrow text-[var(--fg-muted)]">Not sure where to start?</p>
                          <p className="mt-3 font-display text-xl font-medium leading-tight">Bring us the outcome. We&apos;ll design the mix.</p>
                          <p className="mt-3 text-sm text-[var(--fg-muted)]">One senior team integrates PR, research and behaviour change around a single objective.</p>
                        </div>
                        <Link href="/services" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-400 underline-offset-4 hover:underline">
                          Explore all services <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                        </Link>
                      </div>
                    </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-pill px-4 text-[0.9375rem] font-medium transition-colors hover:bg-mint-50",
                      isActive(item.href) && "bg-mint-50 font-semibold text-forest-700",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" withArrow className="hidden sm:inline-flex">Start a project</ButtonLink>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-pill hover:bg-[var(--line)] lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            onPointerEnter={loadMobileMenu}
            onTouchStart={loadMobileMenu}
            onFocus={loadMobileMenu}
            onClick={() => {
              setMenuMounted(true);
              setMobileOpen(true);
            }}
          >
            <Menu aria-hidden strokeWidth={1.5} />
          </button>
          {menuMounted && <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} returnFocusRef={menuButtonRef} />}
        </div>
      </div>
      {/* Reading progress: a 2px amber line pinned to the very top of the viewport. */}
      <div aria-hidden className="fixed inset-x-0 top-0 h-0.5">
        <div
          className="h-full bg-accent-400 motion-reduce:transition-none"
          style={{ width: `${progress * 100}%`, transition: "width 120ms linear" }}
        />
      </div>
    </header>
  );
}
