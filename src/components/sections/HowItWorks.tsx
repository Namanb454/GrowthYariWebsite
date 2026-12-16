"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { AlertTriangle, Check, FileSpreadsheet, Link2, Minus, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container, SectionHead, ease } from "@/components/ui/primitives";

const steps = [
  {
    title: "Set your Hiring Thesis",
    body: "Pick up to five essentials for the role. GrowthYari drafts the rest from your job description, and the bias check flags any line that could shut out good people.",
  },
  {
    title: "Invite candidates",
    body: "Share one link or upload a CSV. Candidates take the assessment on their phone or laptop, whenever suits them. No app to install, no calls to schedule.",
  },
  {
    title: "Review the evidence",
    body: "Each candidate shows up with every skill you asked for, the clip and the quote behind it. Shortlist, request an interview, or ask for more.",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="how" className="border-t border-border py-32 sm:py-40">
      <Container>
        <SectionHead
          eyebrow="How it works"
          title={
            <>
              From job post to shortlist in <span className="serif">three</span> steps.
            </>
          }
        />

        <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1.25fr] md:gap-16">
          <ol className="flex flex-col">
            {steps.map((s, i) => (
              <Step key={s.title} index={i} active={active === i} onActive={() => setActive(i)} {...s} />
            ))}
          </ol>

          <div className="hidden md:block">
            <div className="sticky top-[18vh]">
              <Frame active={active} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Step({
  index,
  title,
  body,
  active,
  onActive,
}: {
  index: number;
  title: string;
  body: string;
  active: boolean;
  onActive: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive();
  }, [inView, onActive]);

  return (
    <li ref={ref} className="flex min-h-0 flex-col border-l-2 py-2 pl-6 transition-colors duration-500 md:min-h-[46vh] md:justify-center" style={{ borderColor: active ? "var(--foreground)" : "var(--border)" }}>
      <span className="num text-[13px] text-muted">Step {index + 1}</span>
      <h3 className={cn("mt-2 text-[26px] font-medium tracking-[-0.03em] transition-colors duration-500", active ? "text-ink" : "text-ink/40 md:text-ink/35")}>{title}</h3>
      <p className={cn("mt-3 max-w-[440px] text-[16px] leading-relaxed transition-colors duration-500", active ? "text-muted" : "text-muted/70")}>{body}</p>
      {/* Phones get the screen inline, under its step */}
      <div className="mt-6 mb-10 md:hidden">
        <Screen index={index} />
      </div>
    </li>
  );
}

function Frame({ active }: { active: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="rounded-[22px] bg-surface p-2.5 shadow-[0_0_0_1px_var(--border)]">
      <div className="flex items-center gap-1.5 px-2 pt-1 pb-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-ink/10" />
        <span className="size-2.5 rounded-full bg-ink/10" />
        <span className="size-2.5 rounded-full bg-ink/10" />
        <span className="ml-3 text-[12px] text-muted">app.growthyari.com</span>
      </div>
      <div className="relative min-h-[420px] overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_var(--border)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
          >
            <Screen index={active} framed />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Screen({ index, framed }: { index: number; framed?: boolean }) {
  const wrap = framed ? "p-6" : "rounded-[18px] bg-white p-5 shadow-lift";
  if (index === 0) return <ThesisScreen className={wrap} />;
  if (index === 1) return <InviteScreen className={wrap} />;
  return <ReviewScreen className={wrap} />;
}

function ThesisScreen({ className }: { className: string }) {
  const rows = [
    { name: "Discovery", kind: "Essential" },
    { name: "Objection handling", kind: "Essential" },
    { name: "Product communication", kind: "Essential" },
    { name: "Written communication", kind: "Preferred" },
    { name: "Planning", kind: "Trainable" },
  ];
  return (
    <div className={className}>
      <p className="text-[12px] text-muted">Hiring Thesis · Inside Sales Executive</p>
      <p className="mt-1 text-[18px] font-medium tracking-[-0.02em]">What this job needs</p>
      <ul className="mt-5 divide-y divide-border rounded-xl border border-border">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center justify-between px-4 py-2.5 text-[14px]">
            {r.name}
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[12px] font-medium",
                r.kind === "Essential" ? "bg-ink text-white" : r.kind === "Preferred" ? "bg-blue-soft text-blue-ink" : "bg-surface text-muted",
              )}
            >
              {r.kind}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-3 rounded-xl bg-orange-soft px-4 py-3 text-[13px] leading-relaxed text-orange-ink">
        <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
        <span>
          <span className="font-medium">Bias check:</span> &ldquo;Fluent, accent-free English&rdquo; judges accent, not skill. Try &ldquo;explains products clearly&rdquo;.
        </span>
      </div>
    </div>
  );
}

