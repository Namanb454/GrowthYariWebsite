"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Check, Phone, Play } from "lucide-react";
import { demoHref, site } from "@/lib/site";
import { Button, Container, VoiceBars, Words, ease } from "@/components/ui/primitives";
import { Recorder } from "@/components/figures/recorder/figure";

export function Hero() {
  const reduce = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  // The landscape moves ~15% slower than the page.
  const artY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-4%", "4%"]);
  const [readout, setReadout] = useState("Playing the call");

  return (
    <section className="relative pt-32 sm:pt-40">
      <Container className="text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] text-ink-2 shadow-[0_0_0_1px_var(--border)]"
        >
          <span className="size-1.5 rounded-full bg-violet" aria-hidden />
          Live AI customer calls in {site.languages.join(", ").replace(/, (?=[^,]*$)/, " and ")}
        </motion.p>

        <h1 className="display mx-auto mt-6 max-w-[900px] text-[44px] sm:text-[72px] lg:text-[84px]">
          <Words text="Hire salespeople who can sell, not just interview." accent="sell" delay={0.1} />
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease }}
          className="mx-auto mt-6 max-w-[560px] text-[17px] leading-relaxed text-muted sm:text-[18px]"
        >
          Candidates work through a real sales case and take live calls with an AI customer. You get the evidence, skill by skill.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
        >
          <Button href={demoHref} size="lg" arrow>
            Book a demo
          </Button>
          <Button href="#tasks" variant="link">
            See the 8 tasks
          </Button>
        </motion.div>
      </Container>

      {/* Art frame with floating product cards */}
      <div ref={frame} className="relative mx-auto mt-14 max-w-[1240px] px-3 sm:mt-20 sm:px-5">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="blueprint relative h-[460px] overflow-hidden rounded-[24px] shadow-[0_0_0_1px_var(--border)] sm:h-[640px]"
        >
          <motion.div style={{ y: artY }} className="absolute inset-x-0 top-[14%] mx-auto w-[150%] max-w-[880px] -translate-x-[16%] sm:top-[12%] sm:w-[70%] sm:translate-x-[10%]">
            <Recorder onSay={setReadout} />
          </motion.div>
          <span className="num absolute top-4 left-5 text-[11px] tracking-[0.08em] text-muted uppercase">Fig 1 · The evidence bench</span>
          <span className="absolute right-5 bottom-4 left-5 truncate text-right text-[12px] text-ink sm:left-auto">
            <span className="num">{readout}</span>
          </span>

          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-end gap-3 px-4 pb-12 sm:block sm:pb-0">
            <Float className="sm:absolute sm:top-[10%] sm:left-[4%]" delay={0.9} drift={6}>
              <CallCard />
            </Float>
            <Float className="hidden sm:absolute sm:bottom-[7%] sm:right-[3%] sm:block" delay={1.02} drift={8}>
              <EvidenceCard />
            </Float>
            <Float className="hidden sm:absolute sm:bottom-[9%] sm:left-[5%] sm:block" delay={1.14} drift={5}>
              <EssentialsCard />
            </Float>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Float({ children, className, delay, drift }: { children: React.ReactNode; className?: string; delay: number; drift: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -drift, 0] }}
        transition={{ duration: 6 + drift / 2, repeat: Infinity, ease: "easeInOut", delay: delay + 0.9 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const glass = "rounded-[16px] bg-white/92 shadow-[0_0_0_1px_rgb(255_255_255/0.6),0_18px_40px_-16px_rgb(17_17_20/0.4)] backdrop-blur-md";

function CallCard() {
  return (
    <div className={`${glass} w-[300px] p-4 text-left`}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[12px] font-medium text-violet-ink">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-violet/60" />
            <span className="relative size-2 rounded-full bg-violet" />
          </span>
          Live call · Task 4
        </span>
        <span className="num text-[12px] text-muted">03:12</span>
      </div>
      <p className="mt-3 text-[14px] leading-snug text-ink">
        &ldquo;Your price is higher than the shop near my house. Why should I order from you?&rdquo;
      </p>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-violet-soft px-3 py-2">
        <span className="flex size-7 items-center justify-center rounded-full bg-violet text-white">
          <Phone className="size-3.5" aria-hidden />
        </span>
        <VoiceBars count={22} />
      </div>
    </div>
  );
}

function EvidenceCard() {
  return (
    <div className={`${glass} w-[300px] p-4 text-left`}>
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium">Objection handling</span>
        <span className="rounded-full bg-green-soft px-2 py-0.5 text-[11px] font-medium text-green-ink">Shown</span>
      </div>
      <figure className="mt-3 border-l-2 border-green pl-3">
        <blockquote className="text-[13px] leading-relaxed text-ink-2">
          &ldquo;I hear you. The shop is closer, but we deliver in 2 hours and replace anything damaged.&rdquo;
        </blockquote>
      </figure>
      <p className="mt-3 flex items-center gap-2 text-[12px] text-muted">
        <span className="flex size-6 items-center justify-center rounded-full bg-ink text-white">
          <Play className="size-3 translate-x-px fill-current" />
        </span>
        Clip on file · 0:18
      </p>
    </div>
  );
}

function EssentialsCard() {
  return (
    <div className={`${glass} flex w-[300px] items-center gap-4 p-4 text-left`}>
      <div>
        <p className="num text-[30px] leading-none">
          4<span className="text-[16px] text-muted">/5</span>
        </p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium">Essentials shown</p>
        <div className="mt-2 flex gap-1" aria-hidden>
          {[1, 1, 1, 1, 0].map((on, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full ${on ? "bg-green" : "bg-ink/10"}`} />
          ))}
        </div>
        <p className="mt-2 inline-flex items-center gap-1 text-[11.5px] text-muted">
          <Check className="size-3 text-green" aria-hidden /> Recommended for review
        </p>
      </div>
    </div>
  );
}
