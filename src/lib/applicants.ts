import type { Match } from "@/components/app/parts";
import type { Level } from "./evidence";
import type { Turn } from "./voice";

/** What an applicant did in one task, and what it says about one skill. All of it is a sample. */
export type Proof = {
  match: Match;
  level: Level;
  task: string;
  form: "call" | "video" | "message";
  /** Where this moment starts in the recording, and how long the recording is, in seconds. */
  from: number;
  length: number;
  turns: Turn[];
  /** Which turn is the proof. */
  quote: number;
  why: string;
};
/** Applicants choose what they share, so a skill can have no proof yet. */
export type Missing = { match: "needs"; task: string };
/** Where an applicant stands, in the order of the product's status tiles. */
export type Status = "review" | "shortlisted" | "interview" | "rejected" | "assessing";
/** `job` is a place in `jobs`. Someone still in the assessment has no proof yet. */
export type Applicant = { name: string; city: string; tone: string; job: number; status: Status; proof: (Proof | Missing)[] };

export const jobs = ["Inside sales", "Field sales"];

export const mustHaves = ["Handles objections", "Listens before pitching", "Asks for the sale", "Speaks clearly"];

const price: Turn = { who: 0, text: "₹349 for hair oil? I get coconut oil for ₹120." };
const objection = { task: "Task 4 · Objection handling", form: "call" } as const;
const discovery = { task: "Task 2 · Customer discovery", form: "call" } as const;
const followUp = { task: "Task 7 · Following up", form: "message", from: 0, length: 0, quote: 0 } as const;
const intro = { task: "Task 1 · Introduction", form: "video" } as const;

export const applicants: Applicant[] = [
  {
    name: "Neha K.",
    city: "Pune",
    tone: "pink",
    job: 0,
    status: "review",
    proof: [
      { ...objection, match: "direct", level: "Strong", from: 72, length: 278, quote: 1, turns: [price, { who: 1, text: "That’s fair. How long have you been using coconut oil?" }, { who: 0, text: "Years. And my hair still falls." }], why: "Accepted the worry about price, then asked a question that found the real problem." },
      { ...discovery, match: "direct", level: "Competent", from: 31, length: 312, quote: 1, turns: [{ who: 0, text: "So what is this oil you’re selling?" }, { who: 1, text: "Before I suggest anything, what have you tried so far?" }, { who: 0, text: "Two shampoos. Nothing worked." }], why: "Asked before pitching. Could have gone one question deeper." },
      { ...followUp, match: "transferable", level: "Emerging", turns: [{ who: 1, text: "You asked about hair fall. Is 6\u00a0pm still a good time?" }], why: "Remembered the worry and offered a time, but didn’t ask for the order." },
      { ...intro, match: "direct", level: "Strong", from: 18, length: 84, quote: 0, turns: [{ who: 1, text: "I sold kitchenware door to door in Nashik for two years." }, { who: 1, text: "Most people said no at first. So I learned to ask one more question." }], why: "Clear and steady, with a real example." },
    ],
  },
  {
    name: "Arjun M.",
    city: "Nashik",
    tone: "blue",
    job: 0,
    status: "review",
    proof: [
      { ...objection, match: "direct", level: "Competent", from: 64, length: 261, quote: 1, turns: [price, { who: 1, text: "It does cost more. What matters most to you, the price or less hair fall?" }, { who: 0, text: "Less hair fall, of course." }], why: "Turned a worry about price into a clear choice." },
      { ...discovery, match: "transferable", level: "Emerging", from: 44, length: 301, quote: 1, turns: [{ who: 0, text: "My hair has been falling since March." }, { who: 1, text: "Then you should try our oil. It’s very popular." }, { who: 0, text: "But why would it help me?" }], why: "Heard the problem, but pitched before asking about it." },
      { ...objection, match: "direct", level: "Strong", from: 212, length: 261, quote: 0, turns: [{ who: 1, text: "Shall I send one bottle today, so you can try it for a month?" }, { who: 0, text: "Okay. One bottle." }], why: "Asked plainly, with a small first step." },
      { match: "needs", task: "introduction video" },
    ],
  },
  {
    name: "Sana R.",
    city: "Mumbai",
    tone: "violet",
    job: 0,
    status: "shortlisted",
    proof: [
      { ...objection, match: "direct", level: "Strong", from: 81, length: 294, quote: 1, turns: [price, { who: 1, text: "Fair point. What would you need to see before paying more?" }, { who: 0, text: "Some proof that it works." }], why: "Stayed calm and asked what would change the customer’s mind." },
      { ...discovery, match: "direct", level: "Competent", from: 52, length: 326, quote: 1, turns: [{ who: 0, text: "I just want my hair to stop falling." }, { who: 1, text: "When did it start, and did anything change around then?" }, { who: 0, text: "After I moved to Mumbai, I think." }], why: "Asked a useful question before naming the product." },
      { ...followUp, match: "transferable", level: "Emerging", turns: [{ who: 1, text: "The offer is open till Friday. Let me know if you want it." }], why: "Gave a date, but left the next step to the customer." },
      { ...intro, match: "transferable", level: "Competent", from: 12, length: 77, quote: 0, turns: [{ who: 1, text: "I worked at a phone shop for a year, in Hindi and Marathi." }, { who: 1, text: "On Sundays we had a queue, so I had to explain things quickly." }], why: "Easy to follow, though a little fast." },
    ],
  },
  {
    name: "Vikram T.",
    city: "Pune",
    tone: "orange",
    job: 0,
    status: "review",
    proof: [
      { ...objection, match: "missing", level: "Limited", from: 58, length: 187, quote: 1, turns: [price, { who: 1, text: "Coconut oil does nothing. Ours is the best one." }, { who: 0, text: "My mother has used it for forty years." }], why: "Argued with the customer instead of answering the worry." },
      { match: "needs", task: "customer discovery call" },
      { ...objection, match: "transferable", level: "Emerging", from: 21, length: 187, quote: 0, turns: [{ who: 1, text: "So, will you buy it?" }, { who: 0, text: "You haven’t told me what it does yet." }], why: "Asked for the order, but far too early." },
      { ...intro, match: "missing", level: "Limited", from: 6, length: 39, quote: 0, turns: [{ who: 1, text: "I have done many sales things, here and there." }, { who: 1, text: "I can sell anything to anyone." }], why: "Gave no example, so there was little to go on." },
    ],
  },
  { name: "Priya D.", city: "Nagpur", tone: "amber", job: 1, status: "assessing", proof: [] },
  { name: "Imran S.", city: "Pune", tone: "green", job: 1, status: "assessing", proof: [] },
];
