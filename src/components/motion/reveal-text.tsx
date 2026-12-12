import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Word-mask reveal that keeps the authored phrase as the accessible name. */
export function RevealText({ children, className, id }: { children: string; className?: string; id?: string }) {
  return (
    <span className={cn("reveal-text", className)}>
      <span id={id} className="sr-only">{children}</span>
      {children.split(/\s+/).map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="reveal-word"
          style={{ "--word-index": i } as CSSProperties}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
