"use client";

import { useEffect, useRef } from "react";
import { useStill } from "@/lib/motion";
import { clamp } from "@/lib/math";

/** Large text that lights up word by word as it scrolls past, like captions on a call. */
export function ReadAloud({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useStill();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.children] as HTMLElement[];
    const read = () => {
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      const done = still ? 1 : clamp((h * 0.82 - r.top) / (r.height + h * 0.3));
      words.forEach((w, i) => (w.style.opacity = i < done * words.length ? "1" : "0.2"));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [still]);
  return (
    <p ref={ref} className="max-w-[24em] font-display text-[clamp(30px,4.4vw,62px)] leading-[1.14] tracking-[-0.035em]">
      {text.split(" ").map((w, i) => (
        <span key={i} className="transition-opacity duration-300">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
