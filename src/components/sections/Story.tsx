"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { FileText, Play } from "lucide-react";
import { site, tasks } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Container, Eyebrow, Reveal, SectionHead, ease } from "@/components/ui/primitives";
import { CalendarScene, PhoneScene, ResumeScene } from "@/components/ui/Scenes";

/* ---------------- Quiet strip under the hero (logos go here once trial companies agree) ---------------- */

export function Strip() {
  return (
    <section className="py-16 sm:py-20" aria-label="What candidates do">
      <Container>
        <Reveal>
          <p className="text-center text-[13px] text-muted">
            Eight tasks from a real sales day · in {site.languages.join(", ").replace(/, (?=[^,]*$)/, " or ")}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[15px] text-ink/45">
            {tasks.map((t) => (
              <li key={t.n} className="transition-colors hover:text-ink">
                {t.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------- The problem: pinned for three scroll steps ---------------- */

const beats = [
  {
    lead: "Resumes and interviews reward",
    key: "talking about selling",
    rest: ", not selling. The best talker wins the room, not the best closer.",
  },
  {
    lead: "Phone screens eat recruiter hours, and",
    key: "every recruiter judges differently",
    rest: ". Two people hear the same call and reach two answers.",
  },
  {
    lead: "A wrong sales hire shows up",
    key: "months later",
    rest: ", as missed targets, lost customers and another round of hiring.",
  },
];

const beatScenes = [ResumeScene, PhoneScene, CalendarScene];

function BeatPicture({ i }: { i: number }) {
  const Scene = beatScenes[i];
  return <Scene className="size-full" />;
}

export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(2, Math.floor(v * 3))));

  return (
    <section id="problem" className="relative bg-surface">
      {/* Desktop: pinned; each beat and its picture replace the last */}
      <div ref={ref} className="hidden h-[300vh] md:block">
        <div className="sticky top-0 flex h-screen items-center">
          <Container className="grid grid-cols-[1fr_1.05fr] items-center gap-14">
            <div>
              <Eyebrow tone="orange">The problem</Eyebrow>
              <h2 className="display mt-4 text-[48px] lg:text-[56px]">
                A resume can&apos;t make a <span className="serif">sales call.</span>
              </h2>
              <div className="relative mt-10 min-h-[200px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={step}
                    initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduce ? undefined : { opacity: 0, y: -14, filter: "blur(6px)" }}
                    transition={{ duration: 0.5, ease }}
                    className="text-[26px] leading-[1.3] font-medium tracking-[-0.025em] text-ink-2 lg:text-[30px]"
                  >
                    {beats[step].lead} <span className="text-orange-ink">{beats[step].key}</span>
                    {beats[step].rest}
                  </motion.p>
                </AnimatePresence>
              </div>
              <ol className="mt-8 flex items-center gap-3" aria-hidden>
                {beats.map((_, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className={cn("num text-[13px] transition-colors duration-500", i === step ? "text-ink" : "text-muted/60")}>0{i + 1}</span>
                    <span className="h-1 w-10 overflow-hidden rounded-full bg-ink/10">
                      <motion.span
                        className="block h-full rounded-full bg-orange"
                        animate={{ width: i <= step ? "100%" : "0%" }}
                        transition={{ duration: 0.5, ease }}
                      />
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-lift">
              {beatScenes.map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: i === step ? 1 : 0, scale: i === step || reduce ? 1 : 1.04 }}
                  transition={{ duration: 0.9, ease }}
                >
                  <BeatPicture i={i} />
                </motion.div>
              ))}
            </div>
          </Container>
        </div>
      </div>

      {/* Phones: no pinning, each beat with its picture */}
      <Container className="py-24 md:hidden">
        <Eyebrow tone="orange">The problem</Eyebrow>
        <h2 className="display mt-4 text-[40px]">
          A resume can&apos;t make a <span className="serif">sales call.</span>
        </h2>
        <ol className="mt-10 flex flex-col gap-12">
          {beats.map((b, i) => (
            <Reveal key={i}>
              <li>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <BeatPicture i={i} />
                </div>
                <p className="mt-5 text-[21px] leading-snug font-medium tracking-[-0.02em] text-ink-2">
                  <span className="num mb-2 block text-[13px] font-normal text-muted">0{i + 1}</span>
                  {b.lead} <span className="text-orange-ink">{b.key}</span>
                  {b.rest}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------- The solution: the resume card slides away as the evidence card arrives ---------------- */

export function Solution() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 45%"] });
  const resumeX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -40]);
  const resumeO = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.45]);
  const evidenceX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, 0]);
  const evidenceO = useTransform(scrollYProgress, [0, 0.6], reduce ? [1, 1] : [0, 1]);

  return (
    <section id="solution" className="overflow-x-clip py-32 sm:py-40">
      <Container>
        <SectionHead
          eyebrow="The solution"
          title={
            <>
              See them do the job <span className="serif">before</span> you hire them.
            </>
          }
          sub="Every candidate works through the same realistic sales case. They discover needs, pitch, handle objections on live calls and write the follow-up. GrowthYari turns each answer into evidence against the skills you hire for."
        />

        <div ref={ref} className="mt-16 grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <motion.div style={{ x: resumeX, opacity: resumeO }}>
            <div className="rounded-[18px] border border-dashed border-line bg-surface p-6">
              <p className="inline-flex items-center gap-2 text-[13px] text-muted">
                <FileText className="size-4" aria-hidden /> Resume says
              </p>
              <ul className="mt-4 space-y-2.5 text-[17px] text-ink-2">
                <li>&ldquo;Excellent communication skills&rdquo;</li>
                <li>&ldquo;Strong customer orientation&rdquo;</li>
                <li>&ldquo;Target-driven team player&rdquo;</li>
              </ul>
              <p className="mt-5 text-[13px] text-muted">Every resume says this. None of it shows you a call.</p>
            </div>
          </motion.div>

          <motion.div style={{ x: evidenceX, opacity: evidenceO }}>
            <div className="rounded-[18px] bg-white p-6 shadow-lift">
              <div className="flex items-center justify-between">
                <p className="inline-flex items-center gap-2 text-[13px] text-green-ink">
                  <span className="size-1.5 rounded-full bg-green" aria-hidden /> GrowthYari shows
                </p>
                <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-[12px] font-medium text-green-ink">Discovery · Shown</span>
              </div>
              <figure className="mt-4 border-l-2 border-green pl-4">
                <blockquote className="text-[17px] leading-relaxed text-ink">
                  &ldquo;Before I suggest anything, who will use it at home, and what are you using today?&rdquo;
                </blockquote>
                <figcaption className="mt-2 text-[13px] text-muted">Task 2 · Customer discovery call · 01:46</figcaption>
              </figure>
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-surface px-3 py-2.5">
                <span className="flex size-8 items-center justify-center rounded-full bg-ink text-white">
                  <Play className="size-3.5 translate-x-px fill-current" aria-hidden />
                </span>
                <span className="flex h-6 flex-1 items-center gap-[3px]" aria-hidden>
                  {Array.from({ length: 48 }, (_, i) => (
                    <span key={i} className={cn("w-[3px] rounded-full", i < 18 ? "bg-ink" : "bg-ink/15")} style={{ height: `${30 + ((i * 37) % 70)}%` }} />
                  ))}
                </span>
                <span className="num text-[12px] text-muted">0:24</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
