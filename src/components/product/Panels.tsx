"use client";

/**
 * Product panels: the GrowthYari employer dashboard, drawn in code. Used by the hero's dashboard
 * frame and by "How it works", so the page shows one product from setup to shortlist.
 * Every name and quote here is sample data from the demo case (a hair oil brand).
 */

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarDays, Check, CircleDot, FileText, Link2, Mail, MessageCircle, Mic, Play, Quote, ShieldCheck, Star, Upload, UserCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { calls, clock, levelStyle, people, type Level } from "@/lib/session";
import { Waveform } from "@/components/ui/primitives";

export function LevelPill({ level, className }: { level: Level; className?: string }) {
  return <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-[12px] font-medium whitespace-nowrap", levelStyle[level], className)}>{level}</span>;
}

function Head({ title, sub, right }: { title: string; sub: string; right?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{title}</h3>
        <p className="mt-1 text-[13px] text-muted">{sub}</p>
      </div>
      {right}
    </div>
  );
}

const card = "rounded-2xl border border-border bg-white";

/* ---------- 1. Set up the role ---------- */

const skills = ["Discovery", "Objection handling", "Closing", "Listening", "Written follow-up"];

export function SetupPanel({ compact }: { compact?: boolean }) {
  return (
    <div>
      {!compact && (
        <Head
          title="Hiring Thesis"
          sub="Inside Sales Executive · drafted from your job description"
          right={
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[12px] font-medium text-white">
              <Check className="size-3.5" /> Approve and go live
            </span>
          }
        />
      )}
      <div className={cn("grid gap-4", !compact && "mt-6 lg:grid-cols-[0.85fr_1.15fr]")}>
        <div className="space-y-2">
          <p className="label text-[10px]! text-muted">Your material</p>
          {["Inside_Sales_JD.pdf", "Sales_script_v3.docx", "Top_objections.xlsx"].map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="flex items-center gap-2.5 rounded-xl border border-border bg-white px-3 py-2.5 text-[13px]"
            >
              <FileText className="size-4 text-muted" />
              <span className="flex-1 truncate">{f}</span>
              <Check className="size-3.5 text-green" />
            </motion.div>
          ))}
          <div className="rounded-xl bg-surface p-3 text-[12.5px] leading-relaxed">
            <p className="label mb-1.5 text-[9.5px]! text-muted">Bias check</p>
            <span className="text-orange-ink line-through decoration-orange/60">Convent-educated, fluent English speaker</span>
            <span className="mx-1.5 text-muted">→</span>
            <span className="text-green-ink">Explains products clearly in the customer&apos;s language</span>
          </div>
        </div>
        <div className={cn(card, "p-4")}>
          <div className="flex items-center justify-between">
            <p className="label text-[10px]! text-muted">Skills to assess · up to 5</p>
            <p className="num text-[11px] text-muted">5 / 5</p>
          </div>
          <ul className="mt-3 space-y-2">
            {skills.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.07 }}
                className="flex items-center gap-3 rounded-xl bg-surface px-3 py-2.5 text-[13.5px]"
              >
                <span className="grid size-5 place-items-center rounded-md bg-green text-white">
                  <Check className="size-3" />
                </span>
                <span className="flex-1">{s}</span>
                <span className="text-[11.5px] text-muted">Essential</span>
              </motion.li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-muted">Applicants are judged on these skills only. Accent and background are never scored.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. Share one link ---------- */

