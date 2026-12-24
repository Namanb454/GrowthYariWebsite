import type { Metadata } from "next";
import { SolutionPage } from "@/components/pages/SolutionPage";

export const metadata: Metadata = {
  title: "BPO and Contact Centre Hiring — GrowthYari",
  description: "Discover a structured approach to evaluating communication and customer-handling competencies for BPO hiring.",
};

export default function BpoPage() {
  return (
    <SolutionPage
      who="bpo"
      tint="var(--color-wash)"
      title="Hire a full floor without calling everyone."
      lead="A new batch means hundreds of first calls in a few days. Send one link instead. Everyone takes the same test, and you spend your time on the good ones."
      test={{
        asked: "This is my third call about the same refund.",
        weak: "Can you explain the issue from the beginning, please?",
        weakWhy: "Makes a tired customer start again for the third time.",
        strong: "Then you shouldn’t have to explain it again. Let me read your notes.",
        strongWhy: "Takes the work off the customer, and gets on with it.",
      }}
      skillsTitle="What to listen for."
      skills={[
        { name: "Clear speech", ask: "Would your customer understand them on a bad line?" },
        { name: "Keeping the call moving", ask: "Do they listen, answer and lead, without long silences?" },
        { name: "Handling customers", ask: "Do they stay polite when it isn’t their fault?" },
        { name: "Following a process", ask: "Do they read the information and use it correctly?" },
        { name: "Judgement", ask: "Do they know when to stop and pass it on?" },
      ]}
      heard={["Your app shows delivered. I have nothing.", "Why should I give you my number again?", "I was told someone would call me back."]}
      end="Fill the batch, not the calendar."
      endLead="Tell us how many seats you need to fill and by when. We will show you how the first round would run."
    />
  );
}
