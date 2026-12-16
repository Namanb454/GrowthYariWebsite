"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** One easing curve for every movement on the site. */
export const ease = [0.22, 1, 0.36, 1] as const;

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light" | "link";
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "dark", size = "md", arrow, className }: ButtonProps) {
  const external = /^(https?:|mailto:)/.test(href);
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,box-shadow,transform,color] duration-200 active:scale-[0.98]",
    size === "lg" ? "h-12 px-6 text-[15px]" : "h-10 px-4.5 text-[14px]",
    variant === "dark" && "bg-ink text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_8px_20px_-10px_rgb(17_17_20/0.6)] hover:bg-[#2a2a30]",
    variant === "light" && "bg-white text-ink shadow-[0_0_0_1px_var(--border),0_1px_2px_rgb(17_17_20/0.05)] hover:shadow-[0_0_0_1px_var(--line),0_6px_16px_-8px_rgb(17_17_20/0.25)]",
    variant === "link" && "h-auto px-0 text-ink-2 hover:text-ink",
    className,
  );
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />}
    </>
  );
  return external ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1120px] px-5 sm:px-8", className)}>{children}</div>;
}

/** Small sentence-case label with a coloured dot. Never uppercase. */
export function Eyebrow({
  children,
  tone = "green",
  className,
}: {
  children: React.ReactNode;
  tone?: "green" | "orange" | "violet" | "blue";
  className?: string;
}) {
  const dot = { green: "bg-green", orange: "bg-orange", violet: "bg-violet", blue: "bg-blue" }[tone];
  return (
    <p className={cn("inline-flex items-center gap-2 text-[13px] font-medium text-muted", className)}>
      <span className={cn("size-1.5 rounded-full", dot)} aria-hidden />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  tone,
  title,
  sub,
  align = "left",
  className,
}: {
  eyebrow?: string;
  tone?: "green" | "orange" | "violet" | "blue";
  title: React.ReactNode;
  sub?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-[720px]", className)}>
      {eyebrow && (
        <Reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="display mt-4 text-[40px] sm:text-[52px]">{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.1}>
          <p className={cn("mt-5 max-w-[620px] text-[17px] leading-relaxed text-muted sm:text-[18px]", align === "center" && "mx-auto")}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Fade up 12px into place once, when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 12,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Headline that rises in word by word. Pass `accent` to set one word in the italic serif. */
export function Words({
  text,
  accent,
  className,
  delay = 0,
  inView = false,
}: {
  text: string;
  accent?: string;
  className?: string;
  delay?: number;
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } }
    : { animate: "show" };
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden initial={reduce ? false : "hide"} {...trigger}>
        {words.map((w, i) => {
          const clean = w.replace(/[.,?!]/g, "");
          return (
            <span key={i}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className={cn("inline-block", accent && clean === accent && "serif pr-[0.06em]")}
                  variants={{ hide: { y: "105%" }, show: { y: 0 } }}
                  transition={{ duration: 0.8, delay: delay + i * 0.06, ease }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </motion.span>
    </span>
  );
}

/** Animated voice bars, the one looping motion on the site. */
export function VoiceBars({ count = 18, className, tone = "violet" }: { count?: number; className?: string; tone?: "violet" | "green" | "ink" }) {
  const color = { violet: "bg-violet", green: "bg-green", ink: "bg-ink" }[tone];
  return (
    <span className={cn("flex h-6 items-center gap-[3px]", className)} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn("voice-bar h-full w-[3px] rounded-full", color)}
          style={{ animationDelay: `${((i * 137) % 900) / 1000}s`, opacity: 0.55 + ((i * 53) % 45) / 100 }}
        />
      ))}
    </span>
  );
}

/** White product card: hairline ring plus the dashboard's soft shadow. */
export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-[18px] bg-white shadow-lift", className)}>{children}</div>;
}
