import type { Locale } from "@/dictionaries";

type Localized = Record<Locale, string>;

/**
 * Página «Desarrollo de software a medida» (2026-12-25, SEO): la URL que
 * Google posiciona cuando buscan una empresa que desarrolle software en Perú
 * o en Tacna. La home vende los productos; esta vende el servicio.
 *
 * Todo lo que se afirma aquí está construido y en producción en algún
 * producto de Norac (Sania, LeadAI, FitCore, FacNow, StockNow, la tienda de
 * Cyma Cel). Nada de precios ni plazos: el presupuesto se da por proyecto.
 */

export const desarrolloMeta = {
  title: {
    es: "Desarrollo de software a medida en Perú | Norac Labs",
    en: "Custom software development in Peru | Norac Labs",
  } satisfies Localized,
  description: {
    es: "Empresa de desarrollo de software en Tacna, Perú: software a medida, páginas web, apps, chatbots para WhatsApp y agentes de IA. Pide tu presupuesto.",
    en: "Software development company in Tacna, Peru: custom software, websites, apps, WhatsApp chatbots and AI agents. Ask for a quote.",
  } satisfies Localized,
};

export const desarrolloTexto = {
  breadcrumb: { es: "Desarrollo de software", en: "Software development" },
  eyebrow: {
    es: "NORAC LABS E.I.R.L. · Tacna, Perú",
    en: "NORAC LABS E.I.R.L. · Tacna, Peru",
  },
  h1: {
    es: "Desarrollo de software a medida en Perú",
    en: "Custom software development in Peru",
  },
  intro: {
    es: "Somos una empresa de desarrollo de software con sede en Tacna. Construimos sistemas, aplicaciones y agentes de IA para negocios de todo el Perú, y los mantenemos funcionando después del lanzamiento. No te vendemos teoría: el mismo equipo que hace tu proyecto opera nuestros propios productos todos los días.",
    en: "We're a software development company based in Tacna, Peru. We build systems, apps and AI agents for businesses across the country, and keep them running after launch. The same team that builds your project runs our own products every day.",
  },
  ctaPrimary: { es: "Pide tu presupuesto por WhatsApp", en: "Ask for a quote on WhatsApp" },
  ctaSecondary: { es: "Escríbenos por el formulario", en: "Use the contact form" },
  whatsappText: {
    es: "Hola, quiero cotizar un software a medida para mi negocio.",
    en: "Hi, I'd like a quote for custom software for my business.",
  },
  servicesTitle: { es: "Qué desarrollamos", en: "What we build" },
  servicesSubtitle: {
    es: "Lo que tu negocio necesita, hecho para cómo trabajas",
    en: "What your business needs, built around how you work",
  },
  proofTitle: { es: "Lo que ya construimos", en: "What we've already built" },
  proofSubtitle: {
    es: "Nuestros propios productos son la prueba",
    en: "Our own products are the proof",
  },
  proofBody: {
    es: "Antes de hacer el tuyo, construimos los nuestros. Estos sistemas los usan negocios reales todos los días, y con la misma experiencia hacemos tu proyecto.",
    en: "Before building yours, we built our own. Real businesses use these systems every day, and we bring the same experience to your project.",
  },
  stackTitle: { es: "Con qué lo construimos", en: "What we build with" },
  stackBody: {
    es: "Tecnología actual y probada en producción. Si ya tienes un sistema, nos conectamos a él.",
    en: "Modern technology, proven in production. If you already have a system, we connect to it.",
  },
  stepsTitle: { es: "Cómo trabajamos", en: "How we work" },
  faqTitle: { es: "Preguntas frecuentes", en: "FAQ" },
  faqSubtitle: {
    es: "Lo que suelen preguntarnos antes de empezar",
    en: "What people usually ask before starting",
  },
  closingTitle: {
    es: "¿Tienes una idea o un proceso que quieres ordenar?",
    en: "Got an idea or a process you want to sort out?",
  },
  closingBody: {
    es: "Cuéntanos qué necesitas y te respondemos con una propuesta y un presupuesto claros.",
    en: "Tell us what you need and we'll reply with a clear proposal and quote.",
  },
};

