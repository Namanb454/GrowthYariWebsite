"use client";

import Link from "next/link";
import { motion, type HTMLMotionProps } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

/* ---------- Buttons ---------- */

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light" | "outline" | "outline-dark" | "green" | "link" | "link-dark";
  size?: "sm" | "md" | "lg";
  arrow?: boolean | "up";
  className?: string;
};

export function Button({ href, children, variant = "dark", size = "md", arrow, className }: ButtonProps) {
  const isLink = variant === "link" || variant === "link-dark";
  const Icon = arrow === "up" ? ArrowUpRight : ArrowRight;
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all duration-300 active:scale-[0.98]",
        !isLink && "rounded-full",
        !isLink && size === "sm" && "h-9 px-4 text-[13px]",
        !isLink && size === "md" && "h-11 px-5 text-sm",
        !isLink && size === "lg" && "h-13 px-7 text-[15px]",
        variant === "dark" && "bg-ink text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] hover:bg-ink-2",
        variant === "light" && "bg-white text-ink hover:bg-white/90",
        variant === "green" &&
          "bg-green text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_10px_30px_-10px_rgb(0_166_118/0.8)] hover:bg-green-600",
        variant === "outline" && "border border-line-strong bg-white/60 text-ink backdrop-blur hover:bg-white",
        variant === "outline-dark" && "border border-white/15 text-white hover:border-white/30 hover:bg-white/5",
        variant === "link" && "text-sm text-ink",
        variant === "link-dark" && "text-sm text-white/80 hover:text-white",
        className,
      )}
    >
      {children}
      {arrow && <Icon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </Link>
  );
}

/* ---------- Labels ---------- */

export function Label({ children, className, dark, index }: { children: React.ReactNode; className?: string; dark?: boolean; index?: string }) {
  return (
    <span className={cn("label inline-flex items-center gap-2", dark ? "text-white/55" : "text-muted", className)}>
      <span className={cn("size-1.5 rounded-full", dark ? "bg-mint" : "bg-green")} />
      {index && <span className={dark ? "text-white/35" : "text-ink/30"}>{index}</span>}
      {children}
    </span>
  );
}

export function Pill({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        dark ? "glass-dark text-white/80" : "border border-line bg-white text-ink/80",
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Layout ---------- */

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
}

/** Small "+" marks at the corners of a framed block, like a technical drawing. */
export function Corners({ dark, className }: { dark?: boolean; className?: string }) {
  const c = cn("absolute size-3", dark ? "text-white/30" : "text-ink/25");
  const plus = (
    <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
      <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      <span className={cn(c, "-top-1.5 -left-1.5")}>{plus}</span>
      <span className={cn(c, "-top-1.5 -right-1.5")}>{plus}</span>
      <span className={cn(c, "-bottom-1.5 -left-1.5")}>{plus}</span>
      <span className={cn(c, "-right-1.5 -bottom-1.5")}>{plus}</span>
    </div>
  );
}

export function SectionHead({
  label,
  index,
  title,
  lead,
  align = "left",
  dark,
  action,
  className,
}: {
  label?: string;
  index?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end",
        className,
      )}
    >
      <div className={align === "center" ? "" : "max-w-3xl"}>
        {label && <Label dark={dark} index={index}>{label}</Label>}
        <h2
          className={cn(
            "mt-5 text-[2.35rem] leading-[1.02] text-balance sm:text-5xl lg:text-[3.6rem]",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {lead && (
          <p className={cn("mt-5 max-w-2xl text-[17px] leading-relaxed", align === "center" && "mx-auto", dark ? "text-white/60" : "text-muted")}>
            {lead}
          </p>
        )}
      </div>
      {action && <div className={align === "center" ? "mt-8" : ""}>{action}</div>}
    </Reveal>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
  ...rest
}: { children: React.ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Voice ---------- */

export function Waveform({
  bars = 24,
  active = true,
  className,
  color = "bg-green",
}: {
  bars?: number;
  active?: boolean;
  className?: string;
  color?: string;
}) {
  return (
    <div className={cn("flex h-8 items-center gap-[3px]", className)} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn("w-[2.5px] shrink-0 origin-center rounded-full", color, active ? "animate-wave" : "scale-y-[0.25]")}
          style={{
            height: `${35 + ((i * 37) % 65)}%`,
            animationDelay: `${(i * 83) % 900}ms`,
            animationDuration: `${900 + ((i * 131) % 700)}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function SampleTag({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "label rounded-md border border-dashed px-1.5 py-0.5 text-[9px]!",
        dark ? "border-white/25 text-white/50" : "border-ink/20 text-ink/45",
        className,
      )}
    >
      Sample
    </span>
  );
}

/* ---------- Aurora: vertical light rays ---------- */

const round = (n: number) => Math.round(n * 100) / 100;
const rays = Array.from({ length: 30 }, (_, i) => {
  const r = (n: number) => ((((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1);
  return {
    left: `${round((i / 30) * 100 + r(1) * 3)}%`,
    width: `${round(1 + r(2) * 4)}%`,
    height: `${round(40 + r(3) * 58)}%`,
    o: String(round(0.45 + r(4) * 0.55)),
    delay: `${round(r(5) * -7)}s`,
    dur: `${round(5 + r(6) * 6)}s`,
    hue: r(7) > 0.6 ? "indigo" : r(7) < 0.12 ? "white" : "green",
  };
});

const rayColor = {
  green: "linear-gradient(to top, rgb(127 240 198 / 0), rgb(0 200 140 / 0.85) 30%, rgb(127 240 198 / 0.25) 70%, rgb(127 240 198 / 0))",
  indigo: "linear-gradient(to top, rgb(135 206 235 / 0), rgb(96 140 230 / 0.85) 35%, rgb(135 206 235 / 0.2) 70%, rgb(135 206 235 / 0))",
  white: "linear-gradient(to top, rgb(255 255 255 / 0), rgb(220 255 240 / 0.9) 30%, rgb(255 255 255 / 0))",
};

export function Aurora({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="absolute inset-x-0 bottom-0 h-[90%] blur-[10px] mix-blend-screen">
        {rays.map((ray, i) => (
          <span
            key={i}
            className="absolute bottom-0 origin-bottom animate-ray"
            style={
              {
                left: ray.left,
                width: ray.width,
                height: ray.height,
                "--o": ray.o,
                opacity: ray.o,
                animationDelay: ray.delay,
                animationDuration: ray.dur,
                backgroundImage: rayColor[ray.hue as keyof typeof rayColor],
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <div className="absolute inset-x-[-10%] bottom-[-35%] h-[60%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_166_118/0.55),transparent)]" />
    </div>
  );
}
