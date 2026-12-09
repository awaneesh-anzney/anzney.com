import type { MetadataRoute } from "next";

const BASE_URL = "https://www.anzney.com";
const LAST_MODIFIED = new Date("2026-12-09T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.85 },
    { path: "/product", changeFrequency: "weekly", priority: 0.85 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services/web-development", changeFrequency: "monthly", priority: 0.85 },
    { path: "/services/dedicated-developers", changeFrequency: "monthly", priority: 0.85 },
    { path: "/services/devops", changeFrequency: "monthly", priority: 0.85 },
    { path: "/services/digital-marketing", changeFrequency: "monthly", priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path || "/"}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
