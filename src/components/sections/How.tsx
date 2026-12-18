"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Building2, Sparkles, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { tone, ApplicantsView, Evidence, FilesCard, InviteView, PlanCard, RubricCard, ScoreHeader, SkillList } from "@/components/product/Dashboard";
import { Container, SectionHead } from "@/components/ui/primitives";

const ease = [0.16, 1, 0.3, 1] as const;

type Who = "you" | "applicants" | "us";

const steps: { title: string; body: string; tag: string; who: Who; panel: React.ReactNode }[] = [
  {
    title: "Define your hiring requirements.",
    body: "Create your Hiring Thesis and identify the competencies that matter most to your business. Yari helps you draft them from your job description and scripts, and you stay in control.",
    tag: "You, once per role",
    who: "you",
    panel: (
      <div className="space-y-3">
        <FilesCard />
        <RubricCard />
      </div>
    ),
  },
  {
    title: "Create your assessment.",
    body: "Generate an assessment with AI assistance or customise it yourself. Every activity is aligned with your role requirements, and nothing goes live until you approve it.",
    tag: "You approve, Yari builds",
    who: "us",
    panel: <PlanCard />,
  },
  {
    title: "Invite your applicants.",
    body: "Share one invitation on WhatsApp, email or SMS. Applicants demonstrate their abilities on any phone or laptop, in English, Hindi or Hinglish, whenever it suits them.",
    tag: "Applicants, on their own time",
    who: "applicants",
    panel: <InviteView />,
  },
  {
    title: "Review the evidence.",
    body: "Explore competency evaluations, applicant responses, recordings, transcripts and supporting quotes in one place. Each skill links to the moment behind it.",
    tag: "GrowthYari, not your team",
    who: "us",
    panel: <ScorePanel />,
  },
  {
    title: "Shortlist with confidence.",
    body: "Compare demonstrated abilities against your hiring requirements and decide who moves forward. Shortlist, reject or share a scorecard from one list.",
    tag: "You decide",
    who: "you",
    panel: <ApplicantsView rows={5} />,
  },
];

function ScorePanel() {
  const [sel, setSel] = useState(0);
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-border bg-white p-4">
        <ScoreHeader />
        <div className="mt-3">
          <SkillList sel={sel} onSel={setSel} />
        </div>
      </div>
      <div className="rounded-2xl bg-white/70 p-3">
        <Evidence i={sel} />
      </div>
    </div>
  );
}

/** Each step takes one of the dashboard accents: its picture sits on that tint. */
const tints = [tone.blue, tone.violet, tone.blue, tone.amber, tone.green];

const tagStyle: Record<Who, { cls: string; icon: typeof UserRound }> = {
  you: { cls: "bg-ink text-white", icon: Building2 },
  applicants: { cls: "bg-blue-soft text-blue-ink", icon: UserRound },
  us: { cls: "bg-green-soft text-green-ink", icon: Sparkles },
};

export function How() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    refs.current.forEach((n) => n && io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" aria-labelledby="how-title" className="relative scroll-mt-20 pt-8 pb-16 sm:pt-12 sm:pb-24">
      <Container>
        <div id="how-title">
          <SectionHead
            label="How it works"
            index="02"
            title={
              <>
                A smarter hiring process, <span className="serif">from start to finish.</span>
              </>
            }
            lead="One structured process, from defining talent to discovering it. You set the standard and make the decision. GrowthYari does the rest."
          />
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <ol className="space-y-12 lg:space-y-0">
            {steps.map((s, i) => {
              const tag = tagStyle[s.who];
              const Icon = tag.icon;
              return (
                <li
                  key={s.title}
                  ref={(n) => void (refs.current[i] = n)}
                  data-step={i}
                  className={cn(
                    "transition-opacity duration-500 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center",
                    active === i ? "lg:opacity-100" : "lg:opacity-35",
                  )}
                >
                  <div className="mb-5 rounded-[18px] p-3 lg:hidden" style={{ background: tints[i].bg }}>{s.panel}</div>
                  <div className="flex items-center gap-3">
                    <span
                      className="num grid size-9 place-items-center rounded-full text-[13px] font-medium ring-1 ring-black/5 transition-colors duration-500"
                      style={{ background: tints[i].bg, color: tints[i].fg }}
                    >
                      {i + 1}
                    </span>
                    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium", tag.cls)}>
                      <Icon className="size-3.5" aria-hidden /> {s.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[28px] leading-tight sm:text-[34px]">{s.title}</h3>
                  <div className="mt-3 max-w-[480px] text-[16px] leading-relaxed text-ink-soft">{s.body}</div>
                </li>
              );
            })}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-210px)]">
              <div className="relative overflow-hidden rounded-[20px] bg-white p-3 shadow-lift">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={active}
                    initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduce ? undefined : { opacity: 0, y: -16, filter: "blur(6px)" }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <div className="min-h-[440px] rounded-[14px] p-4 transition-colors duration-500" style={{ background: tints[active].bg }}>{steps[active].panel}</div>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="num text-[12px] text-muted">Step {active + 1} of 5</span>
                  <span className="flex gap-1" aria-hidden>
                    {steps.map((s, i) => (
                      <span key={s.title} className={cn("h-1 rounded-full transition-all duration-500", i === active ? "w-6 bg-ink" : "w-2 bg-line")} />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
