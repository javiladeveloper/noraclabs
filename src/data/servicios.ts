import type { Locale } from "@/dictionaries";
import type { DesarrolloFaq, DesarrolloServicio } from "@/data/desarrollo";

type Localized = Record<Locale, string>;

/**
 * Una página por servicio (2026-12-25, SEO). La de «desarrollo de software»
 * responde a quien busca una empresa; estas, a quien busca una solución
 * concreta: chatbot para WhatsApp, tienda online, software para su clínica.
 *
 * Reglas del texto:
 * - Solo se afirma lo que ya funciona en un producto de Norac.
 * - Sin precios ni plazos: van en la propuesta de cada proyecto.
 * - Sin nombres de clientes, salvo que hayan dado permiso.
 * - La de clínicas manda a Sania a quien solo necesita el sistema: no debe
 *   competir con saniape.com por «software para clínicas».
 */
export type Servicio = {
  slug: string;
  /** Texto corto para el pie, la miga de pan y los enlaces cruzados. */
  corto: Localized;
  metaTitle: Localized;
  metaDescription: Localized;
  serviceType: Localized;
  h1: Localized;
  intro: Localized;
  whatsappText: Localized;
  /** Señales de que esta página es para quien la lee. */
  paraTiTitulo: Localized;
  paraTi: Localized[];
  incluyeTitulo: Localized;
  incluye: DesarrolloServicio[];
  pruebaTitulo: Localized;
  pruebaTexto: Localized;
  /** Slugs de `projects` que respaldan lo que se ofrece. */
  productos: string[];
  faqs: DesarrolloFaq[];
  cierreTitulo: Localized;
};

