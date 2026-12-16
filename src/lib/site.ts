/**
 * Every value still marked [confirm] lives here, so it can be checked and changed in one place.
 */
export const site = {
  name: "GrowthYari",
  assessmentMinutes: 56, // [confirm] sum of the 8-task outline in the app (frontend/src/config/assessment.ts)
  languages: ["English", "Hindi", "Hinglish"],
  demoMinutes: 20,
  whatsappNumber: "919999999999", // [replace with real business number, digits only]
  whatsappHours: "Mon–Sat, 10am–7pm IST", // [confirm business hours]
  contactEmail: "hello@growthyari.com", // [confirm]
  privacyEmail: "privacy@growthyari.com", // [confirm]
};

/** Public address of this site, for links in previews, the sitemap and robots. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://growthyari.com").replace(/\/$/, "");

/** The product app (dashboard). Override with NEXT_PUBLIC_APP_URL for local dev or staging. */
export const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.growthyari.com").replace(/\/$/, "");
export const loginHref = `${appUrl}/login`;
export const privacyHref = `${appUrl}/legal/privacy`;
export const termsHref = `${appUrl}/legal/terms`;

// One page for now: the nav jumps to its sections.
export const nav = [
  { label: "How it works", href: "/#how" },
  { label: "The assessment", href: "/#day" },
  { label: "Hear a session", href: "/#try" },
  { label: "For candidates", href: "/#fair" },
  { label: "FAQ", href: "/#faq" },
];

/** In-page target for every "Book a demo" button: the closing section. */
export const bookHref = "/#book";

export const demoHref = `mailto:${site.contactEmail}?subject=${encodeURIComponent("GrowthYari demo")}&body=${encodeURIComponent(
  "Hi, I'd like a demo of GrowthYari for our sales hiring.",
)}`;

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  "Hi, I'd like to know more about GrowthYari for our sales hiring.",
)}`;

/** The 8 tasks, mirrored from the app's CORE_TASK_OUTLINE. */
export const tasks = [
  { n: 1, name: "Personal introduction", format: "Short video", minutes: 4, kind: "video" },
  { n: 2, name: "Customer discovery", format: "Live AI customer call", minutes: 8, kind: "call" },
  { n: 3, name: "Product communication", format: "Voice pitch", minutes: 6, kind: "voice" },
  { n: 4, name: "Objection handling", format: "Live AI customer call", minutes: 8, kind: "call" },
  { n: 5, name: "Problem diagnosis", format: "Live AI customer call", minutes: 8, kind: "call" },
  { n: 6, name: "Written communication", format: "Email and spoken explanation", minutes: 9, kind: "written" },
  { n: 7, name: "Digital prospecting", format: "Missed-call message and follow-up plan", minutes: 8, kind: "written" },
  { n: 8, name: "Feedback and revision", format: "Revise your email", minutes: 5, kind: "revision" },
] as const;
