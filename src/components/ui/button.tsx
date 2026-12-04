import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "arrow";
type Size = "md" | "lg";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 font-semibold transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  // Amber reserved for primary CTAs only
  primary: "rounded-pill bg-accent-400 text-ink-950 hover:bg-[#f5b674] hover:shadow-hover",
  outline: "rounded-pill border border-current text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--surface)]",
  ghost: "rounded-pill text-[var(--fg)] hover:bg-[var(--line)]",
  arrow: "text-[var(--fg)] underline-offset-[6px] hover:underline !min-h-0 !px-0",
};
const sizes: Record<Size, string> = { md: "px-5 py-2.5 text-[0.9375rem]", lg: "px-7 py-3.5 text-base" };

export const buttonClasses = (variant: ButtonVariant = "primary", size: Size = "md", className?: string) =>
  cn(base, sizes[size], variants[variant], className);

const Arrow = () => (
  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
);

/** Circular arrow badge: the pill-and-disc CTA used across current agency sites. */
const ArrowBadge = ({ large }: { large?: boolean }) => (
  <span aria-hidden className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-forest-900 text-sand-50 transition-transform duration-200 group-hover:translate-x-0.5", large ? "size-9" : "size-8")}>
    <ArrowRight className={large ? "size-4" : "size-3.5"} strokeWidth={2} />
  </span>
);

type CommonProps = { variant?: ButtonVariant; size?: Size; children: ReactNode; withArrow?: boolean };

const badgePad = (variant: ButtonVariant, size: Size, withArrow?: boolean) =>
  withArrow && variant === "primary" ? (size === "lg" ? "gap-3 py-2 pl-6 pr-2" : "gap-2.5 py-1.5 pl-5 pr-1.5") : undefined;

export function Button({ variant = "primary", size = "md", className, children, withArrow, ...props }: CommonProps & ComponentProps<"button">) {
  const badge = withArrow && variant === "primary";
  return (
    <button className={buttonClasses(variant, size, cn(badgePad(variant, size, withArrow), className))} {...props}>
      {children}
      {badge ? <ArrowBadge large={size === "lg"} /> : (withArrow || variant === "arrow") && <Arrow />}
    </button>
  );
}

/** /contact carries the form bundle; prefetching it from every CTA blew the per-page JS budget. */
const isContact = (href: ComponentProps<typeof Link>["href"]) =>
  (typeof href === "string" ? href : href.pathname ?? "").startsWith("/contact");

export function ButtonLink({ variant = "primary", size = "md", className, children, withArrow, prefetch, ...props }: CommonProps & ComponentProps<typeof Link>) {
  const badge = withArrow && variant === "primary";
  return (
    <Link className={buttonClasses(variant, size, cn(badgePad(variant, size, withArrow), className))} prefetch={prefetch ?? (isContact(props.href) ? false : undefined)} {...props}>
      {children}
      {badge ? <ArrowBadge large={size === "lg"} /> : (withArrow || variant === "arrow") && <Arrow />}
    </Link>
  );
}
