import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "arrow";
type Size = "md" | "lg";

const base =
  "inline-flex min-h-11 items-center justify-center font-semibold disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "btn btn-terracotta",
  outline: "btn btn-outline-light",
  ghost: "rounded-[2px] text-[var(--fg)] transition-colors duration-200 hover:bg-[var(--line)] px-4",
  arrow: "text-action !min-h-0 !px-0",
};
const sizes: Record<Size, string> = { md: "px-6 py-3 text-sm", lg: "px-6 py-3.5 text-sm" };

export const buttonClasses = (variant: ButtonVariant = "primary", size: Size = "md", className?: string, tone?: "light" | "dark") =>
  cn(
    base,
    variant === "arrow" || variant === "ghost" ? undefined : sizes[size],
    variant === "outline" && tone === "dark" ? "btn btn-outline-dark" : variants[variant],
    className,
  );

type CommonProps = { variant?: ButtonVariant; size?: Size; children: ReactNode; withArrow?: boolean; tone?: "light" | "dark" };

export function Button({ variant = "primary", size = "md", className, children, tone, ...props }: CommonProps & ComponentProps<"button">) {
  return (
    <button className={buttonClasses(variant, size, className, tone)} {...props}>
      {children}
    </button>
  );
}

const isContact = (href: ComponentProps<typeof Link>["href"]) =>
  (typeof href === "string" ? href : href.pathname ?? "").startsWith("/contact");

export function ButtonLink({ variant = "primary", size = "md", className, children, prefetch, tone, ...props }: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses(variant, size, className, tone)} prefetch={prefetch ?? (isContact(props.href) ? false : undefined)} {...props}>
      {children}
    </Link>
  );
}
