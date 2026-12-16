import { readdirSync } from "node:fs";
import { join } from "node:path";
import { ArtProvider } from "@/components/ui/Art";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Stats, Strip } from "@/components/sections/Strip";
import { Problem, Shift } from "@/components/sections/Problem";
import { How } from "@/components/sections/How";
import { SalesDay } from "@/components/sections/SalesDay";
import { Session } from "@/components/sections/Session";
import { Dashboard } from "@/components/sections/Dashboard";
import { Fair } from "@/components/sections/Fair";
import { Faq, FinalCta } from "@/components/sections/Closing";
import { Footer } from "@/components/sections/Footer";

/** Illustration files present in public/art at build time. Missing slots show a labelled placeholder. */
function artFiles() {
  try {
    return readdirSync(join(process.cwd(), "public", "art")).filter((f) => /\.(png|jpe?g|webp|avif|svg)$/i.test(f));
  } catch {
    return [];
  }
}

export default function Home() {
  return (
    <ArtProvider files={artFiles()}>
      <div className="guides" aria-hidden />
      <Navbar />
      <main className="relative">
        <Hero />
        <Strip />
        <Stats />
        <Problem />
        <Shift />
        <How />
        <SalesDay />
        <Session />
        <Dashboard />
        <Fair />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </ArtProvider>
  );
}
