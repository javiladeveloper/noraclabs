import type { MetadataRoute } from "next";
import { servicios } from "@/data/servicios";

const BASE = "https://www.noraclabs.com";
const SERVICIOS = servicios.map((s) => `/${s.slug}`);
const PAGES = ["", "/desarrollo-de-software", ...SERVICIOS, "/fundador"];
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
    priority: PRIORIDAD[path] ?? 0.8,
    alternates: {
      languages: {
        es: `${BASE}/es${path}`,
        en: `${BASE}/en${path}`,
      },
    },
  }));
}
