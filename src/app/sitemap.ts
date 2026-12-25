import type { MetadataRoute } from "next";

const BASE = "https://www.noraclabs.com";
const PAGES = ["", "/desarrollo-de-software", "/fundador"];
const PRIORIDAD: Record<string, number> = {
  "": 1,
  "/desarrollo-de-software": 0.9,
  "/fundador": 0.6,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: `${BASE}/es${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: PRIORIDAD[path],
    alternates: {
      languages: {
        es: `${BASE}/es${path}`,
        en: `${BASE}/en${path}`,
      },
    },
  }));
}
