import type { Locale } from "@/dictionaries";

type Localized = Record<Locale, string>;

/** Headline metrics — all grounded in the CV. */
export type Metric = {
  value: string;
  label: Localized;
};

export const metrics: Metric[] = [
  {
    value: "14+",
    label: { es: "años construyendo software", en: "years building software" },
  },
  {
    value: "100K+",
    label: {
      es: "documentos procesados con RAG",
      en: "documents processed with RAG",
    },
  },
  {
    value: "-45%",
    label: { es: "en uso de tokens (prompt eng.)", en: "token usage (prompt eng.)" },
  },
  {
    value: "12+",
    label: {
      es: "microservicios serverless desplegados",
      en: "serverless microservices deployed",
    },
  },
];

/** Services — positions Jonathan / Norac Labs as a studio, not just a hire. */
export type Service = {
  icon: "architecture" | "ai" | "cloud" | "data";
  title: Localized;
  body: Localized;
  href?: string;
  linkLabel?: Localized;
};

export const services: Service[] = [
  {
    icon: "ai",
    title: { es: "Chatbots y agentes de IA", en: "Chatbots & AI agents" },
    body: {
      es: "Chatbots y agentes con inteligencia artificial que atienden tu WhatsApp, Instagram y Facebook, y automatizan tareas repetitivas para que tu equipo dedique su tiempo a lo importante.",
      en: "Chatbots and AI agents that answer your WhatsApp, Instagram and Facebook, and automate repetitive tasks so your team can spend time on what matters.",
    },
    href: "/chatbot-para-whatsapp",
    linkLabel: { es: "Ver chatbot para WhatsApp", en: "See WhatsApp chatbot" },
  },
  {
    icon: "cloud",
    title: { es: "Páginas web, tiendas y apps a medida", en: "Custom websites, stores & apps" },
    body: {
      es: "Diseñamos y desarrollamos páginas web pensadas para vender, tiendas online con stock real y aplicaciones móviles Android y iPhone rápidas y fáciles de usar.",
      en: "We design and build conversion-ready websites, inventory-synced online stores and fast Android and iPhone apps.",
    },
    href: "/paginas-web-peru",
    linkLabel: { es: "Ver páginas web en Perú", en: "See websites in Peru" },
  },
  {
    icon: "architecture",
    title: { es: "Sistemas de gestión a medida", en: "Custom management systems" },
    body: {
      es: "Digitalizamos tus procesos: ventas, clientes, inventario o citas en un solo sistema ordenado y accesible desde cualquier lugar.",
      en: "We digitize your processes — sales, clients, inventory or appointments — in one tidy system, accessible from anywhere.",
    },
    href: "/desarrollo-de-software",
    linkLabel: { es: "Ver desarrollo a medida", en: "See custom development" },
  },
  {
    icon: "data",
    title: { es: "Integraciones y automatización", en: "Integrations & automation" },
    body: {
      es: "Conectamos tus herramientas (pagos, WhatsApp, facturación SUNAT) y automatizamos tareas con IA para que tu equipo trabaje con orden.",
      en: "We connect your tools (payments, WhatsApp, SUNAT e-invoicing) and automate workflows with AI so your team runs smoothly.",
    },
    href: "/automatizacion-con-ia",
    linkLabel: { es: "Ver automatización con IA", en: "See AI automation" },
  },
];
