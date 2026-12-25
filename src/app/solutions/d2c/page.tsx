import type { Metadata } from "next";
import { SolutionPage } from "@/components/pages/SolutionPage";

export const metadata: Metadata = {
  title: "D2C Sales Hiring Assessments in India — GrowthYari",
  description: "Evaluate D2C sales talent through customer conversations, product communication and role-specific assessments.",
};

export default function D2CPage() {
  return (
    <SolutionPage
      who="d2c"
      tint="var(--color-blush)"
      title="Hire people your customers want to buy from."
      lead="Your callers are your brand. Hear how each applicant handles a customer who clicked your ad, liked the product and got stuck on the price."
      test={{
        asked: "₹349 thoda zyada hai na?",
        weak: "Ma’am, quality ke hisaab se price sahi hai.",
        weakWhy: "Defends the price. The customer still has no reason to pay it.",
        strong: "Sahi baat hai. Aap kitne time se coconut oil use kar rahi hain?",
        strongWhy: "Agrees first, then asks the question that finds the real worry.",
      }}
      skillsTitle="What to listen for."
      skills={[
        { name: "Finding the need", ask: "Do they ask what the customer has already tried?" },
        { name: "Explaining the product", ask: "Can they say what it does in one simple line, without making things up?" },
        { name: "Handling objections", ask: "What do they say when the price, the quality or another brand comes up?" },
        { name: "Asking for the order", ask: "Do they offer a next step, or let the call fade out?" },
        { name: "Writing follow-ups", ask: "Would you reply to their message?" },
      ]}
      heard={["I’ll think about it and order later.", "I saw something similar on another site for less.", "What if it doesn’t suit my skin?"]}
      end="Build a team that sounds like your brand."
      endLead="Tell us what you sell and who buys it. We will show you what the call would sound like."
    />
  );
}
