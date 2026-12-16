"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Mic, PencilLine, Phone, RotateCcw, Video } from "lucide-react";
import { cn } from "@/lib/cn";
import { site, tasks } from "@/lib/site";
import { Art, useHasArt } from "@/components/ui/Art";
import { Title } from "@/components/ui/Title";
import { Cabinet } from "@/components/figures/cabinet/figure";
import { Container, Eyebrow, Reveal, ease } from "@/components/ui/primitives";

type Kind = (typeof tasks)[number]["kind"];

const kinds: Record<Kind, { label: string; icon: typeof Video; chip: string; bar: string }> = {
  call: { label: "Live AI call", icon: Phone, chip: "bg-green-soft text-green-ink", bar: "bg-green" },
  voice: { label: "Voice", icon: Mic, chip: "bg-violet-soft text-violet-ink", bar: "bg-violet" },
  video: { label: "Video", icon: Video, chip: "bg-blue-soft text-blue-ink", bar: "bg-blue" },
  written: { label: "Written", icon: PencilLine, chip: "bg-orange-soft text-orange-ink", bar: "bg-orange" },
  revision: { label: "Revision", icon: RotateCcw, chip: "bg-pink-soft text-pink-ink", bar: "bg-pink" },
};

const total = tasks.reduce((sum, t) => sum + t.minutes, 0);

export function SalesDay() {
  const reduce = useReducedMotion();
  const hasArt = useHasArt("day-tasks.png");
  const [drawer, setDrawer] = useState(0);

  return (
    <section id="day" aria-labelledby="day-title" className="scroll-mt-20 pt-28 sm:pt-40">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div>
            <Reveal>
              <Eyebrow tone="blue">Inside the assessment</Eyebrow>
            </Reveal>
            <div id="day-title">
              <Title text="One realistic sales day, in *eight tasks.*" className="mt-4 text-[42px] sm:text-[60px]" />
            </div>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-ink-2 sm:text-[18px]">
                Every applicant gets the same company, the same product and the same customers. That&apos;s what makes two applicants easy to compare.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            {hasArt ? (
              <Art slot="day-tasks.png" ratio="21:9" alt="An isometric sales-day desk with the eight task stations." className="rounded-[18px]" />
            ) : (
              <figure className="relative rounded-[18px] bg-white px-4 pt-9 pb-9 shadow-soft ring-1 ring-border">
                <span className="num absolute top-3 left-4 text-[11px] text-muted">One drawer per task</span>
                <Cabinet onActive={setDrawer} />
                <figcaption className="num absolute right-4 bottom-3 text-[11px] text-ink">
                  Task {drawer + 1} · {tasks[drawer].minutes} min
                </figcaption>
              </figure>
            )}
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tasks.map((t, i) => {
            const k = kinds[t.kind];
            const Icon = k.icon;
            return (
                <motion.li
                  key={t.n}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease }}
                  className="flex h-full flex-col rounded-[16px] bg-white p-5 shadow-soft ring-1 ring-border transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className={cn("grid size-9 place-items-center rounded-[10px]", k.chip)}>
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="num text-[12px] text-muted">
                      {String(t.n).padStart(2, "0")} · {t.minutes} min
                    </span>
                  </div>
                  <h3 className="mt-6 text-[17px] font-medium tracking-[-0.02em]">{t.name}</h3>
                  <p className="mt-1 text-[14px] text-muted">{t.format}</p>
                </motion.li>
            );
          })}
        </ol>

        <Reveal delay={0.1}>
          <div className="mt-8 rounded-[16px] bg-white p-5 shadow-soft ring-1 ring-border">
            <div className="flex h-3 gap-1 overflow-hidden rounded-full" role="img" aria-label={`Minutes per task, about ${total} minutes in all`}>
              {tasks.map((t, i) => (
                <motion.span
                  key={t.n}
                  className={cn("h-full origin-left rounded-full", kinds[t.kind].bar)}
                  style={{ flexGrow: t.minutes, flexBasis: 0 }}
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {Object.values(kinds).map((k) => (
                  <li key={k.label} className="inline-flex items-center gap-1.5 text-[13px] text-ink-2">
                    <span className={cn("size-2 rounded-full", k.bar)} aria-hidden /> {k.label}
                  </li>
                ))}
              </ul>
              <p className="text-[14px] font-medium">About {site.assessmentMinutes} minutes in all</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
