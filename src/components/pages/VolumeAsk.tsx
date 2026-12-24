"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { demoHref } from "@/lib/site";
import { volumeFor } from "@/lib/volumes";

const stops = [10, 25, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000];

/** Asks how many people the visitor wants to test, and carries the answer into the demo form. */
export function VolumeAsk() {
  const [i, setI] = useState(4);
  const n = stops[i];
  const last = i === stops.length - 1;
  return (
    <div className="rounded-[28px] bg-night p-[clamp(22px,3vw,44px)] text-white">
      <label htmlFor="volume-ask" className="text-haze">
        Applicants you want to test each month
      </label>
      <output htmlFor="volume-ask" className="mt-2 block font-display text-[clamp(72px,9vw,136px)] leading-none tracking-[-0.055em] tabular-nums">
        {n.toLocaleString("en-IN")}
        {last && "+"}
      </output>
      <input
        id="volume-ask"
        type="range"
        min={0}
        max={stops.length - 1}
        value={i}
        aria-valuetext={`${n} applicants`}
        onChange={(e) => setI(Number(e.target.value))}
        className="mt-6 h-11 w-full cursor-pointer accent-rose"
      />
      <p className="mt-4 mb-7 max-w-[40ch] text-haze">Tell us the number and the roles. We will send you a price for it, with no commitment.</p>
      <ButtonLink href={`${demoHref}?volume=${encodeURIComponent(volumeFor(n))}`} look="light">
        Get a price
      </ButtonLink>
    </div>
  );
}
