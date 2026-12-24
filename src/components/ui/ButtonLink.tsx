import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const looks = {
  dark: "bg-ink text-white hover:bg-night-2",
  light: "bg-white text-ink hover:bg-blush",
  ghost: "bg-white/10 text-white hover:bg-white/20",
  soft: "bg-wash text-ink hover:bg-rule",
};

/** A pill-shaped link. Every call to action on the site uses it. */
export function ButtonLink({ href, look = "dark", small, className, children }: { href: string; look?: keyof typeof looks; small?: boolean; className?: string; children: ReactNode }) {
  const style = cn(
    "inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-[background-color,transform] duration-200 hover:-translate-y-px",
    small ? "min-h-11 px-5 text-[16px]" : "min-h-13 px-6.5 text-[17px]",
    looks[look],
    className,
  );
  return href.startsWith("http") ? (
    <a href={href} className={style}>
      {children}
    </a>
  ) : (
    <Link href={href} className={style}>
      {children}
    </Link>
  );
}
