import type { MetadataRoute } from "next";

const BASE = "https://www.noraclabs.com";
const PAGES = ["", "/fundador"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: `${BASE}/es${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
    alternates: {
      languages: {
        es: `${BASE}/es${path}`,
        en: `${BASE}/en${path}`,
      },
    },
  }));
}
