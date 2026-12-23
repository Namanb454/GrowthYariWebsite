import type { FormEvent, InvalidEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { TRAP_FIELD } from "@/lib/forms";

export const fieldClass =
  "h-11 w-full rounded-xl border border-border bg-white px-3.5 text-[14.5px] text-ink outline-none transition-shadow placeholder:text-muted focus:border-ink/30 focus:ring-4 focus:ring-green/15";

/** A labelled form field. Wraps its control so the label is clickable. */
export function FormField({ label, optional, className, children }: { label: string; optional?: boolean; className?: string; children: ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 flex items-baseline justify-between text-[13px] font-medium text-ink">
        {label}
        {optional && <span className="text-[12px] font-normal text-muted">Optional</span>}
      </span>
      {children}
    </label>
  );
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Shows the microcopy for a failed field. Attach as onInvalid on every required control. */
export function invalidMessage(e: InvalidEvent<Control>) {
  const el = e.currentTarget;
  el.setCustomValidity(el.type === "email" && el.validity.typeMismatch ? "Please enter a valid email address." : "Please complete this field.");
}

/** Clears the custom message once the field changes. Attach as onInput. */
export function clearInvalid(e: FormEvent<Control>) {
  e.currentTarget.setCustomValidity("");
}

export const formErrorText = "Something went wrong. Please try again.";

/** Hidden from people and screen readers; only bots fill it in (see lib/forms.ts). */
export function TrapField() {
  return (
    <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
