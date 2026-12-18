"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { announcement, demoHref, loginHref, navGroups, type NavGroup } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/primitives";

function Links({ group, onNavigate, className }: { group: NavGroup; onNavigate: () => void; className?: string }) {
  return (
    <>
      {group.links.map((l) => (
        <Link key={l.href} href={l.href} onClick={onNavigate} className={className}>
          {l.label}
        </Link>
      ))}
    </>
  );
}

export function Navbar() {
  const [onDark, setOnDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      // Light text while the dark hero is behind the bar.
      setOnDark(window.scrollY < window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      clearTimeout(closeTimer.current);
    };
  }, []);

  const dark = onDark && !open;
  const show = (label: string) => {
    clearTimeout(closeTimer.current);
    setActive(label);
  };
  const hideSoon = () => {
    closeTimer.current = setTimeout(() => setActive(null), 150);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={hideSoon}>
      <div className="bg-night px-4 py-2 text-center text-[12px] text-white/80">{announcement}</div>
      <div className="px-3 pt-3 sm:px-5">
        <div
          className={cn(
            "relative mx-auto flex h-14 max-w-[1240px] items-center justify-between rounded-full pr-2 pl-5 transition-all duration-500",
            scrolled && (dark ? "glass-dark backdrop-blur-xl" : "bg-white/75 shadow-soft backdrop-blur-xl"),
            !scrolled && open && "bg-white shadow-soft",
          )}
        >
          <Link href="/" aria-label="GrowthYari home">
            <Logo light={dark} />
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {navGroups.map((g) => (
              <div key={g.label} className="relative" onMouseEnter={() => show(g.label)}>
                <button
                  type="button"
                  aria-expanded={active === g.label}
                  aria-haspopup="true"
                  onClick={() => setActive(active === g.label ? null : g.label)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] whitespace-nowrap transition-colors",
                    dark ? "text-white/70 hover:text-white" : "text-ink/65 hover:text-ink",
                    active === g.label && (dark ? "text-white" : "text-ink"),
                  )}
                >
                  {g.label}
                  <ChevronDown className={cn("size-3.5 transition-transform", active === g.label && "rotate-180")} aria-hidden />
                </button>
                <AnimatePresence>
                  {active === g.label && (
                    <div className="absolute top-full left-1/2 mt-3 -translate-x-1/2">
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="w-[min(92vw,340px)] rounded-3xl bg-white p-3 text-ink shadow-soft"
                      >
                        {g.heading && <p className="px-3 pt-2 pb-3 text-[15px] leading-snug font-medium">{g.heading}</p>}
                        <div className="flex flex-col">
                          <Links
                            group={g}
                            onNavigate={() => setActive(null)}
                            className="rounded-2xl px-3 py-2.5 text-[14.5px] text-ink/80 transition-colors hover:bg-paper hover:text-ink"
                          />
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Button
              href={loginHref}
              variant={dark ? "outline-dark" : "outline"}
              size="sm"
              className="h-10 px-5"
            >
              Log In
            </Button>
            <Button href={demoHref} variant={dark ? "light" : "dark"} size="sm" className="hidden h-10 px-5 sm:inline-flex">
              Start Hiring
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-full lg:hidden",
                dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/5",
              )}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-2 max-w-[1240px] rounded-3xl bg-white p-3 shadow-soft lg:hidden"
              aria-label="Mobile"
            >
              {navGroups.map((g) => (
                <div key={g.label} className="border-b border-line py-3 last:border-0">
                  <p className="px-4 pb-1 font-mono text-[11px] tracking-wider text-ink/40 uppercase">{g.label}</p>
                  {g.heading && <p className="px-4 pb-2 text-[14px] text-ink/70">{g.heading}</p>}
                  <Links
                    group={g}
                    onNavigate={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-ink hover:bg-paper"
                  />
                </div>
              ))}
              <a href={loginHref} className="block rounded-2xl px-4 py-3 text-ink hover:bg-paper">
                Log In
              </a>
              <Button href={demoHref} className="mt-2 w-full">
                Start Hiring
              </Button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
