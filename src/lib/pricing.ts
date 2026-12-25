import { appUrl } from "./site";

/**
 * Every price, credit and limit on the Pricing page. Change them here only.
 * Prices are in rupees, before GST. 1 credit = ₹1.
 */
export const priceNote = "18% GST is added to all prices. 1 credit = ₹1.";

/** The app's sign-up page, opened on "I'm hiring". */
export const signupHref = `${appUrl}/signup?as=employer`;
const contactHref = "/contact";

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const num = (n: number) => n.toLocaleString("en-IN");

/** Given once to every new employer, whichever plan they choose. */
const free = { credits: 1000, perAssessment: 250 };
const payg = { perAssessment: 250, days: 90 };
const pro = { price: 9999, credits: 9999, perAssessment: 200 };
const premium = { price: 24999, credits: 24999, perAssessment: 160 };
const aiRedrafts = 5;

/** The most assessments a plan's credits can pay for. */
const most = (p: { credits: number; perAssessment: number }) => Math.floor(p.credits / p.perAssessment);
const freeCredits = `${num(free.credits)} free credits, once, after you log in`;
const sharedCredits = "Company Rounds use the same credits.";
const monthlyCredits = "Credits last for the month. No rollover";

export type Plan = {
  name: string;
  /** An amount in rupees, or words when there is no fixed price. */
  price: number | string;
  /** What follows the price, such as "a month". */
  unit?: string;
  /** The main thing the plan gives, with an optional line of small text under it. */
  gives: string;
  note?: string;
  points: string[];
  cta: { label: string; href: string };
  popular?: boolean;
};

/** In the order they appear, on the cards and across the table. */
export const plans: Plan[] = [
  {
    name: "Pay as you go",
    price: "No monthly price",
    unit: "Buy credits",
    gives: `${num(payg.perAssessment)} credits per assessment`,
    points: [freeCredits, `Credits valid for ${payg.days} days`, "1 seat", "1 active job"],
    cta: { label: "Get started", href: signupHref },
  },
  {
    name: "Pro",
    price: pro.price,
    unit: "a month",
    gives: `Up to ${most(pro)} assessments a month`,
    note: sharedCredits,
    points: [freeCredits, `${num(pro.credits)} credits a month`, `${num(pro.perAssessment)} credits per assessment`, "3 seats", "3 active jobs", monthlyCredits],
    cta: { label: "Get started", href: signupHref },
    popular: true,
  },
  {
    name: "Premium",
    price: premium.price,
    unit: "a month",
    gives: `Up to ${most(premium)} assessments a month`,
    note: sharedCredits,
    points: [freeCredits, `${num(premium.credits)} credits a month`, `${num(premium.perAssessment)} credits per assessment`, "10 seats", "Multiple active jobs", monthlyCredits],
    cta: { label: "Get started", href: signupHref },
  },
  {
    name: "Custom",
    price: "Price agreed per hiring drive",
    gives: "A ready shortlist, such as the final 50",
    points: [freeCredits, "We assess every applicant", "Shortlist checked by our team", "Company Round included", "Hiring thesis written with our team", "A dedicated contact"],
    cta: { label: "Talk to us", href: contactHref },
  },
];

const redrafts = `Up to ${aiRedrafts} AI redrafts each, unlimited manual edits`;

/** true is a tick, false is "not included", words are shown as written. */
export type Cell = boolean | string;
/** One value for every plan, or one per plan in the same order as `plans`. */
export type Row = { label: string; cells: Cell | [Cell, Cell, Cell, Cell] };

export const comparison: Row[] = [
  { label: `${num(free.credits)} free credits, once, after you log in`, cells: true },
  { label: "Voice role-play assessment and scorecard", cells: true },
  { label: "English, Hindi and Hinglish", cells: true },
  { label: "Case studies", cells: ["Any of 5", "Any of 5 industries", "Any of 15, plus 3 written for your product", "As agreed"] },
  { label: "Active hiring theses", cells: ["1", "3", "8", "Written with our team"] },
  { label: "AI drafting for job descriptions and hiring theses", cells: [redrafts, redrafts, redrafts, "Written with our team"] },
  { label: "Paused jobs", cells: "Pause and create jobs any time. Active jobs count toward your plan limit." },
  { label: "Company Round, per candidate", cells: ["100 credits", "75 credits", "50 credits", "Included"] },
  { label: "Your company materials in role-plays", cells: true },
  { label: "Invite links open at once", cells: ["5", "10", "Unlimited", "Unlimited"] },
  { label: "Custom invite link duration", cells: ["Up to 7 days", "Up to 30 days", "Up to 90 days", "As agreed"] },
  { label: "Your company name and logo shown to candidates", cells: true },
  { label: "Call recordings kept", cells: ["7 days", "30 days", "90 days", "As agreed"] },
  {
    label: "Human review",
    cells: ["A person scores what the AI can’t", "A person scores what the AI can’t", "A person scores what the AI can’t", "Our team checks the whole shortlist"],
  },
  { label: "Hiring analytics", cells: [false, "Basic", "Full", "Full, plus a drive report"] },
  {
    label: "Support",
    cells: [
      "Priority email 24/7, reply in 24 to 48 working hours",
      "Priority email 24/7, reply in 24 to 48 working hours",
      "Priority email 24/7, reply in 24 to 48 working hours, plus calls in working hours",
      "A dedicated contact",
    ],
  },
];

export const pricingFaqs = [
  { q: "What is a credit?", a: "1 credit = ₹1. Each assessment uses credits at the start. The number depends on your plan." },
  {
    q: "Does a longer assessment use more credits?",
    a: `No. Each assessment uses a fixed number of credits for your plan, charged when it starts: ${payg.perAssessment} on Pay as you go, ${pro.perAssessment} on Pro, ${premium.perAssessment} on Premium.`,
  },
  { q: "What do I get free?", a: `${num(free.credits)} credits, once, after you log in as an employer. Each assessment on your free credits uses ${free.perAssessment}, so they cover up to ${most(free)} assessments. No card needed.` },
  { q: "What happens to unused credits?", a: `Pay as you go credits last ${payg.days} days. Pro and Premium credits last for the month. Unused credits don’t roll over.` },
  { q: "Is GST included?", a: "No, 18% GST is added at checkout. Businesses can claim it as input credit." },
  { q: "What is a Company Round?", a: "An extra round built for your role, charged in credits per candidate." },
  { q: "Can I redraft a job description with AI?", a: `Yes, up to ${aiRedrafts} AI redrafts per job description and per hiring thesis. You can always edit by hand.` },
  { q: "Can I change plans?", a: "Yes, upgrade or downgrade any time." },
];

/** `short` and `how` sit above the plans, `title` and `lead` close the page. */
export const freeOffer = {
  short: `Get ${num(free.credits)} free credits when you log in.`,
  how: `Every new employer gets them once, on any plan. Each assessment uses ${free.perAssessment} credits, so that is up to ${most(free)} assessments.`,
  title: `Start with ${num(free.credits)} free credits.`,
  lead: `That is enough for up to ${most(free)} assessments. No card needed.`,
};
