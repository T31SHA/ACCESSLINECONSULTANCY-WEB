import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "arrow";
type Size = "md" | "lg";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 font-semibold disabled:pointer-events-none disabled:opacity-50";

// primary + outline are liquid glass pills (.liquid in globals.css): they lift on hover, a new colour rises
// from the base, press squashes them and a ring ripples out. Amber stays reserved for primary CTAs.
const variants: Record<ButtonVariant, string> = {
  primary: "liquid liquid-primary rounded-pill",
  outline: "liquid liquid-outline rounded-pill border border-current",
  ghost: "rounded-pill text-[var(--fg)] transition-[background-color,color] duration-200 ease-out hover:bg-[var(--line)]",
  arrow: "text-[var(--fg)] underline-offset-[6px] transition-colors duration-200 ease-out hover:underline !min-h-0 !px-0",
};
const sizes: Record<Size, string> = { md: "px-5 py-2.5 text-[0.9375rem]", lg: "px-7 py-3.5 text-base" };

export const buttonClasses = (variant: ButtonVariant = "primary", size: Size = "md", className?: string) =>
  cn(base, sizes[size], variants[variant], className);

const Arrow = () => (
  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
);

type CommonProps = { variant?: ButtonVariant; size?: Size; children: ReactNode; withArrow?: boolean };

export function Button({ variant = "primary", size = "md", className, children, withArrow, ...props }: CommonProps & ComponentProps<"button">) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {(withArrow || variant === "arrow") && <Arrow />}
    </button>
  );
}

/** /contact carries the form bundle; prefetching it from every CTA blew the per-page JS budget. */
const isContact = (href: ComponentProps<typeof Link>["href"]) =>
  (typeof href === "string" ? href : href.pathname ?? "").startsWith("/contact");

export function ButtonLink({ variant = "primary", size = "md", className, children, withArrow, prefetch, ...props }: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses(variant, size, className)} prefetch={prefetch ?? (isContact(props.href) ? false : undefined)} {...props}>
      {children}
      {(withArrow || variant === "arrow") && <Arrow />}
    </Link>
  );
}
