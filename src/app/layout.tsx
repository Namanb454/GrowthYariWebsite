import type { Metadata, Viewport } from "next";
import { Doto, Geist, Inter, Inter_Tight, Noto_Sans_Devanagari } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
/* The product's own typeface. Only used inside pictures of the product. */
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
/* The product's dotted numbers. */
const doto = Doto({ subsets: ["latin"], weight: "800", variable: "--font-doto", display: "swap", preload: false });
/* Hindi lines in the sample calls. */
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap", preload: false });

const title = "GrowthYari — Evidence-Based Hiring Platform";
const description =
  "GrowthYari builds evidence of what each sales and support applicant can do, from customer calls to emails, and shares it with your hiring team before the interview.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  twitter: { card: "summary_large_image" },
  keywords: [
    "evidence-based hiring",
    "skills evidence for sales hiring",
    "AI interview for sales hiring",
    "voice AI interview India",
    "BPO hiring assessment",
    "telesales applicant screening",
    "customer support hiring test",
    "Hinglish AI interviewer",
  ],
  openGraph: { title, description, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#150c1b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${geist.variable} ${doto.variable} ${devanagari.variable}`}>
      <body>{children}</body>
    </html>
  );
}
