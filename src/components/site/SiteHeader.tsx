"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { demoHref, loginHref, nav } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";

const LINE = 38; // the middle of the header, in px

/**
 * The header sits on top of the page and takes its colours from the section behind it.
 * Sections marked data-tone="night" get white text on a dark bar; everything else gets a white bar. At the very top there is no bar.
 */
export function SiteHeader({ start }: { start: "night" | "day" }) {
  const [night, setNight] = useState(start === "night");
  const [top, setTop] = useState(true);
  const [menu, setMenu] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const read = () => {
      setTop(window.scrollY < 8);
      setNight(
        [...document.querySelectorAll<HTMLElement>("[data-tone=night]")].some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= LINE && r.bottom > LINE;
        }),
      );
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      clearTimeout(closing.current);
    };
  }, []);

  useEffect(() => {
    if (!menu && !sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (sheet) toggle.current?.focus();
      else bar.current?.querySelector<HTMLElement>("[aria-expanded=true]")?.focus();
      setMenu(null);
      setSheet(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menu, sheet]);

  /* The phone menu covers the page: stop the page scrolling behind it, and close it if the window grows. */
  useEffect(() => {
    if (!sheet) return;
    document.documentElement.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setSheet(false);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      wide.removeEventListener("change", onWide);
    };
  }, [sheet]);

  const dark = night && !sheet;
  const hover = (label: string) => {
    clearTimeout(closing.current);
    setMenu(label);
  };
  const leave = () => {
    closing.current = setTimeout(() => setMenu(null), 160);
  };

  return (
    <header
      ref={bar}
      className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", dark ? "text-white" : "text-ink", top && !sheet ? "bg-transparent" : dark ? "bg-[#24143a]/70 backdrop-blur-xl" : "bg-white")}
    >
      <div className="wrap flex h-19 items-center justify-between gap-6">
        <Link href="/" aria-label="GrowthYari home" className="flex" onClick={() => setSheet(false)}>
          <Logo cut={dark ? "var(--color-night)" : "#fff"} />
        </Link>

        <nav aria-label="Main" className="hidden gap-1 lg:flex" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
          {nav.map((g) => {
            const on = menu === g.label;
            const style = "inline-flex h-11 items-center gap-1 rounded-full px-3 text-[16px] whitespace-nowrap xl:px-4";
            if (!g.links)
              return (
                <Link key={g.label} href={g.href} className={cn(style, "decoration-1 underline-offset-6 hover:underline")}>
                  {g.label}
                </Link>
              );
            return (
              <div
                key={g.label}
                className="relative"
                onPointerEnter={(e) => e.pointerType === "mouse" && hover(g.label)}
                onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  /* A mouse has already opened it on hover, so only a keyboard or touch press closes it. */
                  onClick={(e) => setMenu(on && !(e.detail > 0 && window.matchMedia("(hover: hover)").matches) ? null : g.label)}
                  className={style}
                >
                  {g.label}
                  <ChevronDown className={cn("size-4 transition-transform duration-200", on && "rotate-180")} aria-hidden />
                </button>
                {on && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="w-[290px] rounded-[22px] bg-white p-2 text-ink shadow-[0_24px_60px_-20px_rgb(27_16_36/0.4)]">
                      {!g.links.some((l) => l.href === g.href) && (
                        <Link href={g.href} onClick={() => setMenu(null)} className="block rounded-2xl px-4 py-3 text-[16px] font-medium hover:bg-wash">
                          All teams
                        </Link>
                      )}
                      {g.links.map((l) => (
                        <Link key={l.href} href={l.href} onClick={() => setMenu(null)} className="block rounded-2xl px-4 py-3 text-[16px] leading-snug font-medium hover:bg-wash">
                          {l.label}
                          {l.note && <span className="block text-[14px] font-normal text-mute">{l.note}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <a href={loginHref} className="hidden h-11 items-center text-[16px] whitespace-nowrap decoration-1 underline-offset-6 hover:underline sm:inline-flex">
            Log in
          </a>
          <ButtonLink href={demoHref} look={dark ? "light" : "dark"} small className="max-[350px]:px-3.5 max-[350px]:text-[14px]">
            Book a demo
          </ButtonLink>
          <button
            ref={toggle}
            type="button"
            aria-expanded={sheet}
            aria-controls="site-menu"
            aria-label={sheet ? "Close menu" : "Open menu"}
            onClick={() => setSheet((s) => !s)}
            className="-mr-2.5 grid size-11 place-items-center lg:hidden"
          >
            {sheet ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {sheet && (
        <nav id="site-menu" aria-label="Menu" className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto bg-white lg:hidden">
          <div className="wrap pt-2 pb-10">
            {nav.map((g) => (
              <div key={g.label} className="border-t border-rule py-3">
                <Link href={g.href} onClick={() => setSheet(false)} className="block py-2 font-display text-[26px] font-medium tracking-[-0.03em]">
                  {g.label}
                </Link>
                {g.links
                  ?.filter((l) => l.href !== g.href)
                  .map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setSheet(false)} className="block py-2.5 text-[18px] text-mute">
                      {l.label}
                    </Link>
                  ))}
              </div>
            ))}
            <ButtonLink href={loginHref} look="soft" className="mt-4 w-full">
              Log in
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
