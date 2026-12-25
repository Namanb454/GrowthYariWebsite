import { cn } from "@/lib/cn";
import { loudness, speak } from "@/lib/voice";
import { Icon } from "@/components/app/Icon";
import s from "./player.module.css";

const BARS = 60;

/** A picture of a recording. The bars take their shape from the words. It plays no sound. */
export function Player({ words, at, length, className }: { words: string; at: string; length: string; className?: string }) {
  const voice = speak([{ who: 1, text: words }]);
  return (
    <div className={cn(s.player, className)} aria-hidden>
      <span className={s.go}>
        <Icon name="play" className="size-4" />
      </span>
      <span className={s.wave}>
        {Array.from({ length: BARS }, (_, i) => (
          <i key={i} data-on={i < BARS * 0.34 || undefined} style={{ height: `${Math.round(12 + loudness(voice, ((i + 0.5) / BARS) * (voice.length - 0.5)) * 88)}%` }} />
        ))}
      </span>
      <span>
        {at} / {length}
      </span>
    </div>
  );
}
