import type { Metadata } from "next";
import { LegalPage, type Section } from "@/components/pages/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refunds and Cancellation — GrowthYari",
  description: "How to cancel a GrowthYari plan, when we refund a payment, and when we give credits back.",
};

/** Set to false once every highlighted placeholder has been confirmed. */
const DRAFT = true;

const sections: Section[] = [
  {
    id: "who",
    title: "1. Who this is for",
    blocks: [`This page is for companies that pay for GrowthYari. Candidates never pay us for an assessment.`],
  },
  {
    id: "delivery",
    title: "2. When you get what you paid for",
    blocks: [`GrowthYari is an online service, so nothing is shipped. Credits and plans are added to your account as soon as your payment is confirmed, usually within a few minutes. If they haven't arrived after 24 hours, write to us.`],
  },
  {
    id: "cancelling",
    title: "3. Cancelling a monthly plan",
    blocks: [
      `You can cancel at any time from the Billing page in the app. There is no cancellation fee.`,
      [
        "Your plan and its credits keep working until the end of the month you've paid for.",
        "You won't be charged again after you cancel.",
        "After that month, your account moves to the Free plan. Credits you bought in packs stay until their own end dates.",
      ],
    ],
  },
  {
    id: "we-refund",
    title: "4. When we refund your money",
    blocks: [
      `We refund the full amount, including GST, when:`,
      [
        "You were charged twice for the same thing.",
        "You were charged after you had cancelled.",
        "You paid, but the credits or plan never reached your account and we couldn't fix it.",
      ],
      `If a serious problem on our side stops you from using what you paid for, and we can't fix it in a reasonable time, we refund the part you couldn't use.`,
    ],
  },
  {
    id: "no-refund",
    title: "5. When we don't refund money",
    blocks: [
      [
        "Credits you have used.",
        "Credits that have passed their end date.",
        "A plan month that has already started, even if you used only some of it.",
        "Credits you bought and no longer need.",
        "Accounts we closed because they broke our Terms of Service.",
      ],
      `This doesn't affect any right to a refund that the law gives you.`,
    ],
  },
  {
    id: "credits-back",
    title: "6. When we give credits back",
    blocks: [
      `Credits are taken when a candidate starts an assessment. If the candidate runs out of time, credits come back automatically:`,
      [
        "No tasks finished: all the credits come back.",
        "1 to 4 tasks finished: half the credits come back.",
        "5 or more tasks finished: no credits come back, because you still get a report.",
      ],
      `If an assessment fails because of a problem on our side, tell us and we will give back the credits it used.`,
    ],
  },
  {
    id: "how",
    title: "7. How to ask for a refund",
    blocks: [
      `Write to ${site.contactEmail} within [30] days of the payment. Include your company name, the payment date, the amount and the Razorpay payment ID, if you have it.`,
      [
        "We reply within [3] working days.",
        "If we approve it, we start the refund within [3] working days of telling you.",
        "The money goes back to the card, bank account or UPI you paid with. Banks usually take 5 to 7 working days after that.",
      ],
      `When we refund a payment, we remove the credits that came with it.`,
    ],
  },
  {
    id: "failed",
    title: "8. If a payment failed but money left your account",
    blocks: [`Your bank or Razorpay normally sends it back within a few working days. If it hasn't come back after 7 working days, write to us with the payment details and we will follow it up with Razorpay.`],
  },
  {
    id: "contact",
    title: "9. Contact",
    blocks: [["Company: [Registered Company Name]", `Email: ${site.contactEmail}`, "Phone: [Official Contact Number]"]],
  },
];

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds and Cancellation"
      href="/refunds"
      intro="How to cancel, when we return your money, and when we give credits back."
      effective="[Effective Date]"
      updated="[Last Updated Date]"
      draft={DRAFT}
      sections={sections}
    />
  );
}
