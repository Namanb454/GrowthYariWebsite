import type { Metadata } from "next";
import { DemoForm } from "@/components/forms/DemoForm";
import { SiteShell } from "@/components/site/SiteShell";
import { loginHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a GrowthYari Product Demo",
  description: "Book a personalised GrowthYari demonstration and discover how evidence-based assessments can support your hiring process.",
};

const covered = ["How you hire today, and where it hurts", "A list of skills for one of your roles", "The test, with you as the applicant if you like", "A finished report, and the proof behind it", "What it would cost for your numbers"];

export default function BookDemoPage() {
  return (
    <SiteShell start="night">
      <div data-tone="night" className="bg-night text-white">
        <div className="wrap grid gap-[clamp(36px,5vw,88px)] pt-[clamp(108px,16vh,168px)] pb-[clamp(72px,9vw,136px)] lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h1 className="text-[clamp(44px,5.8vw,88px)]">See it on a role you’re hiring for.</h1>
            <p className="mt-7 max-w-[44ch] text-[clamp(18px,1.45vw,21px)] text-haze">Tell us about the job. We will set up a sample test for it and walk you through the results.</p>
            <h2 className="mt-12 text-[24px] leading-[1.2] tracking-[-0.025em]">What we’ll go through</h2>
            <ul className="mt-4 max-w-[34rem] border-b border-night-line text-[18px]">
              {covered.map((c) => (
                <li key={c} className="border-t border-night-line py-3.5">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-haze">
              Already have an account?{" "}
              <a href={loginHref} className="text-white underline decoration-1 underline-offset-4">
                Log in
              </a>
            </p>
          </div>
          <div className="self-start">
            <DemoForm />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
