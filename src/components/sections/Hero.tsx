"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Play } from "lucide-react";
import { bookHref } from "@/lib/site";
import { HiringBench } from "@/components/figures/bench/figure";
import { PINS } from "@/components/figures/bench/geometry";
import { Title } from "@/components/ui/Title";
import { Button, Container, Eyebrow, ease } from "@/components/ui/primitives";

const chips = [
  "No phone screens to schedule",
  "Same case for every applicant",
  "Accent is never scored",
];

const labels = [
  "You set up the role",
  "Our voice AI calls",
  "You read the evidence",
];

export function Hero() {
  const reduce = useReducedMotion();
  const [step, setStep] = React.useState(0);
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="relative pt-32 sm:pt-40">
      <Container className="text-center">
        <motion.div {...fade(0)}>
          <Eyebrow className="rounded-full bg-white px-3 py-1.5 shadow-[0_0_0_1px_var(--border)]">
            Voice AI hiring assessments for sales roles
          </Eyebrow>
        </motion.div>

        <Title
          as="h1"
          onLoad
          delay={0.1}
          text="You hire the salesperson. Our voice AI runs the *assessment.*"
          className="mx-auto mt-6 max-w-[980px] text-[46px] sm:text-[72px] lg:text-[88px]"
        />

        <motion.p
          {...fade(0.55)}
          className="mx-auto mt-7 max-w-[640px] text-[17px] leading-relaxed text-ink-2 sm:text-[18px]"
        >
          GrowthYari puts every applicant through a real sales day, with live
          customer calls in English, Hindi or Hinglish. Nobody from your team
          takes the assessment or sits in on it. You get a scorecard with the
          quote and the clip behind every skill.
        </motion.p>

        <motion.div
          {...fade(0.7)}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button href={bookHref} size="lg" arrow>
            Book a demo
          </Button>
          <Button href="/#try" size="lg" variant="light">
            <Play className="size-4 fill-current" aria-hidden /> Hear a sample
            session
          </Button>
        </motion.div>

        <motion.ul
          {...fade(0.85)}
          className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13.5px] text-ink-2"
        >
          {chips.map((c) => (
            <li key={c} className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-green" aria-hidden /> {c}
            </li>
          ))}
        </motion.ul>
      </Container>

      <Container className="mt-14 sm:mt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease }}
          className="relative overflow-hidden rounded-[20px] bg-white p-2 shadow-lift sm:p-3"
        >
          <div className="relative rounded-[14px] bg-[radial-gradient(120%_90%_at_50%_30%,#ffffff_0%,#f6f6f4_100%)] px-1 py-4 sm:px-6 sm:py-8">
            <div className="relative">
              <HiringBench onStep={setStep} />
              {labels.map((text, i) => (
                <motion.span
                  key={text}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1 + i * 0.15, ease }}
                  style={{
                    left: `${PINS[i][0] * 100}%`,
                    top: `${PINS[i][1] * 100}%`,
                  }}
                  className={`pointer-events-none absolute hidden -translate-x-1/2 -translate-y-full items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap shadow-soft transition-colors duration-500 sm:inline-flex ${
                    step === i ? "bg-ink text-white" : "bg-white/95 text-ink"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${step === i ? "bg-mint" : "bg-line"}`}
                    aria-hidden
                  />
                  {i + 1} · {text}
                </motion.span>
              ))}
            </div>
          </div>
          <ol className="grid grid-cols-3 gap-1.5 p-1.5 pt-2 sm:hidden">
            {labels.map((text, i) => (
              <li
                key={text}
                className={`rounded-[10px] px-2 py-2 text-center text-[11.5px] leading-tight font-medium transition-colors duration-500 ${step === i ? "bg-ink text-white" : "bg-surface text-ink-2"}`}
              >
                {i + 1} · {text}
              </li>
            ))}
          </ol>
        </motion.div>
      </Container>
    </section>
  );
}
