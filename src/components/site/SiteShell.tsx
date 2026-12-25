import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Header, page and footer. `start` is the tone of the first section, so the header is right before any script runs. */
export function SiteShell({ start = "day", children }: { start?: "night" | "day"; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-60 rounded-full bg-white px-5 py-3 font-medium text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <SiteHeader start={start} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
