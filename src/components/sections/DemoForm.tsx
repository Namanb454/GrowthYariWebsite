"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/cn";

const roles = ["Inside sales", "Telesales", "Customer support", "Business development", "Collections", "Other"];
const hires = ["1–5", "6–20", "21–50", "50+"];
const languages = ["English", "Hindi", "Hinglish"];

const field =
  "h-11 w-full rounded-xl border border-border bg-white px-3.5 text-[14.5px] text-ink outline-none transition-shadow placeholder:text-muted focus:border-ink/30 focus:ring-4 focus:ring-green/15";

function Field({ label, optional, group, children, className }: { label: string; optional?: boolean; group?: boolean; children: React.ReactNode; className?: string }) {
  const Tag = group ? "div" : "label";
  return (
    <Tag className={cn("block", className)}>
      <span className="mb-1.5 flex items-baseline justify-between text-[13px] font-medium text-ink">
        {label}
        {optional && <span className="text-[12px] font-normal text-muted">Optional</span>}
      </span>
      {children}
    </Tag>
  );
}

function Chips({ name, options, value, onToggle }: { name: string; options: string[]; value: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={name}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(o)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] transition-colors",
              on ? "bg-ink text-white" : "bg-surface text-ink-soft hover:bg-border",
            )}
          >
            {on && <Check className="size-3.5" aria-hidden />}
            {o}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Demo request form. UI only for now: on submit it shows a confirmation and sends nothing.
 * Wire `onSubmit` to a calendar link, CRM or API route when one is chosen.
 */
export function DemoForm() {
  const [sent, setSent] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [langs, setLangs] = useState<string[]>(["Hinglish"]);
  const toggle = (set: React.Dispatch<React.SetStateAction<string[]>>) => (v: string) =>
    set((list) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]));

  return (
    <div className="rounded-[26px] border border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-xl sm:p-2">
      <div className="rounded-[20px] bg-white p-5 text-ink shadow-frame sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
              <CheckCircle2 className="mx-auto size-12 text-green" aria-hidden />
              <h2 className="mt-5 text-3xl">Thanks, we&apos;ve got your request.</h2>
              <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                Our team will get back to you within one working day to fix a time for your demo.
              </p>
              <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-ink-2">
                Back to the homepage
              </Link>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              exit={{ opacity: 0, y: -10 }}
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <div>
                <h2 className="text-2xl tracking-tight">Request your demo</h2>
                <p className="mt-1 text-[14px] text-muted">Takes about a minute. We reply within one working day.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name">
                  <input required name="name" autoComplete="name" className={field} placeholder="Ananya Sharma" />
                </Field>
                <Field label="Work email">
                  <input required type="email" name="email" autoComplete="email" className={field} placeholder="ananya@company.com" />
                </Field>
                <Field label="Phone or WhatsApp">
                  <input required type="tel" name="phone" autoComplete="tel" className={field} placeholder="+91 98xxx xxxxx" />
                </Field>
                <Field label="Company">
                  <input required name="company" autoComplete="organization" className={field} placeholder="Company name" />
                </Field>
                <Field label="Your role">
                  <select required name="title" defaultValue="" className={field}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option>Founder or CEO</option>
                    <option>HR or talent acquisition</option>
                    <option>Sales or support leader</option>
                    <option>Operations</option>
                    <option>Staffing agency</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="Team size">
                  <select required name="size" defaultValue="" className={field}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option>1–50</option>
                    <option>51–200</option>
                    <option>201–1,000</option>
                    <option>1,000+</option>
                  </select>
                </Field>
              </div>

              <Field group label="Which roles are you hiring for?">
                <Chips name="Roles" options={roles} value={picked} onToggle={toggle(setPicked)} />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Hires per month">
                  <select required name="hires" defaultValue="" className={field}>
                    <option value="" disabled>
                      Select
                    </option>
                    {hires.map((h) => (
                      <option key={h}>{h}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Applicants per month" optional>
                  <input name="applicants" inputMode="numeric" className={field} placeholder="e.g. 400" />
                </Field>
              </div>

              <Field group label="Languages your team sells in">
                <Chips name="Languages" options={languages} value={langs} onToggle={toggle(setLangs)} />
              </Field>

              <Field label="Anything we should know?" optional>
                <textarea
                  name="message"
                  rows={3}
                  className={cn(field, "h-auto resize-none py-3")}
                  placeholder="The product your team sells, how you screen today, when your next batch starts…"
                />
              </Field>

              <button
                type="submit"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] transition-colors hover:bg-ink-2"
              >
                Request a demo <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </button>
              <p className="text-center text-[12px] text-muted">We only use these details to arrange your demo.</p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
