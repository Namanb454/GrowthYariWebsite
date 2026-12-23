"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FormField, TrapField, clearInvalid, fieldClass, formErrorText, invalidMessage } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { sendDemoRequest } from "@/lib/demo-request";
import { useReady } from "@/lib/use-ready";

const companySizes = ["1–10 employees", "11–50 employees", "51–200 employees", "201–500 employees", "500+ employees"];
const volumes = ["Under 25", "25–100", "101–500", "500+", "Not sure yet"];

/** Demo request form. Requests are saved as enquiries in the admin dashboard (see lib/demo-request.ts). */
export function DemoForm() {
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const ready = useReady();

  return (
    <div className="rounded-[26px] border border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-xl sm:p-2">
      <div className="rounded-[20px] bg-white p-5 text-ink shadow-frame sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
              <CheckCircle2 className="mx-auto size-12 text-green" aria-hidden />
              <h2 className="mt-5 text-3xl">Thank you for your interest in GrowthYari.</h2>
              <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                We&apos;ve received your demo request. Our team will get back to you within one working day to fix a time for your demo.
              </p>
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
                  await sendDemoRequest(e.currentTarget);
                  setSent(true);
                } catch {
                  setFailed(true);
                } finally {
                  setSending(false);
                }
              }}
              className="space-y-5"
            >
              <h2 className="text-2xl tracking-tight">Request a demo</h2>
              <TrapField />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Full Name">
                  <input required onInvalid={invalidMessage} onInput={clearInvalid} name="name" autoComplete="name" className={fieldClass} />
                </FormField>
                <FormField label="Work Email">
                  <input required onInvalid={invalidMessage} onInput={clearInvalid} type="email" name="email" autoComplete="email" className={fieldClass} />
                </FormField>
                <FormField label="Company Name">
                  <input required onInvalid={invalidMessage} onInput={clearInvalid} name="company" autoComplete="organization" className={fieldClass} />
                </FormField>
                <FormField label="Phone Number">
                  <input required onInvalid={invalidMessage} onInput={clearInvalid} type="tel" name="phone" autoComplete="tel" className={fieldClass} />
                </FormField>
                <FormField label="Your Designation">
                  <input required onInvalid={invalidMessage} onInput={clearInvalid} name="designation" className={fieldClass} />
                </FormField>
                <FormField label="Company Size">
                  <select required onInvalid={invalidMessage} onInput={clearInvalid} name="size" defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select
                    </option>
                    {companySizes.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField label="Which roles are you hiring for?">
                <input required onInvalid={invalidMessage} onInput={clearInvalid} name="roles" className={fieldClass} />
              </FormField>

              <FormField label="Expected monthly assessment volume">
                <select required onInvalid={invalidMessage} onInput={clearInvalid} name="volume" defaultValue="" className={fieldClass}>
                  <option value="" disabled>
                    Select
                  </option>
                  {volumes.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Anything else you would like us to know?" optional>
                <textarea name="message" rows={3} className={cn(fieldClass, "h-auto resize-none py-3")} />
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
                {sending ? "Getting things ready..." : "Request a Demo"}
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
