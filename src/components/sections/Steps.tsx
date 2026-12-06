"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FileUp, Link2, ListChecks } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { Button, Container, Reveal, SectionHead } from "@/components/ui/primitives";

const steps = [
  {
    n: "01",
    icon: FileUp,
    title: "Set up your role",
    body: "Upload your job description, sales scripts and common customer objections. We turn them into interview questions, role-plays and a scoring rubric. You approve the rubric before anything goes live.",
    chip: "JD · scripts · objections → rubric",
    hue: 160,
  },
  {
    n: "02",
    icon: Link2,
    title: "Send one link",
    body: `Applicants open it on their phone or laptop and talk to our voice AI agent for about ${site.interviewMinutes} minutes. No app to install, no scheduling.`,
    chip: "WhatsApp · email · SMS · job post",
    hue: 210,
  },
  {
    n: "03",
    icon: ListChecks,
    title: "Read the scorecards",
    body: "Each candidate gets a score for every skill you care about, with the exact lines from the conversation behind it. Shortlist, reject or share with your hiring manager from one dashboard.",
    chip: "Shortlist · reject · share",
    hue: 140,
  },
];

/** Flowing ribbon of thin lines, drawn in code. */
function Ribbon({ hue, seed }: { hue: number; seed: number }) {
  const paths = Array.from({ length: 34 }, (_, i) => {
    const amp = 26 + i * 1.6;
    const off = i * 5.2 + seed * 20;
    const y0 = 40 + i * 3.2;
    let d = `M -20 ${y0}`;
    for (let x = 0; x <= 440; x += 20) {
      const y = y0 + Math.sin((x + off) / 62) * amp * 0.5 + Math.cos((x - off) / 41) * 8;
      d += ` L ${x} ${Math.round(y * 10) / 10}`;
    }
    return d;
  });
  return (
    <svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`rb-${seed}`} x1="0" x2="1">
          <stop offset="0" stopColor={`hsl(${hue} 70% 45%)`} stopOpacity="0.1" />
          <stop offset="0.5" stopColor={`hsl(${hue} 75% 42%)`} stopOpacity="0.9" />
          <stop offset="1" stopColor={`hsl(${hue + 30} 60% 60%)`} stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke={`url(#rb-${seed})`}
          strokeWidth="0.8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, delay: i * 0.015, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </svg>
  );
}

export function Steps() {
  const [active, setActive] = useState(0);

  return (
    <section id="how" className="relative scroll-mt-24 pb-28 sm:pb-36">
      <Container>
        <SectionHead
          label="How it works"
          index="02"
          title={
            <>
              From job description to shortlist <span className="serif text-green">in three steps.</span>
            </>
          }
          action={
            <Button href="/how-it-works" variant="outline" arrow>
              See how it works
            </Button>
          }
        />

        <Reveal delay={0.1} className="mt-14 flex flex-col gap-3 lg:h-[480px] lg:flex-row">
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <motion.button
                key={s.n}
                type="button"
                layout
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                transition={{ layout: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-[24px] border border-line bg-white p-6 text-left sm:p-7",
                  on ? "shadow-frame lg:flex-[2.3]" : "lg:flex-1 hover:border-line-strong",
                )}
                aria-expanded={on}
              >
                <motion.span layout="position" className="font-mono text-5xl tracking-tighter text-ink/12 sm:text-6xl">
                  {s.n}.
                </motion.span>

                {on && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="relative mt-4 h-36 overflow-hidden rounded-2xl bg-paper lg:h-auto lg:flex-1"
                  >
                    <Ribbon hue={s.hue} seed={i} />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] text-ink/70 backdrop-blur">
                      {s.chip}
                    </span>
                  </motion.div>
                )}

                <motion.div layout="position" className={cn("mt-auto pt-6", !on && "lg:pt-0")}>
                  <span className="flex size-9 items-center justify-center rounded-full border border-line">
                    <s.icon className="size-4" />
                  </span>
                  <h3 className={cn("mt-4 tracking-tight", on ? "text-2xl sm:text-3xl" : "text-xl")}>{s.title}</h3>
                  {on && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted"
                    >
                      {s.body}
                    </motion.p>
                  )}
                </motion.div>
              </motion.button>
            );
          })}
        </Reveal>

        <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-dashed border-line-strong px-6 py-4">
          <span className="label text-muted">What you need to start</span>
          {["One job description", "Your sales or support script, if you have one", "30 minutes for a setup call"].map((x) => (
            <span key={x} className="flex items-center gap-2 text-[14px] text-ink/75">
              <span className="size-1.5 rounded-full bg-green" /> {x}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
