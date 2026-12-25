import type { Metadata } from "next";
import { LegalPage, type Section } from "@/components/pages/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service — GrowthYari",
  description: "The rules for using GrowthYari, for companies that hire and for candidates who take assessments.",
};

/** Set to false once every highlighted placeholder has been confirmed. */
const DRAFT = true;

const sections: Section[] = [
  {
    id: "about",
    title: "1. About these terms",
    blocks: [
      `GrowthYari is run by [Registered Company Name], [Registered Office Address] ("GrowthYari", "we", "us"). These terms are an agreement between you and us. You accept them when you create an account or use GrowthYari.`,
      [
        "Sections 1 to 5 and 16 to 21 are for everyone.",
        "Sections 6 to 11 are for companies.",
        "Sections 12 to 15 are for candidates.",
      ],
      `If you use GrowthYari for a company, you accept these terms for that company, and you confirm that you are allowed to. In sections 6 to 11, "you" means the company.`,
      `Our Privacy Policy explains how we handle personal information. Our Refunds and Cancellation page is part of these terms.`,
    ],
  },
  {
    id: "what-we-do",
    title: "2. What GrowthYari does",
    blocks: [
      `Companies use GrowthYari to invite candidates to job-related assessments. Candidates complete tasks, including voice conversations with an AI. We turn their work into a report that shows what they did and how it was scored.`,
      `GrowthYari is a tool for assessing skills. We are not a recruitment agency or an employer. We do not decide who gets hired, and we do not promise a job to a candidate or a hire to a company.`,
    ],
  },
  {
    id: "your-account",
    title: "3. Your account",
    blocks: [
      [
        "You must be at least [18] years old.",
        "Give us correct details and keep them up to date.",
        "An account is either for a company or for a candidate. One email address can't be used for both.",
        "Keep your password and sign-in links private. You are responsible for what happens in your account, unless it was our fault.",
        `Tell us straight away at ${site.contactEmail} if you think someone else has used your account.`,
      ],
    ],
  },
  {
    id: "not-allowed",
    title: "4. What is not allowed",
    blocks: [
      `You must not:`,
      [
        "Break the law, or use GrowthYari to harass, deceive or discriminate against anyone.",
        "Pretend to be someone else, or let someone else use your account.",
        "Try to get into accounts, data or systems that aren't yours.",
        "Overload, copy, resell or reverse engineer GrowthYari, or collect data from it with automated tools.",
        "Copy or share our assessment tasks, case studies or scoring guides.",
        "Upload viruses, or anything you don't have the right to use.",
        "Open extra accounts to get free credits more than once.",
      ],
    ],
  },
  {
    id: "ai",
    title: "5. How we use AI",
    blocks: [
      `AI runs the voice conversations, writes transcripts, helps draft job content and helps score assessments. Where the AI can't score something, a person on our team may review it.`,
      `AI can make mistakes. Scores and reports are one source of evidence. They are not a guarantee of how someone will perform in a job. A person at the hiring company must make the hiring decision.`,
      `If you think a transcript or a score is wrong, write to ${site.contactEmail} and we will look into it.`,
    ],
  },
  {
    id: "companies-hiring",
    title: "6. Companies: fair hiring",
    blocks: [
      `When you use GrowthYari to hire, you agree to:`,
      [
        "Invite only people who applied to you or have agreed to hear from you, and only for a real job.",
        "Follow the employment, equality and privacy laws that apply to you.",
        "Not reject or choose anyone because of gender, religion, caste, age, disability, or any other ground the law protects.",
        "Check AI-written job descriptions, hiring theses and assessments before you use them. You are responsible for what you publish.",
        "Have a person look at the evidence before you reject or hire someone. Don't rely on the score alone.",
      ],
    ],
  },
  {
    id: "companies-candidate-data",
    title: "7. Companies: candidate information",
    blocks: [
      `You may use what a candidate shares with you only to decide on the job they were invited for. You must not sell it, publish it, use it to train AI, or pass it to anyone outside your hiring team.`,
      `A candidate can withdraw sharing. When they do, you lose access to their results in GrowthYari and must stop using any copies you made, unless the law requires you to keep them.`,
      `If someone gets access to candidate information who shouldn't have, tell us as soon as you know.`,
    ],
  },
  {
    id: "companies-team",
    title: "8. Companies: your team and your content",
    blocks: [
      `You decide who joins your company account, and you are responsible for what they do in it. Remove people when they leave.`,
      `Your job descriptions, documents, logo and company material stay yours. You let us store and use them to run GrowthYari for you, including showing your name and logo to the candidates you invite.`,
    ],
  },
  {
    id: "companies-credits",
    title: "9. Companies: plans and credits",
    blocks: [
      `Current plans, prices and limits are on our Pricing page. Prices are in Indian rupees, and 18% GST is added when you pay.`,
      [
        "1 credit costs ₹1 before GST. Credits can be used only on GrowthYari. They are not money and can't be cashed in or moved to another company.",
        "The credits for an assessment are taken when the candidate starts it. The number depends on your plan, not on how long the assessment takes.",
        "Free credits are given once to each company.",
        "Credits you buy in a pack last 90 days. Monthly plan credits last until that month ends. Unused credits don't roll over.",
        "If you upgrade in the middle of a month, a new month starts that day, and unused monthly credits from the old plan stay usable until it ends.",
        "If a candidate starts but runs out of time, you get all the credits back if they finished no tasks, and half if they finished 1 to 4 tasks. If they finished 5 or more, you still get a report and no credits are returned.",
      ],
    ],
  },
  {
    id: "companies-billing",
    title: "10. Companies: payment, renewal and cancelling",
    blocks: [
      `Payments are handled by Razorpay. Monthly plans renew automatically every month until you cancel. Your bank may ask you to approve a renewal.`,
      [
        "You can cancel at any time from the Billing page. Your plan stays active until the end of the month you've paid for, and you won't be charged again.",
        "If a renewal payment fails, you keep your plan for 3 days so that you can pay. After that the account moves to the Free plan.",
        "If you move to a smaller plan, the change starts when your paid month ends. Jobs above the new limit are paused, not deleted. Candidates who have already started can finish.",
        "We will tell you by email at least 30 days before a price increase affects your plan. You can cancel before it starts.",
      ],
      `Refunds are explained on our Refunds and Cancellation page.`,
    ],
  },
  {
    id: "companies-custom",
    title: "11. Companies: custom agreements",
    blocks: [`If you have a signed agreement with us and it says something different from these terms, the signed agreement applies to that point.`],
  },
  {
    id: "candidates-assessment",
    title: "12. Candidates: taking an assessment",
    blocks: [
      `Assessments are free for candidates. Never pay anyone for an invitation or a result. If someone asks you to, please tell us.`,
      [
        "Voice tasks are conversations with an AI, not a person. They are recorded, transcribed and scored.",
        "We ask for your agreement before recording starts. Without it, you can't take the assessment.",
        "Finish before the deadline shown to you. If time runs out, only the tasks you finished may be scored.",
        "You need a working microphone and a steady internet connection. If something breaks on our side, tell us and we will try to give you another chance.",
      ],
    ],
  },
  {
    id: "candidates-own-work",
    title: "13. Candidates: do your own work",
    blocks: [
      `The answers must be yours. Don't let someone else take the assessment, use AI or another person to answer for you, or share the tasks with others. If we have good reason to believe this happened, we may cancel the result and tell the company that invited you.`,
    ],
  },
  {
    id: "candidates-sharing",
    title: "14. Candidates: who sees your results",
    blocks: [
      `Your results go to a company only when you agree to share them with that company. You can withdraw this in your settings. The company then loses access in GrowthYari, but we can't undo what it has already seen or decided.`,
      `Your answers and recordings stay yours. You let us store and use them to run the assessment, score it, create your report, and share it with the companies you choose.`,
    ],
  },
  {
    id: "candidates-no-job",
    title: "15. Candidates: no promise of a job",
    blocks: [`Finishing an assessment, or getting a high score, does not guarantee an interview or a job. The company decides. Please ask the company about its decision, the job, the salary and the start date.`],
  },
  {
    id: "our-content",
    title: "16. What belongs to us",
    blocks: [`The GrowthYari name, software, design, tasks, case studies and scoring guides belong to us or our partners. You may use them only as part of using GrowthYari. If you send us ideas or feedback, we may use them without paying you.`],
  },
  {
    id: "availability",
    title: "17. Changes and downtime",
    blocks: [
      `We work to keep GrowthYari running, but we can't promise that it will never stop or have errors. We may improve, change or remove features. If we remove something important that you have paid for, we will tell you first where we can and give a fair refund for the part you can't use.`,
    ],
  },
  {
    id: "ending",
    title: "18. Closing an account",
    blocks: [
      `You can delete your account from your settings. Deleting an account ends its access at once and can't be undone. If you are the only person in a company account, the company, its jobs and its unused credits are deleted too. Cancel any monthly plan first.`,
      `We may pause or close an account that breaks these terms, puts others at risk or isn't paid for. Unless it is urgent or the law stops us, we will tell you why and give you a chance to fix it.`,
      `Rules that need to continue, such as those on candidate information, payment and liability, still apply after an account closes.`,
    ],
  },
  {
    id: "liability",
    title: "19. Our responsibility to each other",
    blocks: [
      `Nothing here limits responsibility for fraud, or for anything the law doesn't allow us to limit.`,
      `Apart from that, we are not responsible for hiring decisions, for lost profit or business, or for losses we couldn't reasonably have expected.`,
      `For companies, the most we will pay for all claims in total is the amount you paid us in the [12] months before the claim. For candidates, who use GrowthYari for free, the most is [₹ amount].`,
      `If a company uses GrowthYari in a way that breaks the law or these terms, and someone makes a claim against us because of it, the company will cover our reasonable costs.`,
      `Neither side is responsible for delays caused by events outside its control, such as natural disasters or major internet or power failures.`,
    ],
  },
  {
    id: "changes",
    title: "20. Changes to these terms",
    blocks: [`We may update these terms. For important changes, we will tell you by email or in the app at least [15] days before they start. If you don't agree, you can close your account before then. The date at the top shows the latest version.`],
  },
  {
    id: "law-and-contact",
    title: "21. Law, complaints and contact",
    blocks: [
      `Please write to us first, and we will try to solve the problem. These terms follow the laws of India. If we can't agree, the courts in [Pune] will decide.`,
      `If part of these terms can't be enforced, the rest still applies.`,
      [
        "Company: [Registered Company Name]",
        "Registered office: [Registered Office Address]",
        "GSTIN: [GSTIN]",
        `Email: ${site.contactEmail}`,
        "Phone: [Official Contact Number]",
        "Grievance officer: [Full Name], [Designation]",
      ],
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      href="/terms"
      intro="The rules for using GrowthYari, in plain words. Some parts are for everyone, some only for companies, and some only for candidates."
      effective="[Effective Date]"
      updated="[Last Updated Date]"
      draft={DRAFT}
      sections={sections}
    />
  );
}
