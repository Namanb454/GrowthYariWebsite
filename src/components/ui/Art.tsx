"use client";

import Image from "next/image";
import { createContext, useContext } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/** File names present in public/art at build time, read once by the page (a server component). */
const ArtFiles = createContext<string[]>([]);

export function ArtProvider({ files, children }: { files: string[]; children: React.ReactNode }) {
  return <ArtFiles.Provider value={files}>{children}</ArtFiles.Provider>;
}

const ratios = {
  "16:10": "aspect-[16/10]",
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "1:1": "aspect-square",
  "21:9": "aspect-[21/9]",
} as const;

/**
 * An illustration slot. Shows public/art/<slot> when the file exists; otherwise a clean placeholder
 * of the same size with the slot name, so the file can be dropped in later without layout changes.
 */
export function Art({
  slot,
  ratio,
  alt,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  className,
  compact = false,
}: {
  slot: string;
  ratio: keyof typeof ratios;
  alt: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
  compact?: boolean;
}) {
  const files = useContext(ArtFiles);
  const has = files.includes(slot);
  return (
    <div className={cn("relative w-full overflow-hidden", ratios[ratio], className)}>
      {has ? (
        <Image src={`/art/${slot}`} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 border border-dashed border-line bg-[repeating-linear-gradient(135deg,rgb(17_17_20/0.025)_0_1px,transparent_1px_10px)] text-center"
        >
          <ImageIcon className={cn("text-muted/70", compact ? "size-4" : "size-5")} aria-hidden />
          <span className={cn("num text-muted", compact ? "text-[9px]" : "text-[12px]")}>{slot}</span>
          {!compact && <span className="text-[11px] text-muted/80">{ratio}</span>}
        </div>
      )}
    </div>
  );
}

/** True when public/art/<slot> exists, for optional slots that have a fallback. */
export function useHasArt(slot: string) {
  return useContext(ArtFiles).includes(slot);
}
