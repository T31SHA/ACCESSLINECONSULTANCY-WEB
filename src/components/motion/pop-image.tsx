import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Perspective image entrance. Chrome runs this on the view() timeline.
 * Browsers without it get an IntersectionObserver fallback from RevealObserver.
 */
export function PopImage({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("pop-image", className)}>{children}</div>;
}