function InviteScreen({ className }: { className: string }) {
  return (
    <div className={className}>
      <p className="text-[12px] text-muted">Invites · Inside Sales Executive</p>
      <p className="mt-1 text-[18px] font-medium tracking-[-0.02em]">Invite candidates</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-ink p-4">
          <Link2 className="size-4" aria-hidden />
          <p className="mt-3 text-[14px] font-medium">One link</p>
          <p className="mt-1 truncate rounded-md bg-surface px-2 py-1 font-mono text-[11px] text-muted">gy.app/j/inside-sales</p>
        </div>
        <div className="rounded-xl border border-border p-4">
          <FileSpreadsheet className="size-4 text-muted" aria-hidden />
          <p className="mt-3 text-[14px] font-medium">CSV upload</p>
          <p className="mt-1 text-[12px] text-muted">Up to 200 at a time</p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-4 gap-2">
        {[
          ["Sent", "148"],
          ["Opened", "121"],
          ["Started", "96"],
          ["Done", "71"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-surface px-3 py-2.5">
            <dt className="text-[11px] text-muted">{k}</dt>
            <dd className="num mt-1 text-[20px]">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 inline-flex items-center gap-2 text-[12px] text-muted">
        <Sparkles className="size-3.5 text-violet" aria-hidden /> Candidates can pause and pick up where they left off.
      </p>
    </div>
  );
}

function ReviewScreen({ className }: { className: string }) {
  const people = [
    { name: "Anjali K.", city: "Pune", marks: [1, 1, 1, 1, 1], tag: "Recommended" },
    { name: "Vikram R.", city: "Indore", marks: [1, 1, 2, 1, 1], tag: "Recommended" },
    { name: "Sneha I.", city: "Kochi", marks: [1, 0, 1, 2, 1], tag: "Worth a look" },
    { name: "Arjun P.", city: "Delhi", marks: [2, 1, 0, 1, 0], tag: "Worth a look" },
  ];
  return (
    <div className={className}>
      <p className="text-[12px] text-muted">Applicants · 71 scored</p>
      <p className="mt-1 text-[18px] font-medium tracking-[-0.02em]">Against your essentials</p>
      <ul className="mt-5 divide-y divide-border">
        {people.map((p) => (
          <li key={p.name} className="flex items-center gap-3 py-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-surface text-[11px] font-medium ring-1 ring-border ring-inset">
              {p.name.slice(0, 1)}
              {p.name.split(" ")[1]?.slice(0, 1)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-medium">{p.name}</span>
              <span className="block text-[12px] text-muted">{p.city}</span>
            </span>
            <span className="flex gap-1" aria-label="Essentials">
              {p.marks.map((m, i) => (
                <span
                  key={i}
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full",
                    m === 1 ? "bg-green text-white" : m === 2 ? "bg-green-soft text-green-ink" : "bg-orange-soft text-orange-ink",
                  )}
                >
                  {m === 0 ? <Minus className="size-3" /> : <Check className="size-3" strokeWidth={3} />}
                </span>
              ))}
            </span>
            <span className={cn("hidden rounded-full px-2 py-0.5 text-[11px] font-medium lg:inline", p.tag === "Recommended" ? "bg-green-soft text-green-ink" : "bg-surface text-muted")}>
              {p.tag}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[12px] text-muted">No overall score. Compare on the evidence.</p>
    </div>
  );
}
