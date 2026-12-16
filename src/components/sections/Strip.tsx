"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
import { Art } from "@/components/ui/Art";
import { CountUp } from "@/components/ui/CountUp";
import { Container, Reveal } from "@/components/ui/primitives";

const steps = [
  { label: "Role set up", slot: "strip-1-role.png", alt: "A job description document" },
  { label: "Applicants invited", slot: "strip-2-invite.png", alt: "One shared link going to phones" },
  { label: "Voice AI calls", slot: "strip-3-call.png", alt: "A phone on a live voice call" },
  { label: "Answers checked twice", slot: "strip-4-checks.png", alt: "Two check marks on a rubric sheet" },
  { label: "Scorecard ready", slot: "strip-5-scorecard.png", alt: "A scorecard with a play button" },
];

/** Replay-style process strip: five steps, and a thin line that fills left to right as it scrolls in. */
export function Strip() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 45%"] });
  const fill = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section aria-label="The process" className="pt-20 sm:pt-28">
      <Container>
        <div ref={ref} className="relative rounded-[20px] border border-border bg-white/70 px-4 py-6 sm:px-8 sm:py-8">
          <div className="absolute inset-x-8 top-[52px] hidden h-px bg-line lg:block" aria-hidden>
            <motion.div style={{ scaleX: fill }} className="h-full origin-left bg-green" />
          </div>
          <ol className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.label} className="flex flex-col items-center text-center lg:relative">
                <div className="relative z-10 size-14 overflow-hidden rounded-[14px] bg-white shadow-soft ring-1 ring-border">
                  <Art slot={s.slot} ratio="1:1" alt={s.alt} sizes="56px" compact />
                </div>
                <p className="num mt-3 text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-0.5 text-[14px] font-medium tracking-[-0.01em]">{s.label}</p>
                {i < steps.length - 1 && <ChevronRight className="absolute top-[20px] -right-3 hidden size-4 text-muted lg:block" aria-hidden />}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

const stats: { value: number; unit: string; label: string; pre?: string }[] = [
  { value: 8, unit: "", label: "tasks in one sales case" },
  { value: 3, unit: "", label: "languages: English, Hindi, Hinglish" },
  { value: 2, unit: "", label: "checks on every score" },
  { value: 0, unit: "", label: "calls for your team to make" },
  { value: site.assessmentMinutes, unit: "min", label: "per applicant", pre: "About" },
];

/** Stats row with count-up numbers. Only true facts about the product. */
export function Stats() {
  return (
    <section aria-label="GrowthYari in numbers" className="pt-16 sm:pt-20">
      <Container>
        <dl className="grid grid-cols-2 border-y border-dashed border-line sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="border-dashed border-line px-3 py-7 sm:px-5 [&:not(:last-child)]:lg:border-r">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <p className="title text-[56px] leading-none sm:text-[64px]">
                  {s.pre && <span className="mr-1.5 font-sans text-[15px] text-muted">{s.pre}</span>}
                  <CountUp value={s.value} />
                  {s.unit && <span className="ml-1 font-sans text-[18px] text-muted">{s.unit}</span>}
                </p>
                <p className="mt-2 text-[14px] leading-snug text-ink-2">{s.label}</p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
