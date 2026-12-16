"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarDays, Check, ClipboardList, Columns3, FileText, Lock, Play, Quote, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { levelStyle, type Level } from "@/lib/session";
import { Art, useHasArt } from "@/components/ui/Art";
import { Title } from "@/components/ui/Title";
import { Container, Eyebrow, Reveal, ease } from "@/components/ui/primitives";

const points = [
  { title: "No single overall score", body: "Each skill you picked is marked strong, competent or emerging, so one number never hides a gap." },
  { title: "The proof is one click away", body: "Play the clip or read the quote behind any mark before you decide." },
  { title: "Ready for round two", body: "Shortlist an applicant or request an interview straight from the list." },
];

const tabs = [
  { id: "scorecard", label: "Scorecard", icon: ClipboardList, slot: "dashboard-scorecard.png" },
  { id: "compare", label: "Compare applicants", icon: Columns3, slot: "dashboard-compare.png" },
  { id: "report", label: "Candidate report", icon: FileText, slot: "dashboard-report.png" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Dashboard() {
  const [tab, setTab] = useState<TabId>("scorecard");
  const reduce = useReducedMotion();
  const current = tabs.find((t) => t.id === tab)!;
  const hasShot = useHasArt(current.slot);

  return (
    <section aria-labelledby="dash-title" className="pt-28 sm:pt-40">
      <Container>
        <div className="max-w-[860px]">
          <Reveal>
            <Eyebrow>What lands in your dashboard</Eyebrow>
          </Reveal>
          <div id="dash-title">
            <Title text="Compare applicants on what they did, *not how they interviewed.*" className="mt-4 text-[40px] sm:text-[58px]" />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="border-t border-dashed border-line pt-4">
                <p className="text-[15px] font-medium">{p.title}</p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-[22px] bg-white shadow-lift">
            <div role="tablist" aria-label="Dashboard views" className="flex gap-1 overflow-x-auto border-b border-border p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {tabs.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    type="button"
                    id={`tab-${t.id}`}
                    aria-selected={tab === t.id}
                    aria-controls={`panel-${t.id}`}
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2 rounded-[12px] px-3.5 py-2 text-[14px] transition-colors",
                      tab === t.id ? "bg-ink text-white" : "text-ink-2 hover:bg-surface hover:text-ink",
                    )}
                  >
                    <Icon className="size-4" aria-hidden /> {t.label}
                  </button>
                );
              })}
            </div>
            <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="bg-paper p-3 sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease }}
                >
                  {hasShot ? (
                    <Art slot={current.slot} ratio="16:10" alt={`GrowthYari dashboard: ${current.label}`} sizes="1100px" className="rounded-[14px] shadow-soft" />
                  ) : tab === "scorecard" ? (
                    <ScorecardPanel />
                  ) : tab === "compare" ? (
                    <ComparePanel />
                  ) : (
                    <ReportPanel />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Pill({ level }: { level: Level }) {
  return <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-[12px] font-medium whitespace-nowrap", levelStyle[level])}>{level}</span>;
}

function ScorecardPanel() {
  const skills: { skill: string; level: Level; clip?: string }[] = [
    { skill: "Discovery", level: "Strong", clip: "0:19" },
    { skill: "Objection handling", level: "Strong", clip: "0:18" },
    { skill: "Closing", level: "Competent", clip: "1:26" },
    { skill: "Listening", level: "Competent" },
  ];
  return (
    <div className="rounded-[16px] bg-white p-5 shadow-soft ring-1 ring-border sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-amber-soft text-[15px] font-medium text-amber-ink">P</span>
          <div>
            <p className="text-[16px] font-medium">Priya S.</p>
            <p className="text-[13px] text-muted">Inside Sales Executive · completed all 8 tasks</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[13px] text-white">
            <Star className="size-3.5" aria-hidden /> Shortlist
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] text-ink ring-1 ring-line">
            <CalendarDays className="size-3.5" aria-hidden /> Request interview
          </span>
        </div>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <ul className="divide-y divide-border rounded-[14px] ring-1 ring-border">
          {skills.map((s) => (
            <li key={s.skill} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="text-[14.5px]">{s.skill}</span>
              <span className="flex items-center gap-2">
                {s.clip && (
                  <span className="num inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[11.5px] text-ink-2">
                    <Play className="size-2.5 fill-current" aria-hidden /> {s.clip}
                  </span>
                )}
                <Pill level={s.level} />
              </span>
            </li>
          ))}
        </ul>
        <div className="rounded-[14px] bg-surface p-5">
          <Quote className="size-5 text-green" aria-hidden />
          <p className="title mt-2 text-[22px] leading-snug italic">&ldquo;Ek bottle do mahine chalti hai, matlab roz ka ₹6 se kam.&rdquo;</p>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-2">Turned the price into value per day before the customer asked.</p>
          <p className="num mt-3 text-[12px] text-muted">Objection handling · Task 4 · 0:18</p>
        </div>
      </div>
    </div>
  );
}

const rows: { name: string; marks: Level[]; status: "Shortlisted" | "New" }[] = [
  { name: "Priya S.", marks: ["Strong", "Strong", "Competent", "Strong", "Competent"], status: "Shortlisted" },
  { name: "Arjun M.", marks: ["Competent", "Strong", "Strong", "Competent", "Emerging"], status: "New" },
  { name: "Neha R.", marks: ["Strong", "Competent", "Competent", "Strong", "Strong"], status: "New" },
  { name: "Rohit K.", marks: ["Emerging", "Competent", "Emerging", "Competent", "Competent"], status: "New" },
];
const cols = ["Discovery", "Objection handling", "Closing", "Listening", "Written"];

function ComparePanel() {
  return (
    <div className="rounded-[16px] bg-white p-4 shadow-soft ring-1 ring-border sm:p-5">
      <p className="text-[15px] font-medium">
        Inside Sales Executive <span className="font-normal text-muted">· 4 of 4 applicants done</span>
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-[13.5px]">
          <thead>
            <tr className="text-[12px] text-muted">
              <th className="border-b border-border px-3 py-2 font-normal">Applicant</th>
              {cols.map((c) => (
                <th key={c} className="border-b border-border px-3 py-2 font-normal">
                  {c}
                </th>
              ))}
              <th className="border-b border-border px-3 py-2 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="border-b border-border px-3 py-3 font-medium">{r.name}</td>
                {r.marks.map((m, i) => (
                  <td key={cols[i]} className="border-b border-border px-3 py-3">
                    <Pill level={m} />
                  </td>
                ))}
                <td className="border-b border-border px-3 py-3">
                  {r.status === "Shortlisted" ? (
                    <span className="inline-flex items-center gap-1 text-[13px] text-green-ink">
                      <Check className="size-3.5" aria-hidden /> Shortlisted
                    </span>
                  ) : (
                    <span className="text-[13px] text-muted">New</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
          <Pill level="Strong" /> <Pill level="Competent" /> <Pill level="Emerging" /> · Sample applicants
        </span>
        <p className="text-[13px] font-medium">No overall score. Compare on the evidence.</p>
      </div>
    </div>
  );
}

function ReportPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="rounded-[16px] bg-white p-5 shadow-soft ring-1 ring-border sm:p-6">
        <p className="text-[12px] text-muted">What the applicant sees</p>
        <p className="title mt-1 text-[28px]">
          Your report, <span className="italic">Priya</span>
        </p>
        <ul className="mt-4 space-y-2.5">
          {[
            ["Discovery", "Strong"],
            ["Listening", "Strong"],
            ["Closing", "Competent"],
          ].map(([s, l]) => (
            <li key={s} className="flex items-center justify-between rounded-[12px] bg-surface px-3.5 py-2.5 text-[14px]">
              {s} <Pill level={l as Level} />
            </li>
          ))}
        </ul>
        <p className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-muted">
          <Lock className="size-3.5" aria-hidden /> This private report is never shown to the employer.
        </p>
      </div>
      <div className="rounded-[16px] bg-ink p-5 text-white sm:p-6">
        <p className="text-[12px] text-white/60">7-day plan</p>
        <p className="num mt-3 text-[13px] text-mint">Day 1 of 7 · 15 min</p>
        <p className="title mt-2 text-[26px] leading-tight">
          Tip: Ask two questions <span className="italic">before you suggest.</span>
        </p>
        <div className="mt-6 flex gap-1.5" aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className={cn("h-1.5 flex-1 rounded-full", i === 0 ? "bg-mint" : "bg-white/15")} />
          ))}
        </div>
      </div>
    </div>
  );
}
