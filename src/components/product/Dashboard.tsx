"use client";

/**
 * The GrowthYari recruiter dashboard (version 3), drawn in code from the design canvas.
 * Four views: role setup, a live voice interview, a scorecard and the applicants list.
 * Sample data only (Brightpath Finserv hiring an Inside Sales Executive).
 */

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Mail, MessageCircle, Mic, Play, Smartphone, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

/* ---------- Palette: the dashboard's accents, each with a tint and an ink ---------- */

export const tone = {
  violet: { c: "#6E56CF", bg: "#EEEAFE", fg: "#4A3AA0" },
  blue: { c: "#3E8EDE", bg: "#E5F1FD", fg: "#0B4F8A" },
  amber: { c: "#FFB224", bg: "#FFF4E0", fg: "#8A4B00" },
  green: { c: "#00A676", bg: "#E7F6F0", fg: "#00704F" },
  pink: { c: "#E5487F", bg: "#FDEFF4", fg: "#9B1D52" },
  orange: { c: "#F76B15", bg: "#FFEFE3", fg: "#8A3A0B" },
  red: { c: "#D92D20", bg: "#FEEBEC", fg: "#B42318" },
  grey: { c: "#B9B9C2", bg: "#F1F1F3", fg: "#45454D" },
} as const;
type Tone = keyof typeof tone;

function Chip({ t, children, className }: { t: Tone; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium whitespace-nowrap", className)} style={{ background: tone[t].bg, color: tone[t].fg }}>
      {children}
    </span>
  );
}

const card = "rounded-2xl border border-border bg-white";
const kicker = "label text-[10px]! text-muted";

function Head({ crumb, title, right }: { crumb: string; title: string; right?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-[12px] text-muted">{crumb}</p>
        <h3 className="mt-0.5 text-xl font-medium tracking-tight sm:text-[22px]">{title}</h3>
      </div>
      {right}
    </div>
  );
}

/* ---------- 1. Role setup ---------- */

const files = [
  { ext: "PDF", name: "Inside Sales JD.pdf", sub: "Job description · 2 pages", t: "red" as Tone },
  { ext: "DOC", name: "Sales call script.docx", sub: "Opening, pitch, closing", t: "blue" as Tone },
  { ext: "XLS", name: "Common objections.xlsx", sub: "24 objections with best answers", t: "green" as Tone },
  { ext: "MP3", name: "4 best sales calls", sub: "38 minutes of recordings", t: "violet" as Tone },
];
export const rubric = [
  { name: "Objection handling", w: 30, t: "violet" as Tone },
  { name: "Clarity", w: 25, t: "blue" as Tone },
  { name: "Product understanding", w: 20, t: "amber" as Tone },
  { name: "Listening", w: 15, t: "green" as Tone },
  { name: "Tone", w: 10, t: "pink" as Tone },
];
export const plan = [
  { title: "Warm-up", sub: "Name, city, why sales", min: 2, t: "blue" as Tone },
  { title: "Experience questions", sub: "Targets, a deal they lost, follow-ups", min: 3, t: "amber" as Tone },
  { title: "Role-play: price objection", sub: "Yari plays a shop owner buying billing software", min: 5, t: "violet" as Tone },
  { title: 'Role-play: "Send me an email"', sub: "Yari plays a busy clinic owner", min: 4, t: "pink" as Tone },
  { title: "Wrap-up", sub: "Applicant questions and next steps", min: 1, t: "green" as Tone },
];
const hist = [8, 12, 15, 17, 17, 10, 8, 5, 4, 2, 1, 1];