export const servicios: Servicio[] = [
  {
    slug: "chatbot-para-whatsapp",
    corto: { es: "Chatbot para WhatsApp", en: "WhatsApp chatbot" },
    metaTitle: {
      es: "Chatbot para WhatsApp con IA en Perú | Norac Labs",
      en: "AI chatbot for WhatsApp in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Creamos chatbots con IA para WhatsApp, Instagram y Facebook: responden a tus clientes, toman pedidos y agendan citas a cualquier hora. Cotiza el tuyo.",
      en: "We build AI chatbots for WhatsApp, Instagram and Facebook that answer customers, take orders and book appointments at any hour. Ask for a quote.",
    },
    serviceType: { es: "Desarrollo de chatbots para WhatsApp", en: "WhatsApp chatbot development" },
    h1: {
      es: "Chatbot para WhatsApp con inteligencia artificial",
      en: "AI chatbot for WhatsApp",
    },
    intro: {
      es: "Tu cliente escribe a las diez de la noche, nadie responde y al día siguiente ya le compró a otro. Creamos un chatbot que contesta en ese momento con la información de tu negocio, toma el pedido o agenda la cita, y le pasa la conversación a tu equipo cuando hace falta una persona.",
      en: "Your customer writes at ten at night, nobody replies, and by morning they've bought elsewhere. We build a chatbot that answers right then using your business information, takes the order or books the appointment, and hands the conversation to your team when a person is needed.",
    },
    whatsappText: {
      es: "Hola, quiero cotizar un chatbot para el WhatsApp de mi negocio.",
      en: "Hi, I'd like a quote for a WhatsApp chatbot for my business.",
    },
    paraTiTitulo: { es: "Te sirve si…", en: "It's for you if…" },
    paraTi: [
      {
        es: "Te escriben más personas de las que alcanzas a responder.",
        en: "More people write to you than you can answer.",
      },
      {
        es: "Contestas las mismas preguntas todos los días: precio, horario, dirección, stock.",
        en: "You answer the same questions every day: price, hours, address, stock.",
      },
      {
        es: "Pagas publicidad que lleva a tu WhatsApp y muchos mensajes se quedan sin respuesta.",
        en: "You pay for ads that lead to your WhatsApp, and many messages go unanswered.",
      },
      {
        es: "Tomas pedidos o citas a mano y a veces se cruzan o se olvidan.",
        en: "You take orders or appointments by hand, and some clash or get forgotten.",
      },
    ],
    incluyeTitulo: { es: "Qué puede hacer tu chatbot", en: "What your chatbot can do" },
    incluye: [
      {
        icon: "ai",
        title: { es: "Responder como parte de tu equipo", en: "Answer like part of your team" },
        body: {
          es: "Entiende lo que escribe la persona aunque lo diga con sus propias palabras, y responde con tus servicios, tus precios y tus horarios. No es un menú de «marca 1, marca 2».",
          en: "It understands what people write in their own words and replies with your services, prices and hours. It isn't a “press 1, press 2” menu.",
        },
      },
      {
        icon: "data",
        title: { es: "Tomar pedidos y revisar el Yape", en: "Take orders and check Yape payments" },
        body: {
          es: "Muestra tu carta o tu catálogo, arma el pedido y lee la captura del pago por Yape o Plin para comprobar los datos antes de avisarte.",
          en: "It shows your menu or catalog, builds the order, and reads the Yape or Plin payment screenshot to check the details before alerting you.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Agendar citas", en: "Book appointments" },
        body: {
          es: "Ofrece los horarios que tienes libres y deja la cita anotada en tu agenda o en Google Calendar.",
          en: "It offers your open time slots and records the appointment in your schedule or in Google Calendar.",
        },
      },
      {
        icon: "architecture",
        title: { es: "Pasarte la conversación", en: "Hand the conversation to you" },
        body: {
          es: "Cuando alguien está listo para comprar o pide hablar con una persona, el chatbot te avisa y tú sigues desde el mismo chat.",
          en: "When someone is ready to buy or asks for a person, the chatbot alerts you and you carry on in the same chat.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Atender Instagram y Facebook", en: "Cover Instagram and Facebook" },
        body: {
          es: "Los mensajes de tus tres canales llegan a una sola bandeja, y tu equipo ve toda la conversación.",
          en: "Messages from all three channels arrive in a single inbox, and your team sees the whole conversation.",
        },
      },
      {
        icon: "data",
        title: { es: "Conectarse a lo que ya usas", en: "Connect to what you already use" },
        body: {
          es: "Puede consultar tu inventario, tu agenda o tu sistema, para no ofrecer algo que ya se acabó.",
          en: "It can check your inventory, schedule or system, so it doesn't offer something that's sold out.",
        },
      },
    ],
    pruebaTitulo: { es: "Ya lo hacemos todos los días", en: "We already do this every day" },
    pruebaTexto: {
      es: "Nuestros agentes atienden el WhatsApp de restaurantes, clínicas y gimnasios. Si uno de estos productos encaja contigo, puedes empezar con él. Si no, hacemos el tuyo.",
      en: "Our agents answer WhatsApp for restaurants, clinics and gyms. If one of these products fits, you can start with it. If not, we build yours.",
    },
    productos: ["leadai", "sania", "fitcore"],
    faqs: [
      {
        q: {
          es: "¿Puedo usar el número de WhatsApp que ya tengo?",
          en: "Can I use my current WhatsApp number?",
        },
        a: {
          es: "En la mayoría de casos, sí. Si usas WhatsApp Business, se puede conectar el mismo número y seguir escribiendo desde tu celular. Antes de empezar revisamos tu caso.",
          en: "In most cases, yes. If you use WhatsApp Business, the same number can be connected and you keep writing from your phone. We check your case before starting.",
        },
      },
      {
        q: { es: "¿Cuánto cuesta un chatbot para WhatsApp?", en: "How much does a WhatsApp chatbot cost?" },
        a: {
          es: "Depende de lo que tenga que hacer: responder preguntas no es lo mismo que tomar pedidos y conectarse a tu inventario. Te damos el presupuesto por escrito antes de empezar. Aparte, Meta cobra algunos tipos de mensajes, y te explicamos cuáles.",
          en: "It depends on what it has to do: answering questions isn't the same as taking orders and connecting to your inventory. You get a written quote before we start. Separately, Meta charges for some message types, and we explain which ones.",
        },
      },
      {
        q: { es: "¿Y si el chatbot no sabe la respuesta?", en: "What if the chatbot doesn't know the answer?" },
        a: {
          es: "Le pasa la conversación a tu equipo. También puedes apagarlo en un chat y responder tú cuando quieras.",
          en: "It hands the conversation to your team. You can also switch it off in any chat and reply yourself.",
        },
      },
      {
        q: { es: "¿Es legal? ¿WhatsApp puede bloquear mi número?", en: "Is it allowed? Can WhatsApp block my number?" },
        a: {
          es: "Usamos la API oficial de WhatsApp, que es la vía que Meta permite para esto. Igual hay que respetar sus reglas, sobre todo no enviar publicidad a personas que no la pidieron. Te ayudamos a cumplirlas.",
          en: "We use the official WhatsApp API, which is the route Meta allows for this. You still have to follow its rules, above all not sending ads to people who didn't ask for them. We help you comply.",
        },
      },
    ],
    cierreTitulo: {
      es: "¿Cuántos mensajes se te quedaron sin responder esta semana?",
      en: "How many messages went unanswered this week?",
    },
  },
  {
    slug: "tienda-online",
    corto: { es: "Tienda online", en: "Online store" },
    metaTitle: {
      es: "Crear tienda online en Perú con stock real | Norac Labs",
      en: "Online store development in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Creamos tu tienda online conectada a tu inventario: catálogo al día, pago con tarjeta, pedidos por WhatsApp y Libro de Reclamaciones. Pide tu presupuesto.",
      en: "We build your online store connected to your inventory: live catalog, card payments, WhatsApp orders and Peru's required complaints book. Ask for a quote.",
    },
    serviceType: { es: "Desarrollo de tiendas online", en: "Online store development" },
    h1: {
      es: "Creamos tu tienda online, conectada a tu inventario",
      en: "Your online store, connected to your inventory",
    },
    intro: {
      es: "Una tienda online que muestra lo que de verdad tienes. Cambias un precio o se acaba un producto en tu sistema, y la web se actualiza sola. Tu cliente paga con tarjeta o coordina por WhatsApp, y tú ves el pedido donde ya llevas tu stock.",
      en: "An online store that shows what you really have. Change a price or run out of a product in your system, and the site updates itself. Customers pay by card or arrange it over WhatsApp, and you see the order where you already track your stock.",
    },
    whatsappText: {
      es: "Hola, quiero cotizar una tienda online para mi negocio.",
      en: "Hi, I'd like a quote for an online store for my business.",
    },
    paraTiTitulo: { es: "Te sirve si…", en: "It's for you if…" },
    paraTi: [
      {
        es: "Vendes por WhatsApp y mandas fotos y precios uno por uno.",
        en: "You sell over WhatsApp, sending photos and prices one by one.",
      },
      {
        es: "Tienes una tienda física y quieres vender también a otras ciudades.",
        en: "You have a physical store and want to sell to other cities too.",
      },
      {
        es: "Ya tuviste una web, pero nadie la actualizaba y mostraba productos agotados.",
        en: "You had a website, but nobody updated it and it showed sold-out products.",
      },
      {
        es: "Quieres que te encuentren en Google con tus propios productos.",
        en: "You want people to find you on Google through your own products.",
      },
    ],
    incluyeTitulo: { es: "Qué incluye tu tienda", en: "What your store includes" },
    incluye: [
      {
        icon: "data",
        title: { es: "Catálogo que se actualiza solo", en: "A catalog that updates itself" },
        body: {
          es: "Productos, fotos, precios y stock salen de tu inventario. Tú decides cuáles se muestran en la web.",
          en: "Products, photos, prices and stock come from your inventory. You decide which ones appear on the site.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Pago con tarjeta", en: "Card payments" },
        body: {
          es: "Tu cliente paga con tarjeta de crédito o débito en el formulario seguro de Culqi, y el dinero va a tu propia cuenta de Culqi. Si prefieres otra forma de cobro, la vemos en la propuesta.",
          en: "Customers pay by credit or debit card on Culqi's secure form, and the money goes to your own Culqi account. If you prefer another payment method, we look at it in the proposal.",
        },
      },
      {
        icon: "ai",
        title: { es: "WhatsApp en cada producto", en: "WhatsApp on every product" },
        body: {
          es: "Quien tiene una duda te escribe desde la ficha, y el mensaje ya dice qué producto está viendo. Si quieres, un agente de IA responde.",
          en: "Anyone with a question writes from the product page, and the message already says which product they're viewing. If you want, an AI agent replies.",
        },
      },
      {
        icon: "architecture",
        title: { es: "Envío o recojo", en: "Delivery or pickup" },
        body: {
          es: "El cliente elige si recoge en tu tienda o lo recibe en casa, y consulta su pedido con un código.",
          en: "Customers choose store pickup or home delivery, and check their order with a code.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Preparada para Google", en: "Ready for Google" },
        body: {
          es: "Cada producto tiene su propia página, con título, foto, precio y disponibilidad en el formato que Google lee.",
          en: "Every product has its own page, with title, photo, price and availability in the format Google reads.",
        },
      },
      {
        icon: "data",
        title: { es: "Lo que pide la ley peruana", en: "What Peruvian law requires" },
        body: {
          es: "Libro de Reclamaciones virtual, términos, política de privacidad y de cambios, con los datos de tu empresa.",
          en: "Online complaints book, terms, and privacy and returns policies, with your company details.",
        },
      },
    ],
    pruebaTitulo: { es: "Con qué se conecta", en: "What it connects to" },
    pruebaTexto: {
      es: "Tu tienda funciona con StockNow, nuestro sistema de inventario, que ya usa una tienda de celulares y tecnología. Y LeadAI puede atender el WhatsApp con ese mismo catálogo. Si ya usas otro sistema, revisamos si se puede conectar.",
      en: "Your store runs on StockNow, our inventory system, already in use at a phone and tech store. LeadAI can answer WhatsApp using that same catalog. If you use another system, we check whether it can be connected.",
    },
    productos: ["stocknow", "leadai", "facnow"],
    faqs: [
      {
        q: { es: "¿Cuánto cuesta crear una tienda online?", en: "How much does an online store cost?" },
        a: {
          es: "Depende de cuántos productos tengas, del diseño y de con qué se conecta. Te damos el presupuesto por escrito antes de empezar. Aparte van el dominio y la comisión que cobra la pasarela por cada venta con tarjeta.",
          en: "It depends on how many products you have, the design and what it connects to. You get a written quote before we start. The domain and the payment gateway's fee per card sale are separate.",
        },
      },
      {
        q: { es: "¿El dominio y la tienda quedan a mi nombre?", en: "Are the domain and store in my name?" },
        a: {
          es: "El dominio va a nombre de tu negocio, y los pagos llegan a tu propia cuenta de la pasarela. Nosotros no tocamos el dinero de tus ventas.",
          en: "The domain is registered to your business, and payments go to your own gateway account. We never handle your sales money.",
        },
      },
      {
        q: { es: "¿Puedo actualizar los productos yo mismo?", en: "Can I update products myself?" },
        a: {
          es: "Sí. Cambias precios, fotos y stock desde tu inventario, en el navegador, y la tienda los toma de ahí.",
          en: "Yes. You change prices, photos and stock from your inventory in the browser, and the store picks them up.",
        },
      },
      {
        q: { es: "¿Necesito tener RUC?", en: "Do I need a RUC (tax ID)?" },
        a: {
          es: "Para cobrar con tarjeta, la pasarela te va a pedir los datos de tu negocio, y para dar boleta o factura necesitas RUC. Si todavía no lo tienes, puedes empezar con los pedidos por WhatsApp.",
          en: "To take cards, the gateway will ask for your business details, and you need a RUC to issue receipts or invoices. If you don't have one yet, you can start with WhatsApp orders.",
        },
      },
    ],
    cierreTitulo: {
      es: "¿Listo para vender también fuera de tu local?",
      en: "Ready to sell beyond your shop?",
    },
  },
  {
    slug: "software-a-medida-para-clinicas",
    corto: { es: "Software a medida para clínicas", en: "Custom software for clinics" },
    metaTitle: {
      es: "Software a medida para clínicas en Perú | Norac Labs",
      en: "Custom software for clinics in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Creamos Sania, el sistema de más de 80 clínicas. Desarrollamos lo que a la tuya le falta: integraciones, páginas web y agentes de IA para tus pacientes.",
      en: "We created Sania, the system more than 80 clinics run on. We also build what your clinic needs beyond it: integrations, websites and AI agents.",
    },
    serviceType: { es: "Desarrollo de software para clínicas", en: "Clinic software development" },
    h1: {
      es: "Software a medida para clínicas",
      en: "Custom software for clinics",
    },
    intro: {
      es: "Creamos Sania, el sistema con el que trabajan más de 80 clínicas, así que conocemos el día a día de una: la agenda que se cruza, la historia en papel, el paciente que no vuelve. Si tu clínica necesita algo que un sistema ya hecho no cubre, lo desarrollamos.",
      en: "We created Sania, the system more than 80 clinics run on, so we know a clinic's daily life: clashing schedules, paper records, the patient who doesn't return. If your clinic needs something an off-the-shelf system doesn't cover, we build it.",
    },
    whatsappText: {
      es: "Hola, quiero cotizar un desarrollo a medida para mi clínica.",
      en: "Hi, I'd like a quote for custom development for my clinic.",
    },
    paraTiTitulo: { es: "Te sirve si…", en: "It's for you if…" },
    paraTi: [
      {
        es: "Ya tienes un sistema y necesitas que se conecte con otro.",
        en: "You already have a system and need it to connect to another one.",
      },
      {
        es: "Tu clínica trabaja de una forma que los sistemas comunes no contemplan.",
        en: "Your clinic works in a way common systems don't allow for.",
      },
      {
        es: "Quieres una web propia, con tu dominio y tu marca.",
        en: "You want your own website, with your domain and brand.",
      },
      {
        es: "Quieres que un agente de IA atienda a tus pacientes por WhatsApp.",
        en: "You want an AI agent to answer your patients on WhatsApp.",
      },
    ],
    incluyeTitulo: { es: "Qué podemos desarrollar", en: "What we can build" },
    incluye: [
      {
        icon: "data",
        title: { es: "Integraciones", en: "Integrations" },
        body: {
          es: "Conectamos tu sistema con facturación electrónica SUNAT, Google Calendar, Mercado Pago o el programa que ya usas, cuando este lo permite.",
          en: "We connect your system to SUNAT e-invoicing, Google Calendar, Mercado Pago or the software you already use, when it allows it.",
        },
      },
      {
        icon: "ai",
        title: { es: "Agente de IA para tus pacientes", en: "An AI agent for your patients" },
        body: {
          es: "Responde por WhatsApp, Instagram y Facebook, agenda citas a cualquier hora y le pasa el chat a recepción cuando hace falta. No da diagnósticos.",
          en: "It replies on WhatsApp, Instagram and Facebook, books appointments at any hour and hands the chat to reception when needed. It doesn't give diagnoses.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Web de tu clínica", en: "Your clinic's website" },
        body: {
          es: "Una página con tu dominio, tus especialidades y tu equipo, donde el paciente puede pedir su cita.",
          en: "A site with your domain, specialties and team, where patients can request an appointment.",
        },
      },
      {
        icon: "architecture",
        title: { es: "Módulos propios", en: "Your own modules" },
        body: {
          es: "Fichas, reportes o flujos de trabajo para tu especialidad o para cómo se organiza tu clínica.",
          en: "Forms, reports or workflows for your specialty or the way your clinic is organized.",
        },
      },
      {
        icon: "data",
        title: { es: "Paso de Excel o papel a un sistema", en: "From Excel or paper to a system" },
        body: {
          es: "Ordenamos la información que ya tienes de tus pacientes para que no empieces de cero.",
          en: "We organize the patient information you already have, so you don't start from zero.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Datos de salud protegidos", en: "Protected health data" },
        body: {
          es: "Cada persona ve solo lo que le corresponde según su rol, y trabajamos teniendo en cuenta la ley peruana de protección de datos personales.",
          en: "Each person sees only what their role allows, and we design with Peru's personal data protection law in mind.",
        },
      },
    ],
    pruebaTitulo: {
      es: "Quizá no necesitas algo a medida",
      en: "You may not need custom software",
    },
    pruebaTexto: {
      es: "Si buscas agenda, historia clínica, recetas, cobros y recordatorios, Sania ya lo tiene y empiezas mucho antes que con un desarrollo desde cero. Pruébala primero. Si te falta algo, conversamos.",
      en: "If you need scheduling, clinical records, prescriptions, payments and reminders, Sania already has them and you'll start far sooner than with a build from scratch. Try it first. If something's missing, let's talk.",
    },
    productos: ["sania"],
    faqs: [
      {
        q: { es: "¿Me conviene Sania o un software a medida?", en: "Should I use Sania or custom software?" },
        a: {
          es: "Para la mayoría de clínicas y consultorios, Sania. Cuesta menos, se usa desde el primer día y sigue mejorando. Lo hecho a medida conviene cuando tienes un proceso muy propio o necesitas conectar varios sistemas.",
          en: "For most clinics and practices, Sania. It costs less, works from day one and keeps improving. Custom work makes sense when you have a very particular process or need to connect several systems.",
        },
      },
      {
        q: { es: "¿Pueden conectarse con el sistema que ya uso?", en: "Can you connect to the system I already use?" },
        a: {
          es: "Si tu sistema permite conexiones, sí. Lo revisamos contigo antes de darte una propuesta, y si no se puede te lo decimos.",
          en: "If your system allows connections, yes. We check with you before making a proposal, and if it can't be done we tell you.",
        },
      },
      {
        q: { es: "¿La historia clínica cumple la norma del MINSA?", en: "Do the clinical records follow Peru's MINSA standard?" },
        a: {
          es: "En Sania, la historia clínica se imprime en el formato de la norma técnica del MINSA. En un desarrollo a medida partimos de esa misma base.",
          en: "In Sania, clinical records print in the format of MINSA's technical standard. Custom projects start from that same base.",
        },
      },
      {
        q: { es: "¿Trabajan con clínicas fuera de Tacna?", en: "Do you work with clinics outside Tacna?" },
        a: {
          es: "Sí, con clínicas de todo el Perú. Nos reunimos por videollamada y coordinamos por WhatsApp.",
          en: "Yes, with clinics all over Peru. We meet by video call and coordinate over WhatsApp.",
        },
      },
    ],
    cierreTitulo: {
      es: "Cuéntanos cómo trabaja tu clínica",
      en: "Tell us how your clinic works",
    },
  },
];

export const servicioPorSlug = (slug: string) => servicios.find((s) => s.slug === slug);

export const serviciosTexto = {
  ctaPrimary: { es: "Pide tu presupuesto por WhatsApp", en: "Ask for a quote on WhatsApp" },
  ctaSecondary: { es: "Ver todo lo que desarrollamos", en: "See everything we build" },
  stepsTitle: { es: "Cómo trabajamos", en: "How we work" },
  faqTitle: { es: "Preguntas frecuentes", en: "FAQ" },
  otrosTitle: { es: "También hacemos", en: "We also build" },
  visitar: { es: "Conocer", en: "Visit" },
  closingBody: {
    es: "Escríbenos por WhatsApp y te respondemos con una propuesta y un presupuesto claros.",
    en: "Message us on WhatsApp and we'll reply with a clear proposal and quote.",
  },
} satisfies Record<string, Localized>;
