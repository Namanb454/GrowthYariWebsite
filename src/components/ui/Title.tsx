"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease } from "@/components/ui/primitives";

type Tag = "h1" | "h2" | "h3";

/**
 * Serif headline that reveals word by word, blur to sharp, when it scrolls into view.
 * Wrap the accent phrase in asterisks: "Our voice AI runs the *assessment.*"
 */
export function Title({ text, as = "h2", className, delay = 0, onLoad = false }: { text: string; as?: Tag; className?: string; delay?: number; onLoad?: boolean }) {
  const reduce = useReducedMotion();
  const Tag = as;
  const plain = text.replace(/\*/g, "");
  const words: { w: string; accent: boolean }[] = [];
  text.split(/(\*[^*]+\*)/).forEach((chunk) => {
    const accent = chunk.startsWith("*") && chunk.endsWith("*");
    chunk
      .replace(/\*/g, "")
      .split(" ")
      .filter(Boolean)
      .forEach((w) => words.push({ w, accent }));
  });
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-8% 0px" } };

  return (
    <Tag className={cn("title", className)}>
      <span className="sr-only">{plain}</span>
      <motion.span aria-hidden initial={reduce ? false : "hide"} {...trigger}>
        {words.map(({ w, accent }, i) => (
          <span key={i}>
            <motion.span
              className={cn("inline-block", accent && "italic")}
              variants={{ hide: { opacity: 0, filter: "blur(10px)", y: "0.18em" }, show: { opacity: 1, filter: "blur(0px)", y: 0 } }}
              transition={{ duration: 0.75, delay: delay + i * 0.055, ease }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
