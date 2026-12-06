"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BarChart3,
  Check,
  CircleDot,
  FileText,
  Filter,
  LayoutGrid,
  Mic,
  Search,

  Share2,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { SampleTag, Waveform } from "@/components/ui/primitives";

const tabs = [
  { id: "setup", label: "Set up role", dot: "bg-indigo" },
  { id: "interview", label: "Voice interview", dot: "bg-coral" },
  { id: "scorecard", label: "Scorecard", dot: "bg-mustard" },
  { id: "shortlist", label: "Shortlist", dot: "bg-green" },
] as const;
type TabId = (typeof tabs)[number]["id"];

const DURATION = 5200;

export function HeroProduct() {
  const [tab, setTab] = useState<TabId>("interview");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      const i = tabs.findIndex((x) => x.id === tab);
      setTab(tabs[(i + 1) % tabs.length]!.id);
    }, DURATION);
    return () => clearTimeout(t);
  }, [tab, paused]);

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* notch with step chips */}
      <div className="relative z-10 mx-auto -mb-px flex w-fit max-w-full justify-center">
        <div className="flex gap-1 overflow-x-auto rounded-t-[20px] border border-b-0 border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-xl [scrollbar-width:none]">
          {tabs.map((t) => {
            const on = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] whitespace-nowrap transition-colors",
                  on ? "text-ink" : "text-white/70 hover:text-white",
                )}
              >
                {on && <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-xl bg-white" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
                <span className={cn("relative size-1.5 rounded-full", t.dot)} />
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* frame */}
      <div className="rounded-[26px] border border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-xl sm:p-2">
        <div className="overflow-hidden rounded-[20px] bg-white text-ink shadow-frame">
          <div className="flex min-h-[460px] sm:min-h-[500px]">
            {/* sidebar */}
            <aside className="hidden w-52 shrink-0 flex-col border-r border-line bg-paper/60 p-4 md:flex">
              <div className="flex items-center gap-2 px-2">
                <span className="flex size-6 items-center justify-center rounded-md bg-ink">
                  <span className="h-2.5 w-[3px] rounded bg-green" />
                </span>
                <span className="text-sm font-semibold tracking-tight">GrowthYari</span>
              </div>
              <p className="label mt-7 px-2 text-[10px]! text-ink/40">Hiring</p>
              <nav className="mt-2 space-y-0.5 text-[13px]">
                {[
                  { i: LayoutGrid, l: "Overview" },
                  { i: FileText, l: "Roles", n: 3 },
                  { i: Users, l: "Applicants", n: 248, on: true },
                  { i: BarChart3, l: "Scorecards" },
                  { i: Share2, l: "Shared" },
                ].map((x) => (
                  <div
                    key={x.l}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2 py-1.5",
                      x.on ? "bg-white text-ink shadow-soft" : "text-ink/60",
                    )}
                  >
                    <x.i className="size-4" />
                    <span className="flex-1">{x.l}</span>
                    {x.n && <span className="font-mono text-[10px] text-ink/40">{x.n}</span>}
                  </div>
                ))}
              </nav>
              <div className="mt-auto rounded-xl border border-line bg-white p-3">
                <p className="text-[12px] font-medium">Inside Sales Executive</p>
                <p className="mt-0.5 text-[11px] text-ink/50">Hinglish · pass mark 65</p>
                <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-ink/5">
                  <div className="h-full w-[62%] rounded-full bg-green" />
                </div>
                <p className="mt-1.5 font-mono text-[10px] text-ink/45">62 / 100 interviews done</p>
              </div>
            </aside>

            {/* main */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
                <div className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-paper/60 px-3 py-1.5 text-[12px] text-ink/40">
                  <Search className="size-3.5" />
                  <span className="truncate">Search applicants, roles…</span>
                  <span className="ml-auto hidden rounded border border-line px-1 font-mono text-[10px] sm:inline">⌘K</span>
                </div>
                <SampleTag />
                <span className="hidden size-7 items-center justify-center rounded-full bg-lavender text-[11px] font-semibold text-indigo sm:flex">HR</span>
              </div>

              <div className="relative flex-1 p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    {tab === "setup" && <SetupView />}
                    {tab === "interview" && <InterviewView />}
                    {tab === "scorecard" && <ScorecardView />}
                    {tab === "shortlist" && <ShortlistView />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ViewHead({ title, sub, right }: { title: string; sub: string; right?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{title}</h3>
        <p className="mt-1 text-[13px] text-ink/50">{sub}</p>
      </div>
      {right}
    </div>
  );
}

function SetupView() {
  const rubric = [
    ["Objection handling", 30],
    ["Clarity", 25],
    ["Product understanding", 20],
    ["Listening", 15],
    ["Tone", 10],
  ] as const;
  return (
    <div>
      <ViewHead
        title="Hiring profile"
        sub="Built from your material. Nothing goes live until you approve."
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[12px] font-medium text-white">
            <Check className="size-3.5" /> Approve rubric
          </span>
        }
      />
      <div className="mt-6 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-2">
          <p className="label text-[10px]! text-ink/45">Your material</p>
          {["Inside_Sales_JD.pdf", "Sales_script_v3.docx", "Top_objections.xlsx", "Best_calls (4 recordings)"].map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="flex items-center gap-2.5 rounded-xl border border-line px-3 py-2.5 text-[13px]"
            >
              <FileText className="size-4 text-ink/40" />
              <span className="flex-1 truncate">{f}</span>
              <Check className="size-3.5 text-green" />
            </motion.div>
          ))}
        </div>
        <div className="rounded-2xl border border-line p-4">
          <div className="flex items-center justify-between">
            <p className="label text-[10px]! text-ink/45">Scoring rubric</p>
            <p className="font-mono text-[11px] text-ink/50">Pass mark 65</p>
          </div>
          <div className="mt-4 space-y-3.5">
            {rubric.map(([s, w], i) => (
              <div key={s} className="flex items-center gap-3 text-[13px]">
                <span className="w-36 shrink-0 truncate text-ink/70">{s}</span>
                <div className="relative h-1.5 flex-1 rounded-full bg-ink/[0.06]">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-ink"
                    initial={{ width: 0 }}
                    animate={{ width: `${w * 3}%` }}
                    transition={{ delay: 0.2 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span className="w-9 text-right font-mono text-[12px]">{w}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InterviewView() {
  const lines = [
    { a: true, t: "Dekhiye, mujhe insurance ki zarurat nahi hai. I'm 35 and perfectly healthy." },
    { a: false, t: "Bilkul samajh sakti hoon. Can I ask — agar kal kuch ho jaye, who depends on your income today?" },
    { a: true, t: "My wife and daughter. But premiums are too expensive." },
    { a: false, t: "That's why term makes sense at 35. Aapki age pe premium sabse kam hota hai, and it stays fixed." },
  ];
  const [n, setN] = useState(1);
  useEffect(() => {
    if (n >= lines.length) return;
    const t = setTimeout(() => setN((v) => v + 1), 1100);
    return () => clearTimeout(t);
  }, [n, lines.length]);

  return (
    <div className="grid h-full gap-4 lg:grid-cols-[1.35fr_0.65fr]">
      <div className="flex flex-col rounded-2xl border border-line">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="relative flex size-8 items-center justify-center rounded-full bg-ink text-white">
            <Mic className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium">Role-play · Term insurance</p>
            <p className="text-[11px] text-ink/50">Hinglish · AI plays the customer</p>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-coral">
            <span className="size-1.5 animate-pulse rounded-full bg-coral" /> REC 06:42
          </span>
        </div>
        <div className="px-4 pt-3">
          <Waveform bars={64} color="bg-ink" className="h-9 w-full justify-between" />
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2 p-4">
          {lines.slice(0, n).map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug",
                l.a ? "self-start rounded-bl-md bg-paper text-ink" : "self-end rounded-br-md bg-ink text-white",
              )}
            >
              <span className={cn("label mb-0.5 block text-[9px]!", l.a ? "text-ink/40" : "text-white/45")}>
                {l.a ? "AI customer" : "Candidate"}
              </span>
              {l.t}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="hidden flex-col gap-3 lg:flex">
        <div className="rounded-2xl border border-line p-4">
          <p className="label text-[10px]! text-ink/45">Interview plan</p>
          <ul className="mt-3 space-y-2.5 text-[13px]">
            {[
              ["Introduction", "done"],
              ["Experience questions", "done"],
              ["Role-play: price objection", "live"],
              ["Wrap-up", "next"],
            ].map(([s, st]) => (
              <li key={s} className="flex items-center gap-2.5">
                {st === "done" ? (
                  <Check className="size-3.5 text-green" />
                ) : st === "live" ? (
                  <CircleDot className="size-3.5 text-coral" />
                ) : (
                  <span className="size-3.5 rounded-full border border-ink/20" />
                )}
                <span className={st === "next" ? "text-ink/40" : ""}>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1 rounded-2xl bg-paper p-4">
          <p className="label text-[10px]! text-ink/45">Customer persona</p>
          <p className="mt-2 text-[15px] font-medium">Rahul, 35</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink/60">
            Healthy, sceptical, thinks insurance is a waste of money. Raises price after the first answer.
          </p>
        </div>
      </div>
    </div>
  );
}

function ScorecardView() {
  const s = [
    { k: "Objection handling", v: 7, q: "Asked what they were comparing it with before offering a discount." },
    { k: "Clarity", v: 8, q: "Explained the plan in under a minute without jargon." },
    { k: "Listening", v: 6, q: "Missed the customer's mention of a budget limit." },
  ];
  return (
    <div>
      <ViewHead
        title="Sample candidate"
        sub="Inside Sales Executive · Hinglish · 14 min"
        right={<span className="rounded-full bg-green-50 px-3 py-1.5 text-[12px] font-medium text-green-700">Above pass mark · 72</span>}
      />
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {s.map((x, i) => (
          <motion.div
            key={x.k}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i }}
            className="rounded-2xl border border-line p-4"
          >
            <div className="flex items-baseline justify-between">
              <p className="text-[13px] text-ink/60">{x.k}</p>
              <p className="font-mono text-2xl tracking-tight">
                {x.v}
                <span className="text-sm text-ink/30">/10</span>
              </p>
            </div>
            <div className="mt-3 flex gap-1">
              {Array.from({ length: 10 }).map((_, k) => (
                <motion.span
                  key={k}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.08 + k * 0.03 }}
                  className={cn("h-5 flex-1 rounded-[3px]", k < x.v ? "bg-ink" : "bg-ink/[0.06]")}
                />
              ))}
            </div>
            <p className="mt-4 border-l-2 border-green pl-3 text-[12.5px] leading-relaxed text-ink/65">“{x.q}”</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-white">
        <p className="text-[13px]">
          <span className="text-white/50">Result ·</span> Recommended for round 2
        </p>
        <div className="flex items-center gap-3 text-[12px] text-white/70">
          <span>▶ Recording</span>
          <span>Transcript</span>
        </div>
      </div>
    </div>
  );
}

function ShortlistView() {
  const rows = [
    ["Candidate A", "Hinglish", 84, "Shortlisted"],
    ["Candidate B", "English", 78, "Shortlisted"],
    ["Candidate C", "Hindi", 71, "Shared"],
    ["Candidate D", "Hinglish", 66, "Review"],
    ["Candidate E", "English", 58, "Below pass"],
    ["Candidate F", "Hinglish", 49, "Below pass"],
  ] as const;
  return (
    <div>
      <ViewHead
        title="Applicants"
        sub="Inside Sales Executive · sorted by score"
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12px] text-ink/70">
            <Filter className="size-3.5" /> Above pass mark
          </span>
        }
      />
      <div className="mt-5 overflow-hidden rounded-2xl border border-line">
        <div className="label grid grid-cols-[1.4fr_1fr_0.7fr_1fr] gap-2 border-b border-line bg-paper/60 px-4 py-2.5 text-[10px]! text-ink/45">
          <span>Applicant</span>
          <span>Language</span>
          <span>Score</span>
          <span className="text-right">Status</span>
        </div>
        {rows.map(([n, l, s, st], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className={cn(
              "grid grid-cols-[1.4fr_1fr_0.7fr_1fr] items-center gap-2 border-b border-line px-4 py-2.5 text-[13px] last:border-b-0",
              s < 65 && "text-ink/40",
            )}
          >
            <span className="flex items-center gap-2.5">
              <span className="flex size-6 items-center justify-center rounded-full bg-paper-2 text-[10px] font-semibold">{n.at(-1)}</span>
              {n}
            </span>
            <span>{l}</span>
            <span className="font-mono">{s}</span>
            <span className="text-right">
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px]",
                  st === "Shortlisted" && "bg-green-50 text-green-700",
                  st === "Shared" && "bg-lavender text-indigo",
                  st === "Review" && "bg-mustard/25 text-[#8a6100]",
                  st === "Below pass" && "bg-ink/5",
                )}
              >
                {st}
              </span>
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

