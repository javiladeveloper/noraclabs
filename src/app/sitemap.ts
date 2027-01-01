import type { MetadataRoute } from "next";
import { servicios } from "@/data/servicios";
import { locales } from "@/dictionaries";

const BASE = "https://www.noraclabs.com";
const LAST_MODIFIED = "2027-01-01";
const SERVICIOS = servicios.map((s) => `/${s.slug}`);
const PAGES = ["", "/desarrollo-de-software", ...SERVICIOS, "/disenos", "/calculadora", "/referidos", "/fundador"];
const PRIORIDAD: Record<string, number> = {
  "": 1,
  "/desarrollo-de-software": 0.9,
  "/paginas-web-peru": 0.9,
  "/chatbot-para-whatsapp": 0.85,
  "/tienda-online": 0.85,
  "/automatizacion-con-ia": 0.85,
  "/desarrollo-de-apps": 0.8,
  "/software-a-medida-para-clinicas": 0.8,
  "/software-para-restaurantes": 0.85,
  "/software-para-gimnasios": 0.85,
  "/software-para-ferreterias-e-inventario": 0.85,
  "/paginas-web-lima-y-arequipa": 0.9,
  "/disenos": 0.8,
  "/calculadora": 0.85,
  "/referidos": 0.85,
  "/fundador": 0.6,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) => {
    const alternates = {
      languages: {
        es: `${BASE}/es${path}`,
        en: `${BASE}/en${path}`,
        "x-default": `${BASE}/es${path}`,
      },
    };
    return locales.map((lang) => ({
      url: `${BASE}/${lang}${path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: lang === "es" ? (PRIORIDAD[path] ?? 0.8) : Math.max(0.4, (PRIORIDAD[path] ?? 0.8) - 0.1),
      alternates,
    }));
  });
}
