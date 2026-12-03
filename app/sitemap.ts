import { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { cities, services } from "@/data/dishwashing";
import { contentPages } from "@/data/contentPages";

export const dynamic = "force-static";

const LAST_UPDATED = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://getinfinitybox.com";

  const priority: Record<string, number> = { "": 1 };
  for (const s of services) priority[`/${s.slug}`] = 0.9;
  for (const c of cities) priority[`/dishwashing/${c.slug}`] = 0.9;
  priority["/faq"] = 0.9;
  priority["/offsite-dishwashing"] = 0.9;
  priority["/onsite-dishwashing"] = 0.9;
  priority["/in-house-vs-outsourced-dishwashing"] = 0.9;
  priority["/what-we-do/hygiene-solutions"] = 0.9;

  const routes = [
    "",
    ...services.map((s) => `/${s.slug}`),
    "/offsite-dishwashing",
    "/onsite-dishwashing",
    "/dishwashing",
    ...cities.map((c) => `/dishwashing/${c.slug}`),
    "/faq",
    "/in-house-vs-outsourced-dishwashing",
    "/what-we-do",
    "/what-we-do/hygiene-solutions",
    "/who-we-serve",
    "/who-we-serve/hospitality",
    "/who-we-serve/corporates",
    "/who-we-serve/healthcare",
    "/who-we-serve/education",
    "/who-we-serve/industrial",
    ...contentPages.filter((p) => p.kind === "audience").map((p) => p.path),
    "/about-us",
    "/about-us/philosophy",
    "/sustainability",
    "/hygiene",
    "/about-us/leadership",
    "/about-us/careers",
    "/insights/blogs",
    ...contentPages.filter((p) => p.kind === "blog").map((p) => p.path),
    "/insights/case-studies",
    ...caseStudies.map((c) => `/insights/case-studies/${c.slug}`),
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_UPDATED,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: priority[route] ?? 0.7,
  }));
}
