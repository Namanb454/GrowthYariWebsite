"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { smooth } from "@/lib/math";
import { demoHref } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProductWindow } from "./ProductWindow";
import s from "./hero.module.css";

/** The clouds. Each one drifts by itself, and moves to its side as the visitor scrolls. */
const behind = [s.far, s.wisp, s.puff];
const inFront = [s.left, s.right];
const Clouds = ({ list }: { list: string[] }) =>
  list.map((c) => (
    <div key={c} className={cn(s.cloud, c)}>
      <i />
    </div>
  ));

/**
 * The top of the homepage: the promise in a sunrise sky. As the visitor scrolls, the clouds part and the product
 * comes up between them, ready to use.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const product = useRef<HTMLDivElement>(null);

  /* --part goes from 0 at the top of the page to 1 when the product is in place. */
  useEffect(() => {
    let id = 0;
    const read = () => {
      id = 0;
      const el = root.current;
      const box = product.current;
      if (!el || !box) return;
      const travel = box.offsetTop - 104;
      el.style.setProperty("--part", smooth(0.02, 1, window.scrollY / travel).toFixed(4));
    };
    const ask = () => {
      id ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return (
    <section ref={root} data-tone="night" className={s.hero}>
      <div className={s.layer} aria-hidden>
        <div className={cn(s.view, s.sky)}>
          <Clouds list={behind} />
        </div>
      </div>

      <div className={cn("wrap", s.content)}>
        <div className={s.top}>
          <h1>Proof your next salesperson can sell.</h1>
          <p>Applicants spend about an hour on realistic sales tasks. You open the calls, emails and follow-ups behind every skill, before the interview.</p>
          <div className={s.links}>
            <ButtonLink href={demoHref} look="light">
              Book a demo
            </ButtonLink>
            <ButtonLink href="#how" look="ghost">
              See how it works
            </ButtonLink>
          </div>
        </div>

        <div ref={product} className={s.product}>
          <ProductWindow />
        </div>
      </div>

      <div className={cn(s.layer, s.front)} aria-hidden>
        <div className={s.view}>
          <Clouds list={inFront} />
        </div>
      </div>
      <div className={s.dusk} aria-hidden />
    </section>
  );
}
