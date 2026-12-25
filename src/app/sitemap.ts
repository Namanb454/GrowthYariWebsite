import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const paths = [
  "",
  "/how-it-works",
  "/product",
  "/product/hiring-thesis",
  "/product/assessments",
  "/product/evidence",
  "/solutions",
  "/solutions/d2c",
  "/solutions/inside-sales",
  "/solutions/customer-support",
  "/solutions/bpo",
  "/solutions/business-development",
  "/pricing",
  "/about",
  "/contact",
  "/book-demo",
  "/terms",
  "/privacy",
  "/refunds",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));
}
