"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FormField, TrapField, clearInvalid, fieldClass, formErrorText, invalidMessage } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { sendContactMessage } from "@/lib/demo-request";
import { useReady } from "@/lib/use-ready";

const topics = ["Product Enquiry", "Pricing Enquiry", "Business Partnership", "Technical Support", "Other"];

/** Contact form. Messages are saved as enquiries in the admin dashboard (see lib/demo-request.ts). */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const ready = useReady();

  return (
    <div className="rounded-[26px] border border-line bg-white p-1.5 sm:p-2">
      <div className="rounded-[20px] bg-white p-5 text-ink shadow-frame sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
              <CheckCircle2 className="mx-auto size-12 text-green" aria-hidden />
              <h2 className="mt-5 text-3xl">Thank you for reaching out.</h2>
              <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-muted">Our team will be in touch.</p>
              <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-ink-2">
                Back to the homepage
              </Link>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              // Without JavaScript the browser would put the answers in the page address; "post" keeps them out.
              method="post"
              exit={{ opacity: 0, y: -10 }}
              onSubmit={async (e) => {
                e.preventDefault();
                setFailed(false);
                setSending(true);
                try {
                  await sendContactMessage(e.currentTarget);
                  setSent(true);
                } catch {
                  setFailed(true);
                } finally {
                  setSending(false);
                }
              }}
              className="space-y-5"
            >
              <h2 className="text-2xl tracking-tight">Get in touch.</h2>
              <TrapField />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Full Name">
                  <input required onInvalid={invalidMessage} onInput={clearInvalid} name="name" autoComplete="name" className={fieldClass} />
                </FormField>
                <FormField label="Work Email">
                  <input required onInvalid={invalidMessage} onInput={clearInvalid} type="email" name="email" autoComplete="email" className={fieldClass} />
                </FormField>
                <FormField label="Company Name" optional>
                  <input name="company" autoComplete="organization" className={fieldClass} />
                </FormField>
                <FormField label="Phone Number" optional>
                  <input type="tel" name="phone" autoComplete="tel" className={fieldClass} />
                </FormField>
              </div>

              <FormField label="How can we help you?">
                <select required onInvalid={invalidMessage} onInput={clearInvalid} name="topic" defaultValue="" className={fieldClass}>
                  <option value="" disabled>
                    Select
                  </option>
                  {topics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Your Message">
                <textarea required onInvalid={invalidMessage} onInput={clearInvalid} name="message" rows={5} className={cn(fieldClass, "h-auto resize-none py-3")} />
              </FormField>

              {failed && (
                <p role="alert" className="text-[14px] text-red-600">
                  {formErrorText}
                </p>
              )}
              <button
                type="submit"
                disabled={!ready || sending}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] transition-colors hover:bg-ink-2 disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
                {!sending && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
              </button>
              <p className="text-center text-[12px] text-muted">By submitting this form, you agree to our Privacy Policy.</p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