export type DesarrolloServicio = {
  icon: "architecture" | "ai" | "cloud" | "data";
  title: Localized;
  body: Localized;
  /** Página propia del servicio (slug de `data/servicios.ts`), si la tiene. */
  pagina?: string;
};

/** Lo que hacemos, dicho en corto y a la vista (pedido de Jonathan, 2026-12-25). */
export const desarrolloQueHacemos: Localized[] = [
  { es: "Software a medida", en: "Custom software" },
  { es: "Páginas web", en: "Websites" },
  { es: "Tiendas online", en: "Online stores" },
  { es: "Apps Android y iPhone", en: "Android & iPhone apps" },
  { es: "Chatbots para WhatsApp", en: "WhatsApp chatbots" },
  { es: "Agentes de IA", en: "AI agents" },
  { es: "Automatización de procesos", en: "Process automation" },
  { es: "Integraciones SUNAT, Yape y pagos", en: "SUNAT, Yape & payment integrations" },
  { es: "Mantenimiento y soporte", en: "Maintenance & support" },
];

export const desarrolloServicios: DesarrolloServicio[] = [
  {
    icon: "cloud",
    pagina: "paginas-web-peru",
    title: { es: "Páginas web profesionales para negocios", en: "Professional business websites" },
    body: {
      es: "Páginas web comerciales rápidas, pensadas para posicionarse en Google y convertir visitas en conversaciones directas por WhatsApp, desde cualquier ciudad del Perú.",
      en: "Fast commercial websites built to rank on Google and turn visitors into direct WhatsApp conversations across Peru.",
    },
  },
  {
    icon: "cloud",
    pagina: "tienda-online",
    title: { es: "Tiendas online conectadas a tu stock", en: "Online stores connected to your stock" },
    body: {
      es: "Tiendas online conectadas a tu inventario para que lo que se vende en la web descuente el stock real, con pagos con tarjeta, WhatsApp y Libro de Reclamaciones.",
      en: "Online stores connected to your inventory so web sales update your real stock, with card payments, WhatsApp and Peru's required complaints book.",
    },
  },
  {
    icon: "architecture",
    title: { es: "Software a medida y sistemas de gestión", en: "Custom software and management systems" },
    body: {
      es: "Ventas, clientes, inventario, citas, cobros y reportes en un solo sistema hecho para cómo trabaja tu negocio, que se usa desde el navegador, con usuarios y permisos para cada persona de tu equipo.",
      en: "Sales, customers, inventory, appointments, payments and reports in one system built around how your business works, used from the browser, with users and permissions for each person on your team.",
    },
  },
  {
    icon: "cloud",
    pagina: "desarrollo-de-apps",
    title: { es: "Apps para Android y iPhone", en: "Android and iPhone apps" },
    body: {
      es: "Aplicaciones móviles para tu equipo o tus clientes, publicadas en Google Play y en la App Store, con avisos al celular.",
      en: "Mobile apps for your team or your customers, published on Google Play and the App Store, with push notifications.",
    },
  },
  {
    icon: "ai",
    pagina: "chatbot-para-whatsapp",
    title: { es: "Chatbots para WhatsApp, Instagram y Facebook", en: "Chatbots for WhatsApp, Instagram and Facebook" },
    body: {
      es: "Un chatbot que atiende a tus clientes a cualquier hora: responde lo que preguntan, muestra tu catálogo o tu carta, toma pedidos y agenda citas, y le pasa la conversación a una persona cuando hace falta.",
      en: "A chatbot that serves your customers around the clock: answers questions, shows your catalog or menu, takes orders and books appointments, and hands off to a person when needed.",
    },
  },
  {
    icon: "ai",
    pagina: "automatizacion-con-ia",
    title: { es: "Agentes de IA y automatización", en: "AI agents and automation" },
    body: {
      es: "Agentes con inteligencia artificial que entienden lo que escribe tu cliente y usan la información de tu negocio para vender y atender. También automatizamos tareas del día a día, como leer comprobantes de Yape o clasificar a los interesados.",
      en: "AI agents that understand what your customer writes and use your business information to sell and serve. We also automate everyday tasks, like reading Yape receipts or qualifying leads.",
    },
  },
  {
    icon: "data",
    title: { es: "Integraciones para el Perú", en: "Integrations for Peru" },
    body: {
      es: "Boletas y facturas electrónicas ante SUNAT, cobros con Yape, Plin, Culqi o Mercado Pago, y conexión con Google Calendar o con el sistema que ya usas.",
      en: "Electronic receipts and invoices with SUNAT, payments via Yape, Plin, Culqi or Mercado Pago, and connections to Google Calendar or the system you already use.",
    },
  },
];

