"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { bookHref, loginHref, nav } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Button, ease } from "@/components/ui/primitives";

/** Full-width with a light blur at the top; after 40px of scroll it becomes a floating pill with a shadow. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={cn(
          "mx-auto flex h-14 items-center justify-between rounded-full pr-2 pl-4 transition-[max-width,background-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-5",
          scrolled
            ? "max-w-[1020px] bg-white/85 shadow-[0_0_0_1px_rgb(17_17_20/0.06),0_12px_32px_-14px_rgb(17_17_20/0.28)] backdrop-blur-xl"
            : "max-w-[1180px] bg-paper/70 backdrop-blur-md",
        )}
      >
        <Link href="/" aria-label="GrowthYari home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3 py-2 text-[14px] whitespace-nowrap text-ink-2 transition-colors hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <a href={loginHref} className="hidden rounded-full px-3.5 py-2 text-[14px] whitespace-nowrap text-ink-2 transition-colors hover:text-ink sm:block">
            Sign in
          </a>
          <Button href={bookHref} className="hidden sm:inline-flex">
            Book a demo
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-full text-ink lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease }}
            className="mx-auto mt-2 flex max-w-[1020px] flex-col rounded-3xl bg-white p-3 shadow-lift lg:hidden"
          >
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-[16px] text-ink">
                {n.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-3">
              <Button href={loginHref} variant="light">
                Sign in
              </Button>
              <Button href={bookHref}>Book a demo</Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
