import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem, Solution, Strip } from "@/components/sections/Story";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Tasks } from "@/components/sections/Tasks";
import { Fair } from "@/components/sections/Fair";
import { Demo, Faq, FinalCta } from "@/components/sections/Closing";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Strip />
        <Problem />
        <Solution />
        <HowItWorks />
        <Tasks />
        <Fair />
        <Demo />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
