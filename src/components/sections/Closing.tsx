"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { demoHref } from "@/lib/site";
import { Aurora, Button, Container, Corners, Reveal, SectionHead, Waveform } from "@/components/ui/primitives";

/* ---------------- Who it's for ---------------- */

const audiences = [
  {
    title: "D2C businesses",
    body: "Understand how applicants discover customer needs, explain products, handle concerns and communicate value.",
    example: "A shopper asks whether the serum is safe for sensitive skin.",
  },
  {
    title: "Inside sales and business development",
    body: "Evaluate sales conversations, persuasion, discovery, objection handling and follow-up communication.",
    example: "A clinic owner says “Send me an email” thirty seconds into the call.",
  },
  {
    title: "Customer support teams",
    body: "Assess empathy, communication, problem-solving and customer handling.",
    example: "A parent is upset that a course subscription renewed without a reminder.",
  },
  {
    title: "BPOs and contact centres",
    body: "Evaluate conversation skills, situational judgement and readiness for customer interactions.",
    example: "A customer calls for the third time about a failed refund and wants a manager.",
  },
];

export function WhoFor() {
  return (
    <section id="who-for" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHead
          label="Solutions"
          index="07"
          title={
            <>
              Built for roles where <span className="serif text-green">abilities make the difference.</span>
            </>
          }
        />
        <div className="relative mt-14 grid border-t border-l border-line sm:grid-cols-2">
          <Corners />
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={(i % 2) * 0.07} className="border-r border-b border-line">
              <Link href={demoHref} className="group flex h-full flex-col p-7 transition-colors hover:bg-white sm:p-10">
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
    "What is GrowthYari?",
    "GrowthYari is an AI-powered, evidence-based hiring platform that helps employers evaluate applicants through role-specific assessments, practical tasks and demonstrated competencies.",
  ],
  [
    "How is GrowthYari different from traditional hiring platforms?",
    "Traditional platforms mainly help employers discover applicants and review resumes. GrowthYari focuses on evaluating what applicants can actually do, through structured assessments and supporting evidence.",
  ],
  [
    "What is a Hiring Thesis?",
    "A Hiring Thesis is a structured framework that defines the essential, preferred and trainable competencies for a role. It guides assessment creation and applicant evaluation.",
  ],
  [
    "Can I create my own assessments?",
    "Yes. You can create and customise assessments for your hiring requirements, either by hand or with AI assistance.",
  ],
  [
    "Can I invite my existing applicants?",
    "Yes. You can invite your own applicants to complete assessments through GrowthYari.",
  ],
  [
    "What information do I receive after an assessment?",
    "Competency-level evaluations, supporting quotes, the reasoning behind each evaluation, transcripts and the relevant recordings.",
  ],
  [
    "Does GrowthYari automatically shortlist or reject applicants?",
    "No. GrowthYari provides structured evaluations and supporting evidence. You keep control of shortlisting and the final hiring decision.",
  ],
  [
    "Do I need to stop using resumes?",
    "No. Resumes can stay part of your hiring process. GrowthYari helps you go beyond them by adding evidence of demonstrated abilities.",
  ],
  [
    "Which industries does GrowthYari support?",
    "The initial focus is customer-facing roles, particularly D2C inside sales. The assessments cover the competencies relevant to sales, customer support and other communication-driven roles.",
  ],
  [
    "How can I get started?",
    "Start hiring directly through GrowthYari, or book a demo with our team to see how the platform fits your requirements.",
  ],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHead label="FAQ" index="08" title="Questions hiring teams ask us." className="block!" />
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
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night px-6 pt-20 pb-32 text-center text-white sm:rounded-[48px] sm:pt-28 sm:pb-52">
        <div className="absolute top-0 left-1/2 h-6 w-40 -translate-x-1/2 rounded-b-[20px] bg-paper" />
        <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <Aurora />
        <Reveal className="relative mx-auto max-w-4xl">
          <Waveform bars={44} color="bg-white/70" className="mx-auto h-10 justify-center" />
          <p className="label mt-10 text-white/50">Opportunity should follow ability.</p>
          <h2 className="mt-5 text-[2.6rem] leading-[1] tracking-[-0.045em] sm:text-7xl">
            Your next great hire is <span className="serif text-mint">more than a resume.</span>
          </h2>
          <p className="mt-6 text-[17px] text-white/60">Define what matters. Discover demonstrated abilities. Make hiring decisions backed by evidence. Start building your team on what people can actually do.</p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Button href={demoHref} variant="light" size="lg">
              Start Hiring
            </Button>
            <Button href={demoHref} variant="link-dark" arrow>
              Book a Demo
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
