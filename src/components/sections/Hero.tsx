"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Play } from "lucide-react";
import { bookHref } from "@/lib/site";
import { Art } from "@/components/ui/Art";
import { Title } from "@/components/ui/Title";
import { Button, Container, Eyebrow, ease } from "@/components/ui/primitives";

const chips = ["No phone screens to schedule", "Same case for every applicant", "Accent is never scored"];

const labels = [
  { text: "1 · You set up the role", className: "left-[3%] top-[6%] sm:left-[4%] sm:top-[10%]" },
  { text: "2 · Our voice AI calls", className: "left-1/2 bottom-[6%] -translate-x-1/2 sm:bottom-auto sm:top-[6%]" },
  { text: "3 · You read the evidence", className: "right-[3%] top-[6%] sm:top-auto sm:right-[4%] sm:bottom-[10%]" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="relative pt-32 sm:pt-40">
      <Container className="text-center">
        <motion.div {...fade(0)}>
          <Eyebrow className="rounded-full bg-white px-3 py-1.5 shadow-[0_0_0_1px_var(--border)]">Voice AI hiring assessments for sales roles</Eyebrow>
        </motion.div>

        <Title
          as="h1"
          onLoad
          delay={0.1}
          text="You hire the salesperson. Our voice AI runs the *assessment.*"
          className="mx-auto mt-6 max-w-[980px] text-[46px] sm:text-[72px] lg:text-[88px]"
        />

        <motion.p {...fade(0.55)} className="mx-auto mt-7 max-w-[640px] text-[17px] leading-relaxed text-ink-2 sm:text-[18px]">
          GrowthYari puts every applicant through a real sales day, with live customer calls in English, Hindi or Hinglish. Nobody from your team takes
          the assessment or sits in on it. You get a scorecard with the quote and the clip behind every skill.
        </motion.p>

        <motion.div {...fade(0.7)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={bookHref} size="lg" arrow>
            Book a demo
          </Button>
          <Button href="/#try" size="lg" variant="light">
            <Play className="size-4 fill-current" aria-hidden /> Hear a sample session
          </Button>
        </motion.div>

        <motion.ul {...fade(0.85)} className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13.5px] text-ink-2">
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
          <Art
            slot="hero-main.png"
            ratio="16:10"
            preload
            sizes="(min-width: 1184px) 1120px, 100vw"
            className="rounded-[14px]"
            alt="Isometric illustration of the whole flow: a job description, the GrowthYari voice AI calling three applicants, and a finished scorecard."
          />
          {labels.map((l, i) => (
            <motion.span
              key={l.text}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 + i * 0.15, ease }}
              className={`absolute rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-ink shadow-soft backdrop-blur sm:px-3.5 sm:py-1.5 sm:text-[13px] ${l.className}`}
            >
              {l.text}
            </motion.span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