export function LinkPanel() {
  const invited = [
    { n: "Priya S.", via: "WhatsApp", st: "Completed" },
    { n: "Arjun M.", via: "Email", st: "Completed" },
    { n: "Neha R.", via: "WhatsApp", st: "In progress" },
    { n: "Rohit K.", via: "CSV upload", st: "Invited" },
  ];
  return (
    <div className="space-y-3">
      <div className={cn(card, "flex items-center gap-2 p-2 pl-3")}>
        <Link2 className="size-4 shrink-0 text-muted" />
        <span className="num flex-1 truncate text-[13px]">growthyari.com/a/inside-sales-acme</span>
        <span className="rounded-full bg-ink px-3 py-1.5 text-[12px] text-white">Copy link</span>
      </div>
      <div className="flex flex-wrap gap-2 text-[12.5px]">
        {[
          { i: MessageCircle, l: "WhatsApp" },
          { i: Mail, l: "Email" },
          { i: Upload, l: "Upload a list" },
        ].map((x) => (
          <span key={x.l} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5">
            <x.i className="size-3.5" /> {x.l}
          </span>
        ))}
      </div>
      <ul className={cn(card, "divide-y divide-border")}>
        {invited.map((r) => (
          <li key={r.n} className="flex items-center gap-3 px-4 py-2.5 text-[13px]">
            <span className="grid size-7 place-items-center rounded-full bg-surface text-[11px] font-medium">{r.n[0]}</span>
            <span className="flex-1">{r.n}</span>
            <span className="hidden text-muted sm:inline">{r.via}</span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[11px]",
                r.st === "Completed" && "bg-green-soft text-green-ink",
                r.st === "In progress" && "bg-blue-soft text-blue-ink",
                r.st === "Invited" && "bg-surface text-muted",
              )}
            >
              {r.st}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- 3. The live call (voice interview) ---------- */

export function CallPanel({ compact }: { compact?: boolean }) {
  const call = calls[0];
  const lines = call.lines.slice(0, 6);
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? lines.length : 1);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setN((v) => (v >= lines.length ? 1 : v + 1)), n >= lines.length ? 3200 : 1400);
    return () => clearTimeout(t);
  }, [n, lines.length, reduce]);
  const speaking = lines[Math.min(n, lines.length) - 1]?.who;

  return (
    <div className={cn("grid h-full gap-4", !compact && "lg:grid-cols-[1.35fr_0.65fr]")}>
      <div className={cn(card, "flex flex-col")}>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-ink text-white">
            <Mic className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium">Task 2 · {call.title}</p>
            <p className="text-[11px] text-muted">{call.language} · our voice AI plays the customer</p>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-green-ink">
            <span className="size-1.5 animate-pulse rounded-full bg-green" /> LIVE
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 px-4 pt-3">
          {(["ai", "applicant"] as const).map((who) => (
            <div key={who} className={cn("flex items-center gap-2.5 rounded-xl px-3 py-2 transition-colors", speaking === who ? "bg-green-soft" : "bg-surface")}>
              <span className={cn("grid size-7 place-items-center rounded-full text-[11px] font-medium", who === "ai" ? "bg-violet-soft text-violet-ink" : "bg-amber-soft text-amber-ink")}>
                {people[who][0]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-medium">{people[who]}</p>
                <p className="text-[10.5px] text-muted">{who === "ai" ? "AI customer" : "Applicant"}</p>
              </div>
              <Waveform bars={7} active={speaking === who} color={speaking === who ? "bg-green" : "bg-ink/25"} className="h-5" />
            </div>
          ))}
        </div>
        <div className="flex min-h-[220px] flex-1 flex-col justify-end gap-2 p-4">
          {lines.slice(Math.max(0, n - 4), n).map((l) => (
            <motion.div
              key={l.t}
              layout
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug",
                l.who === "ai" ? "self-start rounded-bl-md bg-surface text-ink" : "self-end rounded-br-md bg-ink text-white",
              )}
            >
              <span className={cn("label mb-0.5 block text-[9px]!", l.who === "ai" ? "text-muted" : "text-white/50")}>
                {l.who === "ai" ? `${people.ai} · AI customer` : `${people.applicant} · applicant`} · {clock(l.t)}
              </span>
              {l.text}
            </motion.div>
          ))}
        </div>
      </div>
      {!compact && (
        <div className="hidden flex-col gap-3 lg:flex">
          <div className={cn(card, "p-4")}>
            <p className="label text-[10px]! text-muted">The sales day · 8 tasks</p>
            <ul className="mt-3 space-y-2.5 text-[13px]">
              {[
                ["Personal introduction", "done"],
                ["Customer discovery", "live"],
                ["Product communication", "next"],
                ["Objection handling", "next"],
              ].map(([s, st]) => (
                <li key={s} className="flex items-center gap-2.5">
                  {st === "done" ? (
                    <Check className="size-3.5 text-green" />
                  ) : st === "live" ? (
                    <CircleDot className="size-3.5 text-green" />
                  ) : (
                    <span className="size-3.5 rounded-full border border-ink/20" />
                  )}
                  <span className={st === "next" ? "text-muted" : ""}>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 rounded-2xl bg-surface p-4">
            <p className="label text-[10px]! text-muted">The case</p>
            <p className="mt-2 text-[15px] font-medium">Acme Naturals hair oil</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">{call.context}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- 4. Two checks on every score ---------- */

export function ChecksPanel() {
  return (
    <div className="space-y-3">
      <div className={cn(card, "p-4")}>
        <p className="label text-[10px]! text-muted">Answer · Objection handling · Task 4</p>
        <p className="mt-2 text-[14px] leading-relaxed">
          &ldquo;Ek bottle do mahine chalti hai, matlab roz ka ₹6 se kam.&rdquo;
        </p>
        <p className="mt-1 text-[12px] text-muted">Priya S. · 0:18</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {["Check 1 · rubric", "Check 2 · independent"].map((c) => (
          <div key={c} className={cn(card, "flex items-center justify-between gap-2 p-4")}>
            <div>
              <p className="text-[12px] text-muted">{c}</p>
              <LevelPill level="Strong" className="mt-1.5" />
            </div>
            <ShieldCheck className="size-5 text-green" />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-green-soft px-4 py-3 text-[13px] text-green-ink">
        <Check className="size-4" /> Both checks agree. If they don&apos;t, a person on our team reviews it first.
      </div>
    </div>
  );
}

/* ---------- 5. The scorecard ---------- */

export function ScorecardPanel({ compact }: { compact?: boolean }) {
  const rows: { skill: string; level: Level; clip?: string }[] = [
    { skill: "Discovery", level: "Strong", clip: "0:19" },
    { skill: "Objection handling", level: "Strong", clip: "0:18" },
    { skill: "Closing", level: "Competent", clip: "1:26" },
    { skill: "Listening", level: "Competent" },
  ];
  return (
    <div className={cn(card, "p-4 sm:p-5")}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-amber-soft text-[15px] font-medium text-amber-ink">P</span>
          <div>
            <p className="text-[15px] font-medium">Priya S.</p>
            <p className="text-[12.5px] text-muted">Inside Sales Executive · completed all 8 tasks</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[12.5px] text-white">
            <Star className="size-3.5" /> Shortlist
          </span>
          {!compact && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12.5px] text-ink ring-1 ring-border">
              <CalendarDays className="size-3.5" /> Request interview
            </span>
          )}
        </div>
      </div>
      <div className={cn("mt-4 grid gap-4", !compact && "lg:grid-cols-2")}>
        <ul className="divide-y divide-border rounded-xl ring-1 ring-border">
          {rows.map((s, i) => (
            <motion.li
              key={s.skill}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i }}
              className="flex items-center justify-between gap-3 px-4 py-2.5"
            >
              <span className="text-[13.5px]">{s.skill}</span>
              <span className="flex items-center gap-2">
                {s.clip && (
                  <span className="num inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[11px] text-ink-soft">
                    <Play className="size-2.5 fill-current" /> {s.clip}
                  </span>
                )}
                <LevelPill level={s.level} />
              </span>
            </motion.li>
          ))}
        </ul>
        <div className="rounded-xl bg-surface p-4">
          <Quote className="size-4 text-green" />
          <p className="serif mt-2 text-[20px] leading-snug">&ldquo;Ek bottle do mahine chalti hai, matlab roz ka ₹6 se kam.&rdquo;</p>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">Turned the price into value per day before the customer asked.</p>
          <p className="num mt-2 text-[11.5px] text-muted">Objection handling · Task 4 · 0:18</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- 6. Compare and shortlist ---------- */

const compareRows: { name: string; marks: Level[]; status: "Shortlisted" | "Interview" | "New" }[] = [
  { name: "Priya S.", marks: ["Strong", "Strong", "Competent", "Strong", "Competent"], status: "Shortlisted" },
  { name: "Neha R.", marks: ["Strong", "Competent", "Competent", "Strong", "Strong"], status: "Interview" },
  { name: "Arjun M.", marks: ["Competent", "Strong", "Strong", "Competent", "Emerging"], status: "New" },
  { name: "Rohit K.", marks: ["Emerging", "Competent", "Emerging", "Competent", "Competent"], status: "New" },
];
const compareCols = ["Discovery", "Objections", "Closing", "Listening", "Written"];

export function ComparePanel() {
  return (
    <div className={cn(card, "p-4 sm:p-5")}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[14px] font-medium">
          Inside Sales Executive <span className="font-normal text-muted">· 4 of 4 applicants done</span>
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[12px] text-ink-soft">
          <UserCheck className="size-3.5" /> Shortlist ready
        </span>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-[13px]">
          <thead>
            <tr className="text-[11.5px] text-muted">
              <th className="border-b border-border px-3 py-2 font-normal">Applicant</th>
              {compareCols.map((c) => (
                <th key={c} className="border-b border-border px-3 py-2 font-normal">
                  {c}
                </th>
              ))}
              <th className="border-b border-border px-3 py-2 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r, ri) => (
              <motion.tr key={r.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: ri * 0.07 }}>
                <td className="border-b border-border px-3 py-2.5 font-medium">{r.name}</td>
                {r.marks.map((m, i) => (
                  <td key={compareCols[i]} className="border-b border-border px-3 py-2.5">
                    <LevelPill level={m} />
                  </td>
                ))}
                <td className="border-b border-border px-3 py-2.5">
                  {r.status === "Shortlisted" ? (
                    <span className="inline-flex items-center gap-1 text-green-ink">
                      <Check className="size-3.5" /> Shortlisted
                    </span>
                  ) : r.status === "Interview" ? (
                    <span className="inline-flex items-center gap-1 text-blue-ink">
                      <CalendarDays className="size-3.5" /> Interview
                    </span>
                  ) : (
                    <span className="text-muted">New</span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted">
          <LevelPill level="Strong" /> <LevelPill level="Competent" /> <LevelPill level="Emerging" /> · Sample applicants
        </span>
        <p className="text-[12.5px] font-medium">Compare on the evidence, skill by skill.</p>
      </div>
    </div>
  );
}
