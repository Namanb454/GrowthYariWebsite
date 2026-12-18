"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, ClipboardCheck, Home, LayoutTemplate, Search, Sparkles, Star, Users, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { SampleTag } from "@/components/ui/primitives";
import { ApplicantsView, InterviewView, ScorecardView, SetupView, tone } from "@/components/product/Dashboard";

const tabs = [
  { id: "setup", label: "Set up role", t: tone.blue },
  { id: "interview", label: "Voice interview", t: tone.violet },
  { id: "scorecard", label: "Scorecard", t: tone.amber },
  { id: "shortlist", label: "Shortlist", t: tone.green },
] as const;
type TabId = (typeof tabs)[number]["id"];

const DURATION = 6000;

const navItems: { i: LucideIcon; l: string; n?: string; tab?: TabId }[] = [
  { i: Home, l: "Home" },
  { i: ClipboardCheck, l: "Review queue", n: "4", tab: "scorecard" },
  { i: LayoutTemplate, l: "Roles", tab: "setup" },
  { i: Users, l: "Applicants", n: "248", tab: "shortlist" },
  { i: Star, l: "Shortlist", n: "12" },
  { i: BarChart3, l: "Insights" },
];

/**
 * The hero's dashboard: the four steps of a hire, shown as the real recruiter screens.
 * Pointing at a step shows it; when nobody points, it moves on by itself.
 */
export function HeroProduct() {
  const [tab, setTab] = useState<TabId>("setup");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      const i = tabs.findIndex((x) => x.id === tab);
      setTab(tabs[(i + 1) % tabs.length]!.id);
    }, DURATION);
    return () => clearTimeout(t);
  }, [tab, paused]);

  const current = tabs.find((t) => t.id === tab)!;

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* the four steps: point at one to open it */}
      <div className="relative z-10 mx-auto -mb-px flex w-fit max-w-full justify-center">
        <div
          role="tablist"
          aria-label="Steps of a hire"
          className="flex gap-1 overflow-x-auto rounded-t-[20px] border border-b-0 border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-xl [scrollbar-width:none]"
        >
          {tabs.map((t, i) => {
            const on = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                onMouseEnter={() => setTab(t.id)}
                onFocus={() => setTab(t.id)}
                onClick={() => setTab(t.id)}
                className={cn("relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] whitespace-nowrap transition-colors", on ? "text-ink" : "text-white/70 hover:text-white")}
              >
                {on && <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-xl bg-white" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />}
                <span className="relative grid size-4 place-items-center rounded-full text-[9.5px] font-semibold" style={{ background: t.t.bg, color: t.t.fg }}>
                  {i + 1}
                </span>
                <span className="relative">{t.label}</span>
                {on && !paused && (
                  <motion.span
                    key={`bar-${t.id}`}
                    className="absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full"
                    style={{ background: t.t.c }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: DURATION / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* frame */}
      <div className="rounded-[26px] border border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-xl sm:p-2">
        <div className="overflow-hidden rounded-[20px] bg-white text-ink shadow-frame">
          <div className="flex min-h-[500px] sm:min-h-[560px]">
            {/* sidebar, as in the recruiter app */}
            <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-[#FBFBFC] p-4 md:flex">
              <div className="flex items-center gap-2 px-2">
                <span className="flex size-6 items-center justify-center rounded-md bg-ink">
                  <span className="h-2.5 w-[3px] rounded bg-green" />
                </span>
                <span className="text-sm font-semibold tracking-tight">GrowthYari</span>
              </div>
              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-border bg-white px-2.5 py-2">
                <span className="grid size-7 place-items-center rounded-lg text-[10.5px] font-semibold" style={{ background: tone.violet.bg, color: tone.violet.fg }}>
                  BF
                </span>
                <span className="min-w-0">
                  <span className="block text-[10.5px] text-muted">Workspace</span>
                  <span className="block truncate text-[12.5px] font-medium">Brightpath Finserv</span>
                </span>
              </div>
              <nav className="mt-4 space-y-0.5 text-[13px]">
                {navItems.map((x) => {
                  const on = x.tab === tab;
                  return (
                    <div
                      key={x.l}
                      className={cn("flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors", on ? "bg-white text-ink shadow-soft" : "text-ink/60")}
                    >
                      <x.i className="size-4" />
                      <span className="flex-1">{x.l}</span>
                      {x.n && <span className="font-mono text-[10px] text-ink/45">{x.n}</span>}
                    </div>
                  );
                })}
              </nav>
              <p className="label mt-5 px-2 text-[9.5px]! text-muted">Live roles</p>
              <ul className="mt-2 space-y-1.5 px-2 text-[12.5px] text-ink/70">
                {[
                  ["Inside Sales Executive", tone.violet.c],
                  ["Customer Support Agent", tone.blue.c],
                  ["Collections Agent", tone.amber.c],
                ].map(([r, c]) => (
                  <li key={r} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full" style={{ background: c }} />
                    <span className="truncate">{r}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto rounded-xl border border-border bg-white p-3">
                <p className="text-[12px] font-medium">December hiring goal</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">12 / 20 shortlisted</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface">
                  <div className="h-full w-[60%] rounded-full bg-green" />
                </div>
              </div>
            </aside>

            {/* main */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-3 border-b border-border px-4 py-3 sm:px-5">
                <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-[#FBFBFC] px-3 py-1.5 text-[12px] text-ink/40">
                  <Sparkles className="size-3.5" style={{ color: tone.violet.c }} />
                  <span className="truncate">Ask Yari anything…</span>
                  <Search className="ml-auto size-3.5" />
                  <span className="hidden rounded border border-border px-1 font-mono text-[10px] sm:inline">⌘K</span>
                </div>
                <SampleTag />
                <span className="hidden size-7 items-center justify-center rounded-full text-[11px] font-semibold sm:flex" style={{ background: tone.green.bg, color: tone.green.fg }}>
                  HR
                </span>
              </div>

              <div className="relative flex-1 p-4 sm:p-5" style={{ background: `linear-gradient(180deg, ${current.t.bg}66, #ffffff 40%)` }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {tab === "setup" && <SetupView />}
                    {tab === "interview" && <InterviewView />}
                    {tab === "scorecard" && <ScorecardView />}
                    {tab === "shortlist" && <ApplicantsView />}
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
