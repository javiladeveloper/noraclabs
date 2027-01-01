import type { Locale } from "@/dictionaries";

type Localized = Record<Locale, string>;

/**
 * Datos de la EMPRESA — fuente única (2026-12-16).
 *
 * Antes cada sección tenía su número: WhatsApp 986 110 558 en la web, 940 202 780
 * en los datos estructurados y en Google Play. Google mostraba los dos y eso resta
 * confianza. Todo contacto sale de aquí.
 */
export const company = {
  name: "Norac Labs",
  legalName: "NORAC LABS E.I.R.L.",
  ruc: "20616346548",
  email: "noraclabspe@gmail.com",
  /** Teléfono de la empresa (el mismo que figura en Google Play y App Store). */
  phone: "+51 940 202 780",
  /** WhatsApp en formato internacional, solo dígitos (para wa.me). */
  whatsapp: "51986110558",
  whatsappLabel: "+51 986 110 558",
  address: "Cal. José Olaya 110, Urb. Bolognesi, Tacna, Perú",
  city: { es: "Tacna, Perú", en: "Tacna, Peru" } satisfies Localized,
  url: "https://www.noraclabs.com",
  /** Página de empresa en LinkedIn (creada 2026-12-25). El perfil personal del fundador va en /fundador. */
  linkedin: "https://www.linkedin.com/company/noraclabs/",
  socials: {
    linkedin: "https://www.linkedin.com/company/noraclabs/",
    facebook: "https://www.facebook.com/profile.php?id=61592867876468",
    instagram: "https://www.instagram.com/noraclabs/",
    tiktok: "https://www.tiktok.com/@noraclabs",
    youtube: "https://www.youtube.com/@noraclabs",
  },
  serviceCities: ["Tacna", "Lima", "Arequipa", "Trujillo", "Cusco", "Piura", "Chiclayo"],
};

/** Cifras de la empresa: solo lo que se puede sostener. */
export type CompanyMetric = { value: string; label: Localized };

export const companyMetrics: CompanyMetric[] = [
  {
    value: "+80",
    label: { es: "clínicas trabajan con Sania", en: "clinics run on Sania" },
  },
  {
    value: "6",
    label: { es: "productos propios en producción", en: "own products in production" },
  },
  {
    value: "24/7",
    label: { es: "agentes de IA atendiendo WhatsApp", en: "AI agents answering WhatsApp" },
  },
  {
    value: "14+",
    label: { es: "años de experiencia del fundador", en: "years of founder experience" },
  },
];

/** Por qué Norac Labs — los cuatro pilares de la marca. */
export type Pillar = {
  icon: "chat" | "shield" | "clock" | "chart";
  title: Localized;
  body: Localized;
};

export const pillars: Pillar[] = [
  {
    icon: "chat",
    title: { es: "Un agente que atiende tu WhatsApp", en: "An agent that answers your WhatsApp" },
    body: {
      es: "Cada producto trae su agente de IA: responde, agenda y vende por WhatsApp a cualquier hora, y le pasa la conversación a tu equipo cuando hace falta.",
      en: "Every product ships with its own AI agent: it replies, books and sells over WhatsApp around the clock, and hands the conversation to your team when needed.",
    },
  },
  {
    icon: "shield",
    title: { es: "Hecho para el Perú", en: "Built for Peru" },
    body: {
      es: "Pensado para cómo se trabaja y se cobra aquí: WhatsApp, Yape y Plin, boletas y facturas ante SUNAT.",
      en: "Designed for how business works here: WhatsApp, Yape and Plin, and SUNAT receipts and invoices.",
    },
  },
  {
    icon: "clock",
    title: { es: "Una persona de soporte para ti", en: "A support person for you" },
    body: {
      es: "Te asignamos a alguien del equipo que conoce tu negocio. Respondemos rápido y en palabras simples.",
      en: "We assign you someone from the team who knows your business. Fast answers, in plain words.",
    },
  },
  {
    icon: "chart",
    title: { es: "Mejoramos con lo que nos pides", en: "We improve with your feedback" },
    body: {
      es: "Lo que tu equipo necesita lo escuchamos y se convierte en mejoras del producto, sin costo extra.",
      en: "What your team needs, we listen to — and it becomes product improvements at no extra cost.",
    },
  },
];

/** Preguntas frecuentes de la EMPRESA (las de software a medida quedaron atrás). */
export type CompanyFaq = { q: Localized; a: Localized };

export const companyFaqs: CompanyFaq[] = [
  {
    q: { es: "¿Qué hace Norac Labs?", en: "What does Norac Labs do?" },
    a: {
      es: "Somos una empresa peruana de software. Creamos y operamos nuestros propios productos —Sania, FitCore, LeadAI, Wappido, FacNow y StockNow— y también desarrollamos páginas web, tiendas online, apps y software a medida.",
      en: "We're a Peruvian software company. We build and run our own products — Sania, FitCore, LeadAI, Wappido, FacNow and StockNow — and we also build websites, online stores, apps and custom software.",
    },
  },
  {
    q: { es: "¿Cómo funciona el agente de IA en WhatsApp?", en: "How does the WhatsApp AI agent work?" },
    a: {
      es: "Responde a tus clientes con la información de tu negocio, agenda citas o toma pedidos a cualquier hora. Cuando algo necesita a una persona, le pasa la conversación a tu equipo.",
      en: "It answers your customers with your business information and books appointments or takes orders at any hour. When something needs a person, it hands the conversation to your team.",
    },
  },
  {
    q: { es: "¿Necesito saber de tecnología?", en: "Do I need to know tech?" },
    a: {
      es: "No. Te ayudamos a configurar todo y te explicamos en palabras simples. Tu equipo empieza a usarlo desde el primer día.",
      en: "No. We help you set everything up and explain it in plain words. Your team starts using it from day one.",
    },
  },
  {
    q: { es: "¿Qué pasa si tengo un problema?", en: "What if I run into a problem?" },
    a: {
      es: "Te asignamos una persona de soporte que conoce tu negocio. Nos escribes por WhatsApp y te respondemos rápido.",
      en: "We assign you a support person who knows your business. You message us on WhatsApp and we reply fast.",
    },
  },
  {
    q: { es: "¿Hacen software a medida?", en: "Do you build custom software?" },
    a: {
      es: "Sí. Si ninguno de nuestros productos encaja, construimos tu sistema, app o web, con un plan y un presupuesto claros antes de empezar.",
      en: "Yes. If none of our products fits, we build your system, app or website, with a clear plan and budget before we start.",
    },
  },
  {
    q: { es: "¿Emiten comprobante?", en: "Do you issue invoices?" },
    a: {
      es: "Sí. Somos NORAC LABS E.I.R.L., RUC 20616346548, y emitimos boleta o factura electrónica.",
      en: "Yes. We're NORAC LABS E.I.R.L., Tax ID (RUC) 20616346548, and we issue electronic receipts and invoices.",
    },
  },
];
