"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, FileText, LayoutGrid, Search, Share2, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { SampleTag } from "@/components/ui/primitives";
import { CallPanel, ComparePanel, ScorecardPanel, SetupPanel } from "@/components/product/Panels";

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
                <p className="mt-0.5 text-[11px] text-ink/50">Hinglish · 5 skills</p>
                <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-ink/5">
                  <div className="h-full w-[62%] rounded-full bg-green" />
                </div>
                <p className="mt-1.5 font-mono text-[10px] text-ink/45">62 / 100 applicants assessed</p>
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
                    {tab === "setup" && <SetupPanel />}
                    {tab === "interview" && <CallPanel />}
                    {tab === "scorecard" && <ScorecardPanel />}
                    {tab === "shortlist" && <ComparePanel />}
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
