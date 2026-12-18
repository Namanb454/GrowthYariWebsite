import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem, RoleMarquee } from "@/components/sections/Problem";
import { How } from "@/components/sections/How";
import { Anatomy } from "@/components/sections/Anatomy";
import { Session } from "@/components/sections/Session";
import { Features } from "@/components/sections/Features";
import { Fairness } from "@/components/sections/Fairness";
import { Compare } from "@/components/sections/Compare";
import { Faq, FinalCta, WhoFor } from "@/components/sections/Closing";
import { Footer, WhatsAppButton } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RoleMarquee />
        <Problem />
        <How />
        <Anatomy />
        <Session />
        <Features />
        <Fairness />
        <Compare />
        <WhoFor />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
