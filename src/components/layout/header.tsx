"use client";

import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const loadMobileMenu = () => void import("./mobile-menu");
const MobileMenu = dynamic(() => import("./mobile-menu").then((m) => m.MobileMenu), { ssr: false });

export type NavService = { slug: string; title: string; short: string; icon: string };

export function Header({ services }: { services: NavService[] }) {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const megaRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hoverOpened = useRef(false);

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

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const desktopNav = nav.filter((item) => item.href !== "/contact");

  return (
    <header className="theme-charcoal sticky top-0 z-50 border-b border-[var(--line)] bg-charcoal text-ink-on-dark">
      <div className="container-site relative flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label={`${site.name} home`} className="text-white">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {desktopNav.map((item) =>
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
                      if (e.detail > 0 && hoverOpened.current) { hoverOpened.current = false; return; }
                      hoverOpened.current = false;
                      setMegaOpen((o) => !o);
                    }}
                    className={cn(
                      "inline-flex min-h-11 items-center border-b-2 border-transparent px-0 text-sm font-medium text-ink-on-dark-muted transition-colors hover:text-ink-on-dark",
                      (isActive(item.href) || megaOpen) && "border-terracotta text-white",
                    )}
                  >
                    {item.label}
                  </button>
                  <div id="mega-services" hidden={!megaOpen} className="absolute inset-x-0 top-full">
                    <div className="container-site pt-2">
                      <div className="mx-auto grid w-[min(920px,calc(100vw-48px))] grid-cols-12 gap-2 border border-[rgb(22_20_18_/_0.14)] bg-paper p-3 text-ink">
                        <ul className="col-span-8 grid grid-cols-2 gap-1">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                aria-current={pathname === `/services/${s.slug}` ? "page" : undefined}
                                className="block p-3 transition-colors hover:bg-limestone aria-[current=page]:bg-limestone"
                              >
                                <span className="block text-sm font-semibold">{s.title}</span>
                                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-muted">{s.short}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="theme-charcoal col-span-4 flex flex-col justify-between bg-charcoal p-6 text-ink-on-dark">
                          <div>
                            <p className="font-display text-xl font-semibold leading-tight">Bring us the outcome. We will design the mix.</p>
                            <p className="mt-3 text-sm text-ink-on-dark-muted">One senior team integrates PR, research and behaviour change around a single objective.</p>
                          </div>
                          <Link href="/services" className="text-action-light mt-6 inline-flex">Explore all services</Link>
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
                      "inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium text-ink-on-dark-muted transition-colors hover:text-ink-on-dark",
                      isActive(item.href) && "border-terracotta text-white",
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
          <ButtonLink href="/contact" className="hidden sm:inline-flex">Start a brief</ButtonLink>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 items-center border border-[rgb(246_242_236_/_0.28)] px-3.5 text-[13px] font-medium text-ink-on-dark lg:hidden"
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
            <Menu aria-hidden strokeWidth={1.5} className="mr-2 size-4" />
            Menu
          </button>
          {menuMounted && <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} returnFocusRef={menuButtonRef} />}
        </div>
      </div>
    </header>
  );
}
