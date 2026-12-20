import { CircleAlert } from "lucide-react";
import { forwardRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass =
  "block w-full min-h-12 rounded-[2px] border border-[rgb(22_20_18_/_0.24)] bg-white px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 transition-[border-color] hover:border-ink-muted focus-visible:border-terracotta aria-[invalid=true]:border-[#B42318]";

export function Field({ id, label, error, hint, required, children, className }: {
  id: string; label: string; error?: string; hint?: string; required?: boolean; children: ReactNode; className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label} {required ? <span aria-hidden className="text-terracotta">*</span> : <span className="font-normal text-[var(--fg-muted)]">(optional)</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="text-sm text-[var(--fg-muted)]">{hint}</p>}
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-medium text-[#B42318]">
          <CircleAlert aria-hidden strokeWidth={2} className="mt-0.5 size-4 shrink-0" />{error}
        </p>
      )}
    </div>
  );
}

export const describedBy = (id: string, error?: string, hint?: string) =>
  [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;

export const Input = forwardRef<HTMLInputElement, ComponentProps<"input">>(function Input({ className, ...p }, ref) {
  return <input ref={ref} className={cn(inputClass, className)} {...p} />;
});
export const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<"textarea">>(function Textarea({ className, ...p }, ref) {
  return <textarea ref={ref} className={cn(inputClass, "min-h-32 resize-y", className)} {...p} />;
});
export const Select = forwardRef<HTMLSelectElement, ComponentProps<"select">>(function Select({ className, ...p }, ref) {
  return <select ref={ref} className={cn(inputClass, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2343504A%22 stroke-width=%221.5%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10", className)} {...p} />;
});

export const Honeypot = (p: ComponentProps<"input">) => (
  <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
    <label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" {...p} /></label>
  </div>
);
