"use client";

import { useRef } from "react";
import { HOLD, customerVoices, type CustomerKey } from "@/lib/customers";
import { useClip, useOnScreen } from "@/lib/motion";
import { Phone } from "./Phone";

/** One sample call on a phone, playing again and again while it is on screen. */
export function CallLoop({ who }: { who: CustomerKey }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useOnScreen(ref, 0.2);
  const { t } = useClip(customerVoices[who].length + HOLD, seen, (restart) => restart(0));
  return (
    <div ref={ref} className="w-full max-w-80">
      <Phone who={who} t={t} />
    </div>
  );
}
