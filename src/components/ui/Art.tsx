"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { art, type ArtName } from "@/lib/art";
import { cn } from "@/lib/cn";

/**
 * One painted image slot. Shows the generated art once its file is set in `lib/art.ts`;
 * until then it shows `fallback` (or a soft painted wash), so the layout never changes when art lands.
 */
export function Art({
  name,
  className,
  sizes = "100vw",
  priority,
  fallback,
}: {
  name: ArtName;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const a = art[name];

  if (a.video && !reduce) {
    return (
      <video
        className={cn("size-full object-cover", className)}
        src={a.video}
        poster={a.src ?? undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
    );
  }
  if (a.src) {
    return (
      <Image
        src={a.src}
        alt={a.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }
  return <>{fallback ?? <Wash tone={a.wash} className={className} />}</>;
}

/** Placeholder: a soft painted wash in the scene's main colours, with paper grain. */
function Wash({ tone, className }: { tone: [string, string, string]; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("absolute inset-0", className)}
      style={{
        backgroundImage: `radial-gradient(120% 80% at 30% 20%, ${tone[0]} 0%, transparent 60%), radial-gradient(90% 70% at 80% 90%, ${tone[2]} 0%, transparent 65%), linear-gradient(160deg, ${tone[0]}, ${tone[1]} 55%, ${tone[2]})`,
      }}
    >
      <svg className="absolute inset-0 size-full opacity-[0.12] mix-blend-multiply" aria-hidden>
        <filter id="wash-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="5" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#wash-grain)" />
      </svg>
    </div>
  );
}