export function FilesCard() {
  return (
    <div className={cn(card, "p-4")}>
      <p className={kicker}>What Yari learned from</p>
      <ul className="mt-3 space-y-2">
        {files.map((f, i) => (
          <motion.li
            key={f.name}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.06 * i }}
            className="flex items-center gap-3 rounded-xl px-1 py-1"
          >
            <span className="grid h-8 w-9 shrink-0 place-items-center rounded-lg font-mono text-[9.5px] font-semibold" style={{ background: tone[f.t].bg, color: tone[f.t].fg }}>
              {f.ext}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium">{f.name}</span>
              <span className="block truncate text-[11.5px] text-muted">{f.sub}</span>
            </span>
            <Check className="size-3.5 shrink-0 text-green" />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function RubricCard({ pass = true }: { pass?: boolean }) {
  const mx = Math.max(...hist);
  return (
    <div className={cn(card, "p-4")}>
      <div className="flex items-center justify-between">
        <p className={kicker}>Rubric · how much each skill counts</p>
        <Chip t="green">Total 100%</Chip>
      </div>
      <ul className="mt-3 space-y-2.5">
        {rubric.map((r, i) => (
          <li key={r.name} className="flex items-center gap-3 text-[12.5px]">
            <span className="w-36 shrink-0 truncate text-ink-soft">{r.name}</span>
            <span className="relative h-1.5 flex-1 rounded-full bg-surface">
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: tone[r.t].c }}
                initial={{ width: 0 }}
                animate={{ width: `${r.w * 3}%` }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
            <span className="num w-8 text-right font-mono text-[11.5px]">{r.w}%</span>
          </li>
        ))}
      </ul>
      {pass && (
        <div className="mt-4 rounded-xl bg-surface p-3">
          <div className="flex items-baseline justify-between text-[12px]">
            <span className="font-medium">Pass mark 65</span>
            <span className="text-muted">
              <span className="font-medium text-green-ink">31 of 100</span> would pass
            </span>
          </div>
          <div className="mt-2 flex h-9 items-end gap-1" aria-hidden>
            {hist.map((c, i) => (
              <span key={i} className="flex-1 rounded-sm" style={{ height: `${(c / mx) * 100}%`, background: 40 + i * 5 >= 65 ? tone.green.c : "#E2E2E8" }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function PlanCard() {
  const total = plan.reduce((a, p) => a + p.min, 0);
  return (
    <div className={cn(card, "p-4")}>
      <div className="flex items-center justify-between">
        <p className={kicker}>Interview plan</p>
        <span className="text-[11.5px] text-muted">5 parts · about {total} min · voice first</span>
      </div>
      <div className="mt-3 flex h-1.5 overflow-hidden rounded-full" aria-hidden>
        {plan.map((p) => (
          <span key={p.title} style={{ flex: p.min, background: tone[p.t].c }} className="border-r-2 border-white last:border-0" />
        ))}
      </div>
      <ul className="mt-3 space-y-2">
        {plan.map((p, i) => (
          <li key={p.title} className="flex items-center gap-3 text-[12.5px]">
            <span className="grid size-5 shrink-0 place-items-center rounded-md text-[10.5px] font-semibold" style={{ background: tone[p.t].bg, color: tone[p.t].fg }}>
              {i + 1}
            </span>
            <span className="min-w-0 flex-1 truncate">
              <span className="font-medium">{p.title}</span> <span className="text-muted">· {p.sub}</span>
            </span>
            <span className="num font-mono text-[11px] text-muted">{p.min} min</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SetupView() {
  const steps = [
    { title: "Materials", sub: "7 files added", t: "blue" as Tone },
    { title: "Interview plan", sub: "5 parts, 15 min", t: "violet" as Tone },
    { title: "Rubric and pass mark", sub: "Ready to approve", t: "amber" as Tone },
    { title: "Invite applicants", sub: "WhatsApp, email, SMS", t: "green" as Tone },
  ];
  return (
    <div>
      <Head
        crumb="Roles / Setup"
        title="Inside Sales Executive"
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[12px] font-medium text-white">
            <Check className="size-3.5" /> Approve and go live
          </span>
        }
      />
      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.title} className="flex items-center gap-2.5 rounded-xl px-3 py-2" style={{ background: tone[s.t].bg }}>
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-[11px] font-semibold" style={{ color: tone[s.t].fg }}>
              {i + 1}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-medium" style={{ color: tone[s.t].fg }}>
                {s.title}
              </span>
              <span className="block truncate text-[11px]" style={{ color: tone[s.t].fg, opacity: 0.75 }}>
                {s.sub}
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3">
          <FilesCard />
          <div className={cn(card, "flex flex-wrap items-center gap-2 p-4")}>
            <p className={cn(kicker, "mr-1")}>Languages</p>
            {["Hinglish", "English", "Hindi"].map((l, i) => (
              <span key={l} className={cn("rounded-full px-3 py-1 text-[12px]", i < 2 ? "bg-ink text-white" : "border border-border text-ink-soft")}>
                {l}
              </span>
            ))}
          </div>
        </div>
        <RubricCard />
      </div>
    </div>
  );
}

/* ---------- 2. Voice interview (live) ---------- */

export const transcript = [
  { t: "03:52", who: "Customer", text: "₹3,500 a month? Bahut mehnga hai. That is too expensive." },
  { t: "04:12", who: "Sneha", text: "I understand. Aap abhi kis se compare kar rahe hain?" },
  { t: "04:20", who: "Customer", text: "Another app charges ₹2,500." },
  { t: "04:40", who: "Sneha", text: "Does that one track stock? If it saves even one wrong order a month, the difference pays for itself." },
  { t: "05:58", who: "Sneha", text: "Sending the details now. Can I call you Friday at 11 to answer any questions?" },
];
const wave = [8, 14, 22, 12, 18, 26, 10, 16, 24, 20, 12, 8, 18, 28, 22, 14, 10, 20, 26, 16, 12, 22, 18, 8, 14, 24, 28, 18, 12, 10, 16, 22, 26, 20, 14, 8, 12, 18, 24, 16, 10, 20, 28, 22, 14, 12, 18, 8];

export function InterviewView({ compact }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? transcript.length : 1);
  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setN((v) => (v >= transcript.length ? 1 : v + 1)), n >= transcript.length ? 2600 : 1300);
    return () => clearTimeout(id);
  }, [n, reduce]);
  const last = transcript[n - 1];
  const ai = last.who === "Customer";

  return (
    <div className={cn("grid gap-3", !compact && "lg:grid-cols-[1.4fr_0.6fr]")}>
      <div className={cn(card, "flex flex-col")}>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="grid size-8 place-items-center rounded-full" style={{ background: tone.violet.bg, color: tone.violet.fg }}>
            <Mic className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium">Sneha Iyer · Role-play: price objection</p>
            <p className="text-[11px] text-muted">Hinglish · Yari plays a shop owner buying billing software</p>
          </div>
          <Chip t="red">
            <span className="size-1.5 animate-pulse rounded-full bg-current" /> LIVE {last.t}
          </Chip>
        </div>
        <div className="flex h-12 items-center gap-[3px] px-4" aria-hidden>
          {wave.map((h, i) => (
            <span
              key={i}
              className={cn("w-[3px] flex-1 rounded-full", !reduce && "animate-wave")}
              style={{ height: `${h * 1.4}px`, background: ai ? tone.violet.c : tone.green.c, opacity: 0.35 + ((i * 37) % 60) / 100, animationDelay: `${(i * 83) % 900}ms` }}
            />
          ))}
        </div>
        <div className="flex min-h-[200px] flex-1 flex-col justify-end gap-2 px-4 pb-4">
          {transcript.slice(Math.max(0, n - 3), n).map((l) => {
            const isAi = l.who === "Customer";
            return (
              <motion.div
                key={l.t}
                layout
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("max-w-[86%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug", isAi ? "self-start rounded-bl-md" : "self-end rounded-br-md bg-ink text-white")}
                style={isAi ? { background: tone.violet.bg, color: tone.violet.fg } : undefined}
              >
                <span className={cn("mb-0.5 block font-mono text-[9.5px] tracking-wide uppercase", isAi ? "opacity-70" : "text-white/50")}>
                  {isAi ? "Yari · AI customer" : "Sneha · applicant"} · {l.t}
                </span>
                {l.text}
              </motion.div>
            );
          })}
        </div>
      </div>
      {compact && (
        <div className="rounded-2xl bg-white/80 p-4">
          <p className={kicker}>Customer Yari is playing</p>
          <p className="mt-1.5 text-[13.5px] font-medium">Shop owner, Pune · budget about ₹2,000 a month</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted">Compares every price with another app. Will push back twice before agreeing to a follow-up call.</p>
        </div>
      )}
      {!compact && (
        <div className="hidden flex-col gap-3 lg:flex">
          <div className={cn(card, "p-4")}>
            <p className={kicker}>Interview plan · 15 min</p>
            <ul className="mt-3 space-y-2.5 text-[12.5px]">
              {plan.map((p, i) => (
                <li key={p.title} className="flex items-center gap-2.5">
                  {i < 2 ? (
                    <Check className="size-3.5 text-green" />
                  ) : i === 2 ? (
                    <span className="size-3.5 rounded-full border-[3px]" style={{ borderColor: tone.violet.c }} />
                  ) : (
                    <span className="size-3.5 rounded-full border border-ink/20" />
                  )}
                  <span className={cn("truncate", i > 2 && "text-muted")}>{p.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 rounded-2xl p-4" style={{ background: tone.amber.bg }}>
            <p className="label text-[10px]!" style={{ color: tone.amber.fg }}>
              Customer persona
            </p>
            <p className="mt-2 text-[14px] font-medium" style={{ color: tone.amber.fg }}>
              Shop owner, Pune
            </p>
            <p className="mt-1 text-[12px] leading-relaxed" style={{ color: tone.amber.fg, opacity: 0.85 }}>
              Budget about ₹2,000 a month. Compares every price with another app before deciding.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- 3. Scorecard ---------- */

type Ev = { plus: boolean; text: string; t: string };
const ev = (text: string, t: string): Ev => ({ plus: true, text, t });
const minus = (text: string, t: string): Ev => ({ plus: false, text, t });
export const skills: { name: string; v: number; wt: string; t: Tone; ev: Ev[] }[] = [
  { name: "Objection handling", v: 86, wt: "30%", t: "violet", ev: [ev("Asked what the customer was comparing with before offering any discount.", "04:12"), ev("Tied the price gap to a saving: one wrong order a month pays for it.", "04:40"), minus("Offered the first-month discount a little early in the second role-play.", "09:05")] },
  { name: "Clarity", v: 84, wt: "25%", t: "blue", ev: [ev("Explained the Pro plan in under a minute without jargon.", "02:31"), ev("Closed with a clear next step: a call on Friday at 11.", "05:58")] },
  { name: "Tone", v: 80, wt: "10%", t: "pink", ev: [ev('Stayed warm when the customer said "bahut mehnga hai".', "03:52")] },
  { name: "Product understanding", v: 79, wt: "20%", t: "amber", ev: [ev("Named GST invoices, stock tracking and payment reminders correctly.", "02:31"), minus("Did not mention the one-day setup until the customer asked.", "03:20")] },
  { name: "Listening", v: 72, wt: "15%", t: "green", ev: [minus("Missed the customer saying the budget was about ₹2,000 a month.", "01:48"), ev("Repeated the concern back before answering it.", "04:20")] },
];

export function SkillList({ sel, onSel }: { sel: number; onSel: (i: number) => void }) {
  return (
    <ul className="space-y-1">
      {skills.map((s, i) => (
        <li key={s.name}>
          <button
            type="button"
            onMouseEnter={() => onSel(i)}
            onFocus={() => onSel(i)}
            className={cn("w-full rounded-xl px-3 py-2 text-left transition-colors", sel === i ? "bg-surface" : "hover:bg-surface/60")}
          >
            <span className="flex items-center justify-between gap-3 text-[13px]">
              <span className="font-medium">{s.name}</span>
              <span className="flex items-center gap-2">
                <span className="text-[11px] text-muted">{s.wt}</span>
                <span className="num w-6 text-right font-mono font-medium">{s.v}</span>
              </span>
            </span>
            <span className="mt-1.5 block h-1 rounded-full bg-surface">
              <motion.span className="block h-full rounded-full" style={{ background: tone[s.t].c }} initial={{ width: 0 }} animate={{ width: `${s.v}%` }} transition={{ duration: 0.7, delay: i * 0.05 }} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Evidence({ i }: { i: number }) {
  const s = skills[i];
  return (
    <motion.div key={s.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
      <p className={kicker}>Evidence · {s.name}</p>
      {s.ev.map((e) => (
        <div key={e.t + e.text} className="flex items-start gap-2.5 rounded-xl border border-border bg-white p-2.5 text-[12.5px] leading-snug">
          <span className="grid size-5 shrink-0 place-items-center rounded-full font-semibold" style={{ background: e.plus ? tone.green.bg : tone.orange.bg, color: e.plus ? tone.green.fg : tone.orange.fg }}>
            {e.plus ? "+" : "–"}
          </span>
          <span className="flex-1">{e.text}</span>
          <span className="num inline-flex shrink-0 items-center gap-1 rounded-full bg-surface px-1.5 py-0.5 font-mono text-[10.5px] text-ink-soft">
            <Play className="size-2.5 fill-current" /> {e.t}
          </span>
        </div>
      ))}
    </motion.div>
  );
}

export function ScoreHeader() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="grid size-11 place-items-center rounded-full text-[14px] font-semibold" style={{ background: tone.blue.bg, color: tone.blue.fg }}>
        SI
      </span>
      <div className="min-w-[170px] flex-1">
        <p className="text-[15px] font-medium">Sneha Iyer</p>
        <p className="text-[12px] text-muted">Inside Sales Executive · Hinglish · 14 min · Pune</p>
      </div>
      <div className="sm:text-right">
        <p className="num font-mono text-[30px] leading-none font-medium tracking-tight">
          81<span className="text-[14px] text-muted">/100</span>
        </p>
        <Chip t="green" className="mt-1">
          Above pass mark of 65
        </Chip>
      </div>
    </div>
  );
}

export function ScorecardView() {
  const [sel, setSel] = useState(0);
  return (
    <div className="grid gap-3 lg:grid-cols-[1.05fr_0.95fr]">
      <div className={cn(card, "p-4")}>
        <ScoreHeader />
        <div className="mt-3 rounded-xl p-3" style={{ background: tone.violet.bg }}>
          <p className="flex items-center gap-1.5 text-[11.5px] font-medium" style={{ color: tone.violet.fg }}>
            <Sparkles className="size-3.5" /> Yari&apos;s summary
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed" style={{ color: tone.violet.fg }}>
            Stayed calm on the price objection and closed with a clear next step. Missed the customer&apos;s budget early on, so a short listening check
            in round 2 is worth it.
          </p>
        </div>
        <div className="mt-3">
          <SkillList sel={sel} onSel={setSel} />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl bg-surface p-4">
          <Evidence i={sel} />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[12px] text-white">Shortlist</span>
          <span className="rounded-full border border-border bg-white px-3.5 py-2 text-[12px]">Share link</span>
          <span className="rounded-full border border-border bg-white px-3.5 py-2 text-[12px] text-ink-soft">Reject</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 4. Applicants and shortlist ---------- */

const status = {
  "Needs review": "violet",
  Shortlisted: "green",
  "Below pass mark": "grey",
  Rejected: "red",
  "In progress": "amber",
} as const;
const av: Tone[] = ["blue", "green", "orange", "violet", "pink", "amber"];
export const applicants: { ini: string; name: string; lang: string; score: number; best: string; worst: string; when: string; st: keyof typeof status }[] = [
  { ini: "SI", name: "Sneha Iyer", lang: "Hinglish · Pune", score: 81, best: "Objection handling 86", worst: "Listening 72", when: "8 min ago", st: "Needs review" },
  { ini: "PN", name: "Priya Nair", lang: "English · Kochi", score: 79, best: "Clarity 88", worst: "Tone 70", when: "1 h ago", st: "Shortlisted" },
  { ini: "AM", name: "Arjun Mehta", lang: "English · Delhi", score: 77, best: "Product understanding 84", worst: "Listening 68", when: "2 h ago", st: "Needs review" },
  { ini: "KR", name: "Kavya Reddy", lang: "Hinglish · Hyderabad", score: 72, best: "Tone 80", worst: "Objection handling 61", when: "3 h ago", st: "Needs review" },
  { ini: "IS", name: "Imran Shaikh", lang: "Hindi · Mumbai", score: 68, best: "Listening 78", worst: "Clarity 58", when: "5 h ago", st: "Needs review" },
  { ini: "RV", name: "Rahul Verma", lang: "Hindi · Lucknow", score: 58, best: "Tone 70", worst: "Objection handling 41", when: "Yesterday", st: "Below pass mark" },
  { ini: "DK", name: "Divya Kapoor", lang: "English · Bengaluru", score: 0, best: "Started 6 min ago", worst: "3 of 5 parts done", when: "Now", st: "In progress" },
];
export const funnel: { label: string; n: number; t: Tone }[] = [
  { label: "Invited", n: 248, t: "blue" },
  { label: "Started", n: 131, t: "violet" },
  { label: "Completed", n: 100, t: "amber" },
  { label: "Above pass", n: 31, t: "green" },
  { label: "Shortlisted", n: 12, t: "pink" },
];

export function FunnelRow() {
  return (
    <div className="grid grid-cols-5 gap-1.5">
      {funnel.map((f) => (
        <div key={f.label} className="rounded-xl px-2.5 py-2" style={{ background: tone[f.t].bg, color: tone[f.t].fg }}>
          <p className="num font-mono text-[17px] leading-none font-medium">{f.n}</p>
          <p className="mt-1 truncate text-[10.5px] opacity-80">{f.label}</p>
        </div>
      ))}
    </div>
  );
}

export function ApplicantsView({ rows = applicants.length }: { rows?: number }) {
  return (
    <div className="space-y-3">
      <Head
        crumb="Roles / Inside Sales Executive"
        title="Applicants"
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[12px] font-medium text-white">
            Invite applicants
          </span>
        }
      />
      <FunnelRow />
      <div className={cn(card, "overflow-hidden")}>
        <div className="flex items-center justify-between border-b border-border px-4 py-2 text-[11px] text-muted">
          <span>Sorted by score · pass mark 65</span>
          <span className="hidden sm:inline">Strongest · weakest</span>
        </div>
        <ul>
          {applicants.slice(0, rows).map((r, i) => (
            <motion.li
              key={r.name}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-[1.5fr_1fr_auto] items-center gap-3 border-b border-border px-4 py-2 text-[12.5px] last:border-0 sm:grid-cols-[1.4fr_1fr_1.4fr_auto]"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full text-[10.5px] font-semibold" style={{ background: tone[av[i % av.length]].bg, color: tone[av[i % av.length]].fg }}>
                  {r.ini}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{r.name}</span>
                  <span className="block truncate text-[11px] text-muted">{r.lang}</span>
                </span>
              </span>
              <span className="flex items-center gap-2">
                <span className="num w-6 font-mono font-medium">{r.score || "–"}</span>
                <span className="h-1 flex-1 rounded-full bg-surface">
                  <span className="block h-full rounded-full" style={{ width: `${r.score}%`, background: r.score >= 65 ? tone.green.c : tone.grey.c }} />
                </span>
              </span>
              <span className="hidden min-w-0 truncate text-[11.5px] text-muted sm:block">
                <span className="text-green-ink">{r.best}</span> · <span style={{ color: tone.orange.fg }}>{r.worst}</span>
              </span>
              <Chip t={status[r.st]}>{r.st}</Chip>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Invites (used by How it works) ---------- */

export function InviteView() {
  return (
    <div className="space-y-3">
      <div className={cn(card, "p-4")}>
        <p className={kicker}>Invite applicants · Inside Sales Executive</p>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface p-1.5 pl-3">
          <span className="num flex-1 truncate font-mono text-[12px]">growthyari.com/i/brightpath-inside-sales</span>
          <span className="rounded-lg bg-ink px-3 py-1.5 text-[11.5px] text-white">Copy</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { i: MessageCircle, l: "WhatsApp", t: "green" as Tone },
            { i: Mail, l: "Email", t: "blue" as Tone },
            { i: Smartphone, l: "SMS", t: "violet" as Tone },
          ].map((x) => (
            <span key={x.l} className="flex items-center justify-center gap-1.5 rounded-xl py-2 text-[12px] font-medium" style={{ background: tone[x.t].bg, color: tone[x.t].fg }}>
              <x.i className="size-3.5" /> {x.l}
            </span>
          ))}
        </div>
      </div>
      <FunnelRow />
      <div className={cn(card, "p-4 text-[12.5px] leading-relaxed text-ink-soft")}>
        Applicants open the link on any phone or laptop and start when it suits them. No app, no scheduling, available all day.
      </div>
    </div>
  );
}
