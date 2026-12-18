import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem, RoleMarquee } from "@/components/sections/Problem";
import { How } from "@/components/sections/How";
import { Assessments, Thesis } from "@/components/sections/Method";
import { Anatomy } from "@/components/sections/Anatomy";
import { Session } from "@/components/sections/Session";
import { Features } from "@/components/sections/Features";
import { Fairness } from "@/components/sections/Fairness";
import { Compare } from "@/components/sections/Compare";
import { Faq, FinalCta, WhoFor } from "@/components/sections/Closing";
import { ForCandidates } from "@/components/sections/Candidates";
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
        <Thesis />
        <Assessments />
        <Anatomy />
        <Session />
        <Features />
        <Fairness />
        <Compare />
        <WhoFor />
        <ForCandidates />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
