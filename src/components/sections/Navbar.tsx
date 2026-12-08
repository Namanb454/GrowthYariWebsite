"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { demoHref, loginHref, nav, tryHref } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/primitives";

export function Navbar() {
  const [onDark, setOnDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      // Light text while the dark hero is behind the bar.
      setOnDark(window.scrollY < window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = onDark && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[1240px] items-center justify-between rounded-full pr-2 pl-5 transition-all duration-500",
          scrolled && (dark ? "glass-dark backdrop-blur-xl" : "bg-white/75 shadow-soft backdrop-blur-xl"),
          !scrolled && open && "bg-white shadow-soft",
        )}
      >
        <Link href="/" aria-label="GrowthYari home">
          <Logo light={dark} />
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-[13.5px] whitespace-nowrap transition-colors",
                dark ? "text-white/70 hover:text-white" : "text-ink/65 hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href={tryHref}
            className={cn(
              "hidden rounded-full px-4 py-2 text-[13.5px] whitespace-nowrap transition-colors md:inline-flex",
              dark ? "text-white/80 hover:text-white" : "text-ink/75 hover:text-ink",
            )}
          >
            Try an interview
          </Link>
          <Button
            href={loginHref}
            variant={dark ? "outline-dark" : "outline"}
            size="sm"
            className="h-10 px-5"
          >
            Sign in
          </Button>
          <Button href={demoHref} variant={dark ? "light" : "dark"} size="sm" className="hidden h-10 px-5 sm:inline-flex">
            Book a demo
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
            {[...nav, { label: "Try an interview", href: tryHref }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-ink hover:bg-paper"
              >
                {item.label}
              </Link>
            ))}
            <a href={loginHref} className="block rounded-2xl px-4 py-3 text-ink hover:bg-paper">
              Sign in
            </a>
            <Button href={demoHref} className="mt-2 w-full">
              Book a demo
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
