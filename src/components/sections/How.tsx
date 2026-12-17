"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Building2, Sparkles, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { CallPanel, ChecksPanel, LinkPanel, ScorecardPanel, SetupPanel } from "@/components/product/Panels";
import { Container, SectionHead } from "@/components/ui/primitives";

const ease = [0.16, 1, 0.3, 1] as const;

type Who = "you" | "applicants" | "us";

const steps: { title: string; body: React.ReactNode; tag: string; who: Who; panel: React.ReactNode }[] = [
  {
    title: "Tell us who you're hiring.",
    body: "Share your job description and sales script, and pick up to five skills that matter most. GrowthYari drafts the Hiring Thesis from it, and a bias check flags any line that judges background instead of skill. Nothing goes live until you approve it.",
    tag: "You, once per role",
    who: "you",
    panel: <SetupPanel compact />,
  },
  {
    title: "Share one link.",
    body: "Send the link on WhatsApp or email, or upload a list. Applicants take the assessment on their phone or laptop, whenever it suits them. No app to install and no calls to schedule.",
    tag: "Applicants, on their own time",
    who: "applicants",
    panel: <LinkPanel />,
  },
  {
    title: "Our voice AI runs the sales day.",
    body: "Each applicant works through eight tasks in one realistic sales case. On the live calls, our voice AI plays the customer: it asks, pushes back, and says the price is too high. Applicants choose English, Hindi or Hinglish.",
    tag: "GrowthYari, not your team",
    who: "us",
    panel: <CallPanel compact />,
  },
  {
    title: "Every answer is scored and checked twice.",
    body: "Each answer is scored against a fixed rubric for the skills you picked. Two checks run on every score. When they disagree, a person on our team reviews it before you see it.",
    tag: "GrowthYari, not your team",
    who: "us",
    panel: <ChecksPanel />,
  },
  {
    title: "You read the scorecard.",
    body: "Each applicant arrives with every skill you asked for, marked strong, competent or emerging, with the quote and the clip behind it. Shortlist, request an interview, or pass.",
    tag: "You, a few minutes per applicant",
    who: "you",
    panel: <ScorecardPanel compact />,
  },
];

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
    <section id="how" aria-labelledby="how-title" className="relative scroll-mt-20 py-28 sm:py-36">
      <Container>
        <div id="how-title">
          <SectionHead
            label="How it works"
            index="02"
            title={
              <>
                Five steps. Only the first and the last <span className="serif">need you.</span>
              </>
            }
            lead="You set up the role and read the results. Everything in between, from calling every applicant to scoring every answer, is done by GrowthYari."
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
                  <div className="mb-5 rounded-[18px] bg-surface p-3 lg:hidden">{s.panel}</div>
                  <div className="flex items-center gap-3">
                    <span className={cn("num grid size-9 place-items-center rounded-full text-[13px] transition-colors duration-500", active === i ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-line")}>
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
                    <div className="min-h-[400px] rounded-[14px] bg-surface p-4">{steps[active].panel}</div>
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
