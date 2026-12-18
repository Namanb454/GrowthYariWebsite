"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { demoHref, site } from "@/lib/site";
import { Aurora, Button, Container } from "@/components/ui/primitives";
import { HeroProduct } from "./HeroProduct";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      {/* Background: dark top, light rays, fading into the paper page */}
      <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <Aurora className="bottom-[22%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-b from-transparent via-paper/70 to-paper" />

      <Container className="relative pt-36 sm:pt-44">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <Link
            href="#try"
            className="group inline-flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-[13px] text-white/75 glass-dark transition-colors hover:text-white"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[12px] font-medium text-ink">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-green" /> New
            </span>
            Interviews in English, Hindi &amp; Hinglish
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.08, ease }}
          className="mt-7 max-w-[15ch] text-[2.9rem] leading-[0.98] font-medium tracking-[-0.045em] text-balance sm:text-7xl lg:text-[5.6rem]"
        >
          Screen 500 sales applicants <span className="serif text-mint">without</span> 500 phone calls.
        </motion.h1>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="max-w-xl text-[17px] leading-relaxed text-white/65 sm:text-lg"
          >
            Yari, our voice AI, interviews every sales and support applicant in English, Hindi or Hinglish, runs
            role-plays built from your own scripts, and gives you a score out of 100 with the proof behind every skill.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <Button href={demoHref} variant="light" size="lg">
              Book a demo
            </Button>
            <Button href="#scorecard" variant="link-dark" arrow>
              See a sample scorecard
            </Button>
          </motion.div>
        </div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="label mt-12 flex flex-wrap gap-x-8 gap-y-2 text-white/45"
        >
          <li>~{site.interviewMinutes} min per applicant</li>
          <li>No app · no scheduling</li>
          <li>Your rubric · your pass mark</li>
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.35, ease }}
          className="relative mt-16 pb-16 sm:mt-20 sm:pb-24"
        >
          <HeroProduct />
        </motion.div>
      </Container>
    </section>
  );
}
