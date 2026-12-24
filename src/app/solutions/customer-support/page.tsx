import type { Metadata } from "next";
import { SolutionPage } from "@/components/pages/SolutionPage";

export const metadata: Metadata = {
  title: "Customer Support Hiring Assessments — GrowthYari",
  description: "Explore evidence-based assessments for customer communication, empathy, problem-solving and support hiring.",
};

export default function CustomerSupportPage() {
  return (
    <SolutionPage
      who="support"
      tint="var(--color-rose)"
      title="See who stays calm when a customer doesn’t."
      lead="Anyone can be polite in an interview. Let your applicants speak to a customer who was charged twice and has had enough."
      test={{
        asked: "I paid twice and nobody told me.",
        weak: "You’ll have to email our billing team.",
        weakWhy: "Sends an angry customer away without checking anything.",
        strong: "I can see both payments. One goes back today, and I’ll message you by six when it’s done.",
        strongWhy: "Checks, fixes it, and gives a time the customer can count on.",
      }}
      skillsTitle="What to listen for."
      skills={[
        { name: "Empathy", ask: "Do they notice how the customer feels before reaching for a fix?" },
        { name: "Finding the problem", ask: "Do they ask for the missing detail, or guess?" },
        { name: "Being clear", ask: "Does the customer know exactly what happens next, and when?" },
        { name: "Judgement", ask: "Do they promise only what they can deliver?" },
        { name: "Writing", ask: "Is the email short, kind and correct?" },
      ]}
      heard={["I’ve explained this three times already.", "Let me speak to your manager.", "Just cancel everything."]}
      end="Find the calm ones."
      endLead="Tell us about the hardest call your support team gets. That is the one worth testing."
    />
  );
}
