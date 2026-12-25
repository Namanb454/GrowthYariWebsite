import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { SiteShell } from "@/components/site/SiteShell";
import { PageTitle } from "@/components/ui/sections";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact GrowthYari",
  description: "Connect with GrowthYari for product enquiries, pricing, technical support and business partnerships.",
};

const routes = [
  { title: "Want to see it working?", text: "Book a demo and we will show you a test for one of your roles.", href: demoHref, link: "Book a demo" },
  { title: "Want a price?", text: "Tell us how many people you want to test.", href: "/pricing", link: "See pricing" },
];

export default function ContactPage() {
  return (
    <SiteShell>
      <div className="wrap grid gap-[clamp(36px,5vw,88px)] pt-[clamp(108px,16vh,168px)] pb-[clamp(72px,9vw,136px)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <PageTitle title="Talk to us." lead="Ask about the product, pricing or your account." />
          <ul className="mt-12 max-w-[30rem] border-b border-rule">
            {routes.map((r) => (
              <li key={r.href} className="border-t border-rule py-6">
                <h2 className="text-[24px] leading-[1.2] tracking-[-0.025em]">{r.title}</h2>
                <p className="mt-1.5 text-mute">{r.text}</p>
                <Link href={r.href} className="mt-3 inline-block font-medium underline decoration-1 underline-offset-4 hover:decoration-2">
                  {r.link}
                </Link>
              </li>
            ))}
            <li className="border-t border-rule py-6">
              <h2 className="text-[24px] leading-[1.2] tracking-[-0.025em]">Applying for a job?</h2>
              <p className="mt-1.5 text-mute">Open the link your employer sent you. For questions about the job itself, please ask them. We don’t make hiring decisions.</p>
            </li>
          </ul>
        </div>
        <div className="self-start rounded-[34px] bg-blush p-[clamp(8px,1.4vw,20px)]">
          <ContactForm />
        </div>
      </div>
    </SiteShell>
  );
}
