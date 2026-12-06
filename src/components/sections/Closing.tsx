"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { Aurora, Button, Container, Corners, Reveal, SectionHead, Waveform } from "@/components/ui/primitives";

/* ---------------- Who it's for ---------------- */

const audiences = [
  {
    title: "BPOs and contact centres",
    body: "You open batches of 50 or 100 seats and need agents who stay calm on a difficult call.",
    example: "A customer calls for the third time about a failed refund and wants a manager.",
  },
  {
    title: "Inside sales and telesales",
    body: "The agent plays a prospect who is busy, sceptical or already using a competitor.",
    example: "A clinic owner says “Send me an email” thirty seconds into the call.",
  },
  {
    title: "Customer support teams",
    body: "Edtech, fintech, banking and D2C. Tests patience, clear explanations and when to escalate.",
    example: "A parent is upset that a course subscription renewed without a reminder.",
  },
  {
    title: "Staffing agencies",
    body: "One hiring profile per client. Share scorecards with clients as proof of quality.",
    example: "Screen applicants for every client from one account.",
  },
];

export function WhoFor() {
  return (
    <section className="relative border-t border-line py-28 sm:py-36">
      <Container>
        <SectionHead
          label="Who it's for"
          index="07"
          title={
            <>
              Built for teams that hire <span className="serif text-green">for the phone</span> every month.
            </>
          }
          action={
            <Button href="/industries" variant="outline" arrow>
              Explore industries
            </Button>
          }
        />
        <div className="relative mt-14 grid border-t border-l border-line sm:grid-cols-2">
          <Corners />
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={(i % 2) * 0.07} className="border-r border-b border-line">
              <Link href="/industries" className="group flex h-full flex-col p-7 transition-colors hover:bg-white sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[13px] text-ink/35">0{i + 1}</span>
                  <ArrowUpRight className="size-5 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green" />
                </div>
                <h3 className="mt-10 text-2xl tracking-tight sm:text-[28px]">{a.title}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{a.body}</p>
                <p className="mt-8 border-l-2 border-green pl-4 font-serif text-[19px] leading-snug text-ink/80 italic">{a.example}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

const faqs = [
  [
    "How long does the interview take for a candidate?",
    `About ${site.interviewMinutes} minutes. Applicants can take it any time, on a phone or laptop, without installing anything.`,
  ],
  ["Which languages does the voice agent speak?", "English, Hindi and Hinglish, including candidates who switch between them. Regional languages are coming."],
  [
    "Do we need to train the AI on our data?",
    `No. You share your job description, scripts and common objections, and we build your interview and rubric from them. There's no long training process. Most roles are ready within ${site.setupDays} working days.`,
  ],
  [
    "Can we change the questions and scoring?",
    "Yes. You approve the rubric, set the weight for each skill and choose the pass mark. You can update them whenever the role changes.",
  ],
  [
    "How do we know the scores are right?",
    "Every score comes with the quotes from the conversation that produced it, plus the full recording. Your recruiters can check any score against the recording and overrule it, so you can judge the match yourself.",
  ],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative border-t border-line py-28 sm:py-36">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHead label="FAQ" index="08" title="Questions hiring teams ask us." className="block!" />
          <Reveal delay={0.1} className="mt-8">
            <Button href="/pricing#faq" variant="link" arrow>
              See all questions
            </Button>
          </Reveal>
        </div>
        <div className="border-t border-line">
          {faqs.map(([q, a], i) => {
            const on = open === i;
            return (
              <div key={q} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-[12px] text-ink/30">0{i + 1}</span>
                    <span className="text-[18px] tracking-tight">{q}</span>
                  </span>
                  <Plus className={cn("size-5 shrink-0 transition-transform duration-300", on && "rotate-45 text-green")} />
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-[42px] text-[15.5px] leading-relaxed text-muted">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */

export function FinalCta() {
  return (
    <section className="relative px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night px-6 pt-28 pb-40 text-center text-white sm:rounded-[48px] sm:pt-36 sm:pb-52">
        <div className="absolute top-0 left-1/2 h-6 w-40 -translate-x-1/2 rounded-b-[20px] bg-paper" />
        <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <Aurora />
        <Reveal className="relative mx-auto max-w-4xl">
          <Waveform bars={44} color="bg-white/70" className="mx-auto h-10 justify-center" />
          <h2 className="mt-10 text-[2.6rem] leading-[1] tracking-[-0.045em] sm:text-7xl">
            Stop screening by phone.
            <br />
            <span className="serif text-mint">Start reading scorecards.</span>
          </h2>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Button href="/demo" variant="light" size="lg">
              Book a {site.demoMinutes}-minute demo
            </Button>
            <Button href="#try" variant="link-dark" arrow>
              Try an interview first
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
