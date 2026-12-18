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
  contactEmail: "hello@growthyari.com", // [confirm]
  privacyEmail: "privacy@growthyari.com", // [confirm]
};

/** The product app (dashboard). Override with NEXT_PUBLIC_APP_URL for local dev or staging. */
export const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.growthyari.com").replace(/\/$/, "");
export const loginHref = `${appUrl}/login`;

/** Top-bar copy shown above the navigation on every page. */
export const announcement = "A better way to hire. Discover evidence-based hiring.";

/** Main navigation. Footer columns use the same groups. */
export type NavGroup = { label: string; heading?: string; href?: string; links: { label: string; href: string }[] };
export const navGroups: NavGroup[] = [
  {
    label: "Product",
    heading: "Everything you need to hire on evidence.",
    href: "/product",
    links: [
      { label: "Product Overview", href: "/product" },
      { label: "Hiring Thesis", href: "/product/hiring-thesis" },
      { label: "Custom Assessments", href: "/product/assessments" },
      { label: "Evidence & Evaluations", href: "/product/evidence" },
    ],
  },
  {
    label: "Solutions",
    heading: "Hiring built around your business.",
    href: "/solutions",
    links: [
      { label: "Solutions Overview", href: "/solutions" },
      { label: "D2C Businesses", href: "/solutions/d2c" },
      { label: "Inside Sales", href: "/solutions/inside-sales" },
      { label: "Customer Support", href: "/solutions/customer-support" },
      { label: "BPO & Contact Centres", href: "/solutions/bpo" },
      { label: "Business Development", href: "/solutions/business-development" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Frequently Asked Questions", href: "/#faq" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Book a Demo", href: "/book-demo" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export const tryHref = "/#try";

/** The demo request form. Swap for a calendar link later if needed. */
export const demoHref = "/book-demo";


export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://growthyari.com").replace(/\/$/, "");
