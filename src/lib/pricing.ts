import { appUrl } from "./site";

/**
 * Every price, credit and limit on the Pricing page. Change them here only.
 * Prices are in rupees, before GST. 1 credit = ₹1.
 */
export const gst = "+ 18% GST";

/** The app's sign-up page, opened on "I'm hiring". */
export const signupHref = `${appUrl}/signup?as=employer`;
const contactHref = "/contact";

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const num = (n: number) => n.toLocaleString("en-IN");

const free = { price: 0, credits: 1000, assessments: 4 };
const payg = { perAssessment: 250 };
const pro = { price: 9999, credits: 9999, perAssessment: 200, assessments: 50 };
const premium = { price: 24999, credits: 24999, perAssessment: 160, assessments: 150 };

export type Plan = {
  name: string;
  /** In rupees. Leave out when the price is agreed with the customer. */
  price?: number;
  /** What the price is for, such as "a month". */
  unit: string;
  summary: string;
  points: string[];
  cta: { label: string; href: string };
  popular?: boolean;
};

/** In the order they appear, on the cards and across the table. */
export const plans: Plan[] = [
  {
    name: "Free",
    price: free.price,
    unit: "to start",
    summary: `${num(free.credits)} credits once, about ${free.assessments} assessments.`,
    points: ["1 seat", "1 active job"],
    cta: { label: "Start free", href: signupHref },
  },
  {
    name: "Pay as you go",
    price: payg.perAssessment,
    unit: "per assessment",
    summary: `Each assessment uses ${num(payg.perAssessment)} credits.`,
    points: ["1 seat", "1 active job", "Credits valid for 12 months"],
    cta: { label: "Get started", href: signupHref },
  },
  {
    name: "Pro",
    price: pro.price,
    unit: "a month",
    summary: `${num(pro.credits)} credits a month, about ${pro.assessments} assessments.`,
    points: [`${num(pro.perAssessment)} credits per assessment`, "3 seats", "3 active jobs", "Unused credits roll over for 1 month"],
    cta: { label: "Get started", href: signupHref },
    popular: true,
  },
  {
    name: "Premium",
    price: premium.price,
    unit: "a month",
    summary: `${num(premium.credits)} credits a month, about ${premium.assessments} assessments.`,
    points: [`${num(premium.perAssessment)} credits per assessment`, "10 seats", "Multiple active jobs", "Unused credits roll over for 1 month"],
    cta: { label: "Get started", href: signupHref },
  },
  {
    name: "Custom",
    unit: "Price agreed per hiring drive",
    summary: "We assess every applicant and deliver a ready shortlist, such as the final 50.",
    points: ["Shortlist checked by our team", "Company Round included", "Hiring thesis written with our team", "A dedicated contact"],
    cta: { label: "Talk to us", href: contactHref },
  },
];

/** true is a tick, false is "not included", words are shown as written. */
export type Cell = boolean | string;
/** One value for every plan, or one per plan in the same order as `plans`. */
export type Row = { label: string; cells: Cell | [Cell, Cell, Cell, Cell, Cell] };

export const comparison: Row[] = [
  { label: "Voice role-play assessment and scorecard", cells: true },
  { label: "English, Hindi and Hinglish", cells: true },
  { label: "Case studies", cells: ["1 default", "Any of 5", "Any of 5 industries", "Any of 15, plus 3 written for your product", "As agreed"] },
  { label: "Active hiring theses", cells: ["1 per job", "1", "3", "8", "Written with our team"] },
  { label: "Company Round, per candidate", cells: [false, "100 credits", "75 credits", "50 credits", "Included"] },
  { label: "Your company materials in role-plays", cells: true },
  { label: "Invite links open at once", cells: ["Link only", "5", "10", "Unlimited", "Unlimited"] },
  { label: "Custom invite link duration", cells: ["Up to 7 days", "Up to 7 days", "Up to 30 days", "Up to 90 days", "As agreed"] },
  { label: "Your company name and logo shown to candidates", cells: true },
  { label: "Call recordings kept", cells: ["7 days", "7 days", "30 days", "90 days", "As agreed"] },
  {
    label: "Human review",
    cells: ["A person scores what the AI can’t", "A person scores what the AI can’t", "A person scores what the AI can’t", "A person scores what the AI can’t", "Our team checks the whole shortlist"],
  },
  { label: "Hiring analytics", cells: [false, false, "Basic", "Full", "Full, plus a drive report"] },
  {
    label: "Support",
    cells: [
      "Email, reply in 48 working hours",
      "Priority email 24/7, reply in 24 to 48 working hours",
      "Priority email 24/7, reply in 24 to 48 working hours",
      "Priority email 24/7, reply in 24 to 48 working hours, plus calls in working hours",
      "A dedicated contact",
    ],
  },
];

export const pricingFaqs = [
  { q: "What is a credit?", a: "1 credit = ₹1. Each assessment uses credits at the start. The number depends on your plan." },
  { q: "What do I get free?", a: `${num(free.credits)} credits once, enough for about ${free.assessments} assessments. No card needed.` },
  { q: "What happens to unused credits?", a: "Pay as you go credits last 12 months. Pro and Premium credits roll over for 1 month." },
  { q: "Is GST included?", a: "No, 18% GST is added at checkout. Businesses can claim it as input credit." },
  { q: "What is a Company Round?", a: "An extra round built for your role, charged in credits per candidate." },
  { q: "Can I change plans?", a: "Yes, upgrade or downgrade any time." },
];

export const freeOffer = { title: `Start with ${num(free.credits)} free credits.`, lead: `That is enough for about ${free.assessments} assessments. No card needed.` };
