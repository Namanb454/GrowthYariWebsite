/**
 * Every value the content doc marks as [placeholder — confirm before publishing]
 * lives here, so they can be confirmed and changed in one place.
 */
export const site = {
  name: "GrowthYari",
  interviewMinutes: 15, // [confirm]
  setupDays: 2, // [confirm "ready within 2 working days"]
  languages: ["English", "Hindi", "Hinglish"], // [confirm; add regional languages when ready]
  demoMinutes: 20,
  whatsappNumber: "919999999999", // [replace with real business number, digits only]
  whatsappHours: "Mon–Sat, 10am–7pm IST", // [confirm business hours]
  contactEmail: "hello@growthyari.com", // [confirm]
  privacyEmail: "privacy@growthyari.com", // [confirm]
};

/** The product app (dashboard). Override with NEXT_PUBLIC_APP_URL for local dev or staging. */
export const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.growthyari.com").replace(/\/$/, "");
export const loginHref = `${appUrl}/login`;

// The site is one page for now, so the nav jumps to its sections.
export const nav = [
  { label: "How it works", href: "/#how" },
  { label: "Product", href: "/#scorecard" },
  { label: "Who it's for", href: "/#who-for" },
  { label: "Fairness & Privacy", href: "/#fairness" },
  { label: "FAQ", href: "/#faq" },
];

export const tryHref = "/#try";

/** The demo request form. Swap for a calendar link later if needed. */
export const demoHref = "/book-demo";

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  "Hi, I'd like to know more about GrowthYari for hiring [role].",
)}`;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://growthyari.com").replace(/\/$/, "");
