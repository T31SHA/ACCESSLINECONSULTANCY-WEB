"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { RefObject } from "react";
import { ButtonLink } from "@/components/ui/button";
import { nav, site } from "@/content/site";
import { Logo } from "./logo";

export function MobileMenu({ open, onOpenChange, returnFocusRef }: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Content
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnFocusRef.current?.focus();
          }}
          className="theme-charcoal fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-charcoal text-ink-on-dark">
          <Dialog.Title className="sr-only">Site menu</Dialog.Title>
          <Dialog.Description className="sr-only">Primary navigation</Dialog.Description>
          <div className="container-site flex h-16 shrink-0 items-center justify-between md:h-20">
            <Link href="/" className="text-white" onClick={() => onOpenChange(false)}><Logo /></Link>
            <Dialog.Close className="inline-flex min-h-11 items-center border border-[rgb(246_242_236_/_0.28)] px-3.5 text-[13px] font-medium" aria-label="Close menu">
              <X aria-hidden strokeWidth={1.5} className="mr-2 size-4" />
              Close
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="container-site flex-1 py-6">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => onOpenChange(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex min-h-12 items-center border-b border-[var(--line)] py-3 text-[15px] font-medium text-ink-on-dark-muted aria-[current=page]:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-site space-y-4 pb-10">
            <ButtonLink href="/contact" size="lg" className="w-full" onClick={() => onOpenChange(false)}>Start a brief</ButtonLink>
            <p className="flex flex-wrap gap-x-6 text-sm text-ink-on-dark-muted">
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{site.email}</a>
              <a href={site.phoneHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{site.phone}</a>
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