export const desarrolloStack: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python · FastAPI",
  "Kotlin Multiplatform",
  "Android",
  "iOS",
  "PostgreSQL",
  "WhatsApp Business API",
  "IA generativa",
  "SUNAT",
];

export type DesarrolloFaq = { q: Localized; a: Localized };

export const desarrolloFaqs: DesarrolloFaq[] = [
  {
    q: {
      es: "¿Cuánto cuesta desarrollar un software a medida?",
      en: "How much does custom software cost?",
    },
    a: {
      es: "Depende de lo que necesites. Primero entendemos tu negocio y te damos una propuesta con el alcance, el plan y el presupuesto por escrito, antes de empezar. Así sabes cuánto vas a invertir desde el primer día.",
      en: "It depends on what you need. We first understand your business and give you a written proposal with scope, plan and budget before starting, so you know the investment from day one.",
    },
  },
  {
    q: {
      es: "¿Cuánto tiempo toma hacer un sistema o una app?",
      en: "How long does a system or app take?",
    },
    a: {
      es: "Te damos un plan con fechas en la propuesta. Mientras construimos te mostramos avances, para que lo pruebes y lo ajustemos antes de terminar.",
      en: "The proposal includes a plan with dates. While we build, we show you progress so you can try it and we can adjust before finishing.",
    },
  },
  {
    q: {
      es: "¿Trabajan solo con negocios de Tacna?",
      en: "Do you only work with businesses in Tacna?",
    },
    a: {
      es: "No. Estamos en Tacna y trabajamos con negocios de todo el Perú: nos reunimos por videollamada y coordinamos por WhatsApp.",
      en: "No. We're based in Tacna and work with businesses all over Peru: we meet by video call and coordinate over WhatsApp.",
    },
  },
  {
    q: {
      es: "¿Pueden conectar el software con SUNAT, Yape o mi sistema actual?",
      en: "Can you connect the software to SUNAT, Yape or my current system?",
    },
    a: {
      es: "Sí. Ya emitimos boletas y facturas ante SUNAT, cobramos con Yape, Plin, Culqi y Mercado Pago, y nos conectamos a otros sistemas cuando tienen cómo hacerlo.",
      en: "Yes. We already issue SUNAT receipts and invoices, take payments via Yape, Plin, Culqi and Mercado Pago, and connect to other systems when they allow it.",
    },
  },
  {
    q: {
      es: "¿Qué pasa después de que el sistema está listo?",
      en: "What happens after the system is ready?",
    },
    a: {
      es: "Seguimos contigo. Te asignamos una persona del equipo que conoce tu negocio, corregimos lo que haga falta y lo seguimos mejorando con lo que tu equipo pida.",
      en: "We stay with you. A team member who knows your business is assigned to you, we fix what's needed and keep improving it based on your team's requests.",
    },
  },
  {
    q: { es: "¿Emiten factura?", en: "Do you issue invoices?" },
    a: {
      es: "Sí. Somos NORAC LABS E.I.R.L., RUC 20616346548, y emitimos boleta o factura electrónica.",
      en: "Yes. We're NORAC LABS E.I.R.L., RUC 20616346548, and we issue electronic receipts or invoices.",
    },
  },
];
