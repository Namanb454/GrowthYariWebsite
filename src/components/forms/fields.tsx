import type { FormEvent, InvalidEvent, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export const fieldClass =
  "h-12.5 w-full rounded-xl border border-[#cdc3d5] bg-white px-4 text-[16px] text-ink outline-none transition-shadow focus:border-ink focus:ring-4 focus:ring-rose/30";

/** A labelled form field. Wraps its control so the label is clickable. */
export function FormField({ label, optional, className, children }: { label: string; optional?: boolean; className?: string; children: ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 flex items-baseline justify-between text-[15px] font-medium">
        {label}
        {optional && <span className="text-[14px] font-normal text-mute">Optional</span>}
      </span>
      {children}
    </label>
  );
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Spread on every required control: marks it required and explains what is wrong in plain words. */
export const required = {
  required: true,
  onInvalid: (e: InvalidEvent<Control>) => {
    const el = e.currentTarget;
    el.setCustomValidity(el.type === "email" && el.validity.typeMismatch ? "Please enter a valid email address." : "Please complete this field.");
  },
  onInput: (e: FormEvent<Control>) => e.currentTarget.setCustomValidity(""),
};

/** The white card both forms sit in. */
export function FormCard({ children }: { children: ReactNode }) {
  return <div className="rounded-[28px] bg-white p-[clamp(20px,2.8vw,40px)] text-ink">{children}</div>;
}

export function Sent({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="status" className="py-14 motion-safe:animate-[rise_0.45s_cubic-bezier(0.2,0.8,0.2,1)]">
      <h2 className="text-[clamp(32px,3.4vw,48px)]">{title}</h2>
      <p className="mt-4 max-w-[40ch] text-[19px] text-mute">{children}</p>
      <Link href="/" className="mt-7 inline-block font-medium underline decoration-1 underline-offset-4">
        Back to the homepage
      </Link>
    </div>
  );
}

/** Error line, submit button and the privacy line at the end of a form. */
export function FormEnd({ failed, sending, label }: { failed: boolean; sending: boolean; label: string }) {
  return (
    <>
      {failed && (
        <p role="alert" className="text-[16px] text-[#b3261e]">
          We couldn’t send that. Please try again.
        </p>
      )}
      <button type="submit" disabled={sending} className="min-h-13 w-full rounded-full bg-ink text-[17px] font-medium text-white transition-colors hover:bg-night-2 disabled:opacity-60">
        {sending ? "Sending…" : label}
      </button>
      <p className="text-center text-[14px] text-mute">
        By sending this form, you agree to our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    </>
  );
}
