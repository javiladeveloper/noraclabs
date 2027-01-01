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
  {
    slug: "paginas-web-peru",
    corto: { es: "Páginas web en Perú", en: "Websites in Peru" },
    metaTitle: {
      es: "Diseño de páginas web en Perú para negocios | Norac Labs",
      en: "Business website design in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Diseñamos páginas web rápidas y optimizadas para Google en Perú: pensadas para generar clientes por WhatsApp en Tacna, Lima, Arequipa y todo el país.",
      en: "We design fast, Google-optimized business websites in Peru built to turn visitors into WhatsApp leads across Tacna, Lima, Arequipa and nationwide.",
    },
    serviceType: { es: "Diseño y desarrollo de páginas web", en: "Website design and development" },
    h1: {
      es: "Diseño de páginas web en Perú pensadas para vender",
      en: "Business websites in Peru built to convert",
    },
    intro: {
      es: "Una página lenta o genérica hace que tus clientes cierren la pestaña antes de escribirte. Diseñamos sitios web rápidos, con tu propia marca, preparados para aparecer en Google y con botón directo a tu WhatsApp para que cada visita se convierta en una conversación real.",
      en: "A slow or generic site makes visitors close the tab before messaging you. We build fast, branded websites structured to rank on Google and wired straight to your WhatsApp so every visit turns into a real conversation.",
    },
    whatsappText: {
      es: "Hola, quiero cotizar una página web profesional para mi negocio.",
      en: "Hi, I'd like a quote for a professional business website.",
    },
    paraTiTitulo: { es: "Te sirve si…", en: "It's for you if…" },
    paraTi: [
      {
        es: "Solo dependes de redes sociales y quieres que te encuentren cuando te buscan en Google.",
        en: "You rely only on social media and want customers to find you when they search on Google.",
      },
      {
        es: "Tu página actual se ve antigua, tarda en cargar en celular o no trae mensajes nuevos.",
        en: "Your current site looks outdated, loads slowly on mobile or doesn't bring in new leads.",
      },
      {
        es: "Inviertes en anuncios de Facebook, Instagram o Google y necesitas una página que cierre la venta.",
        en: "You invest in Facebook, Instagram or Google ads and need a landing page that converts.",
      },
      {
        es: "Quieres transmitir seriedad frente a empresas, pacientes o clientes de otras ciudades del Perú.",
        en: "You want to project credibility with businesses, patients or clients across Peru.",
      },
    ],
    incluyeTitulo: { es: "Qué incluye tu página web", en: "What your website includes" },
    incluye: [
      {
        icon: "cloud",
        title: { es: "Diseño comercial a medida", en: "Commercial custom design" },
        body: {
          es: "Sin plantillas pesadas ni textos de relleno: diseñamos tu web alrededor de lo que vendes y de cómo decide tu cliente en celular y computadora.",
          en: "No bloated templates or filler copy: we design around what you sell and how your customers decide on mobile and desktop.",
        },
      },
      {
        icon: "architecture",
        title: { es: "Velocidad y SEO desde el día uno", en: "Speed and SEO from day one" },
        body: {
          es: "Estructura técnica limpia, títulos, descripciones, mapa del sitio y datos estructurados para que Google indexe bien tus servicios y tu ciudad.",
          en: "Clean technical architecture, metadata, sitemap and structured data so Google properly indexes your services and location.",
        },
      },
      {
        icon: "ai",
        title: { es: "Conversión directa a WhatsApp", en: "Direct WhatsApp conversion" },
        body: {
          es: "Botones claros en cada sección con mensajes prellenados por servicio, y opción de conectar un agente de IA que responda 24/7.",
          en: "Clear buttons in every section with pre-filled messages per service, plus the option to connect a 24/7 AI agent.",
        },
      },
      {
        icon: "data",
        title: { es: "Formularios, mapa y analítica", en: "Forms, maps and analytics" },
        body: {
          es: "Formulario de cotización directo a tu correo o WhatsApp, enlaces a tus redes y medición lista para campañas de Meta Ads o Google Ads.",
          en: "Quote forms routed to your email or WhatsApp, social links and tracking ready for Meta Ads or Google Ads campaigns.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Tu dominio, SSL y respaldo", en: "Your domain, SSL and reliability" },
        body: {
          es: "Certificado de seguridad HTTPS, dominio a nombre de tu empresa y alojamiento rápido para que tu web esté siempre disponible.",
          en: "HTTPS security certificate, domain registered to your company and fast hosting so your site stays online.",
        },
      },
      {
        icon: "data",
        title: { es: "Lista para crecer contigo", en: "Built to grow with you" },
        body: {
          es: "Si luego necesitas catálogo conectado a stock, pagos con tarjeta, reservas o facturación SUNAT, tu web puede conectarse sin empezar de cero.",
          en: "If you later need live stock, card checkout, bookings or SUNAT e-invoicing, your site expands without starting from scratch.",
        },
      },
    ],
    pruebaTitulo: { es: "Hecha por el mismo equipo de nuestros productos", en: "Built by the team behind our own products" },
    pruebaTexto: {
      es: "Todos los productos de Norac Labs operan en la web con miles de visitas y usuarios reales en el Perú. Aplicamos esa misma ingeniería y cuidado visual a la página de tu negocio.",
      en: "Every Norac Labs product runs on the web for real users across Peru. We bring that exact same engineering and design discipline to your business website.",
    },
    productos: ["leadai", "stocknow", "wappido"],
    faqs: [
      {
        q: { es: "¿Atienden solo en Tacna o en todo el Perú?", en: "Do you work only in Tacna or across Peru?" },
        a: {
          es: "Atendemos a empresas y negocios de todo el Perú —Tacna, Lima, Arequipa, Trujillo, Cusco y cualquier ciudad— coordinando por WhatsApp y videollamada.",
          en: "We work with businesses across all of Peru — Tacna, Lima, Arequipa, Trujillo, Cusco and beyond — coordinating via WhatsApp and video call.",
        },
      },
      {
        q: { es: "¿Mi página aparecerá en Google?", en: "Will my website show up on Google?" },
        a: {
          es: "La entregamos con SEO técnico completo (estructura de encabezados, metas, sitemap, velocidad móvil y datos estructurados) para que Google pueda indexarla y posicionarla correctamente.",
          en: "We deliver complete technical SEO (heading hierarchy, metadata, sitemap, mobile speed and structured data) so Google can properly crawl and rank it.",
        },
      },
      {
        q: { es: "¿El dominio queda a nombre de mi empresa?", en: "Is the domain registered to my company?" },
        a: {
          es: "Sí. El dominio y el contenido pertenecen a tu negocio, y te explicamos desde el inicio qué incluye el alojamiento, el mantenimiento y las renovaciones anuales.",
          en: "Yes. Both the domain and content belong to your business, and we explain hosting, maintenance and annual renewals clearly from the start.",
        },
      },
      {
        q: { es: "¿Puedo empezar con una web y luego agregar tienda o bot de IA?", en: "Can I start with a website and add a store or AI bot later?" },
        a: {
          es: "Sí. Construimos con tecnología moderna (Next.js) para que puedas sumar catálogo conectado a StockNow, pagos o un agente de IA en WhatsApp cuando tu negocio lo pida.",
          en: "Yes. We build on modern Next.js architecture so you can add a StockNow-connected catalog, payments or a WhatsApp AI agent whenever you're ready.",
        },
      },
    ],
    cierreTitulo: {
      es: "Hagamos que tu página web trabaje por tus ventas",
      en: "Let's put your website to work bringing in clients",
    },
  },
  {
    slug: "desarrollo-de-apps",
    corto: { es: "Apps Android y iPhone", en: "Android & iPhone apps" },
    metaTitle: {
      es: "Desarrollo de apps Android y iPhone en Perú | Norac Labs",
      en: "Android and iPhone app development in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Desarrollamos aplicaciones móviles para Android y iOS en Perú, publicadas en Google Play y App Store, conectadas a tu sistema y a tus pagos.",
      en: "We build mobile apps for Android and iOS in Peru, published on Google Play and the App Store, connected to your backend and payments.",
    },
    serviceType: { es: "Desarrollo de aplicaciones móviles", en: "Mobile app development" },
    h1: {
      es: "Desarrollo de apps para Android y iPhone en Perú",
      en: "Android and iPhone app development in Peru",
    },
    intro: {
      es: "Construimos aplicaciones móviles pensadas para el uso diario de tus clientes o tu equipo en campo: rápidas, con notificaciones al celular, mapas en vivo o lectura de códigos, y publicadas en Google Play y App Store.",
      en: "We build mobile apps designed for daily use by your customers or field staff: fast, with push notifications, live maps or barcode scanning, published on Google Play and the App Store.",
    },
    whatsappText: {
      es: "Hola, quiero cotizar el desarrollo de una app móvil para mi negocio.",
      en: "Hi, I'd like a quote for building a mobile app for my business.",
    },
    paraTiTitulo: { es: "Te sirve si…", en: "It's for you if…" },
    paraTi: [
      {
        es: "Tus clientes usan tu servicio con frecuencia y quieres estar en su celular con notificaciones y acceso directo.",
        en: "Your customers use your service frequently and you want direct access and push notifications on their phones.",
      },
      {
        es: "Tu equipo trabaja en campo, almacén o delivery y necesita registrar datos, fotos o códigos desde el móvil.",
        en: "Your team works in the field, warehouse or delivery and needs to capture data, photos or barcodes from mobile.",
      },
      {
        es: "Ya tienes un sistema web y quieres llevarlo a Android y iOS sin duplicar tu operación.",
        en: "You already run a web system and want to extend it to Android and iOS without duplicating operations.",
      },
      {
        es: "Quieres lanzar un producto digital propio con arquitectura lista para crecer.",
        en: "You want to launch your own digital product on architecture built to scale.",
      },
    ],
    incluyeTitulo: { es: "Cómo construimos tu app", en: "How we build your app" },
    incluye: [
      {
        icon: "cloud",
        title: { es: "Android y iPhone desde una base sólida", en: "Android and iPhone on a solid core" },
        body: {
          es: "Usamos Kotlin Multiplatform y arquitectura nativa moderna para reducir costos y mantener ambas plataformas sincronizadas.",
          en: "We use Kotlin Multiplatform and modern native architecture to reduce cost while keeping both platforms in sync.",
        },
      },
      {
        icon: "data",
        title: { es: "Panel web y backend incluidos", en: "Web dashboard and backend included" },
        body: {
          es: "Desarrollamos el servidor, la base de datos y el panel administrativo para que gestiones usuarios, pedidos o reportes desde tu computadora.",
          en: "We build the API, database and admin dashboard so you manage users, orders or reports from desktop.",
        },
      },
      {
        icon: "architecture",
        title: { es: "Mapas, cámara y avisos en vivo", en: "Maps, camera and real-time alerts" },
        body: {
          es: "Geolocalización con Google Maps, escaneo de códigos de barra o QR, chat interno y notificaciones push al instante.",
          en: "Google Maps geolocation, barcode or QR scanning, in-app chat and instant push notifications.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Publicación en tiendas oficiales", en: "Official store publishing" },
        body: {
          es: "Te acompañamos con los requisitos, revisiones y publicación en Google Play y en la App Store de Apple.",
          en: "We guide you through store requirements, review checks and publishing on Google Play and the Apple App Store.",
        },
      },
      {
        icon: "data",
        title: { es: "Pagos y facturación local", en: "Local payments and e-invoicing" },
        body: {
          es: "Integración con Mercado Pago, Culqi, validación de Yape/Plin y emisión de comprobantes SUNAT cuando tu modelo lo requiere.",
          en: "Integration with Mercado Pago, Culqi, Yape/Plin verification and SUNAT e-invoicing whenever your business needs it.",
        },
      },
      {
        icon: "ai",
        title: { es: "Soporte y evolución continua", en: "Ongoing support and updates" },
        body: {
          es: "Seguimos contigo después del lanzamiento para actualizar versiones de Android/iOS y sumar funciones según el uso real.",
          en: "We stay with you after launch to keep up with Android/iOS updates and ship improvements driven by real usage.",
        },
      },
    ],
    pruebaTitulo: { es: "Apps propias en producción", en: "Our own apps in production" },
    pruebaTexto: {
      es: "Nuestras aplicaciones de Sania (clínicas), FitCore (gimnasios), StockNow (almacenes) y Light Drive (movilidad en Tacna) ya operan en teléfonos reales todos los días.",
      en: "Our apps for Sania (clinics), FitCore (gyms), StockNow (warehouses) and Light Drive (mobility in Tacna) run on real phones every day.",
    },
    productos: ["sania", "fitcore", "stocknow"],
    faqs: [
      {
        q: { es: "¿Puedo lanzar primero solo en Android y luego en iPhone?", en: "Can I launch on Android first and add iPhone later?" },
        a: {
          es: "Sí. En muchos negocios del Perú empezar en Android permite validar más rápido con menor inversión, dejando la base lista para publicar en iOS cuando convenga.",
          en: "Yes. For many businesses in Peru, launching on Android first validates faster at lower cost while keeping the codebase ready for iOS.",
        },
      },
      {
        q: { es: "¿Ustedes ayudan con las cuentas de Google Play y App Store?", en: "Do you help with Google Play and App Store accounts?" },
        a: {
          es: "Sí, te guiamos paso a paso para crear la cuenta de desarrollador a nombre de tu empresa y pasar la revisión de ambas tiendas.",
          en: "Yes, we guide you step by step to register developer accounts under your company and pass both store reviews.",
        },
      },
      {
        q: { es: "¿Una app siempre es mejor que una web móvil?", en: "Is a mobile app always better than a mobile web app?" },
        a: {
          es: "No siempre. Antes de cotizar revisamos tu caso contigo: si una web rápida resuelve mejor tu necesidad y cuesta menos, te lo decimos con total transparencia.",
          en: "Not always. Before quoting we review your use case honestly: if a fast web app solves it better at lower cost, we'll tell you upfront.",
        },
      },
    ],
    cierreTitulo: {
      es: "Cuéntanos la app que quieres construir",
      en: "Tell us about the app you want to build",
    },
  },
  {
    slug: "automatizacion-con-ia",
    corto: { es: "Automatización con IA", en: "AI automation" },
    metaTitle: {
      es: "Automatización con IA y agentes para empresas en Perú | Norac Labs",
      en: "AI automation and agents for businesses in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Implementamos agentes de inteligencia artificial y automatización de procesos para empresas en Perú: atención 24/7, lectura de documentos y conexión con tus sistemas.",
      en: "We build AI agents and workflow automation for businesses in Peru: 24/7 customer handling, document reading and real integrations with your systems.",
    },
    serviceType: { es: "Automatización con inteligencia artificial", en: "AI workflow automation" },
    h1: {
      es: "Automatización con IA y agentes para tu empresa",
      en: "AI automation and agents for your business",
    },
    intro: {
      es: "Eliminamos horas de trabajo repetitivo que frenan a tu equipo: copiar datos de comprobantes, responder los mismos mensajes, perseguir seguimientos o cruzar archivos en Excel. Construimos agentes de IA conectados a tu operación real.",
      en: "We eliminate repetitive hours holding your team back: copying receipt data, answering the same messages, chasing follow-ups or reconciling spreadsheets. We build AI agents wired into your actual operations.",
    },
    whatsappText: {
      es: "Hola, quiero automatizar procesos con inteligencia artificial en mi empresa.",
      en: "Hi, I want to automate business workflows with AI.",
    },
    paraTiTitulo: { es: "Te sirve si…", en: "It's for you if…" },
    paraTi: [
      {
        es: "Tu equipo pasa horas al día copiando pedidos, comprobantes de pago o facturas entre WhatsApp y Excel.",
        en: "Your team spends hours every day copying orders, payment screenshots or invoices between WhatsApp and Excel.",
      },
      {
        es: "Pierdes oportunidades porque nadie hace seguimiento a tiempo a quienes pidieron información.",
        en: "You lose deals because nobody follows up on time with people who requested information.",
      },
      {
        es: "Quieres que la IA consulte tus documentos, precios o stock reales en lugar de inventar respuestas.",
        en: "You want AI grounded in your real documents, pricing or inventory instead of guessing answers.",
      },
      {
        es: "Necesitas automatizar atención y operación sin perder el control humano cuando un caso es delicado.",
        en: "You need automated customer service and workflows while keeping human handoff for sensitive cases.",
      },
    ],
    incluyeTitulo: { es: "Qué podemos automatizar hoy", en: "What we can automate today" },
    incluye: [
      {
        icon: "ai",
        title: { es: "Agentes comerciales 24/7", en: "24/7 sales agents" },
        body: {
          es: "Califican prospectos, responden dudas con tu catálogo real, hacen seguimiento automático y agendan reuniones o citas.",
          en: "Qualify leads, answer questions from your live catalog, run automated follow-ups and book meetings or appointments.",
        },
      },
      {
        icon: "data",
        title: { es: "Lectura automática de comprobantes y XML", en: "Automated receipt and XML reading" },
        body: {
          es: "Validación automática de capturas de Yape o Plin y carga de facturas de proveedores desde XML directo a tu inventario o sistema.",
          en: "Automatic verification of Yape or Plin payment screenshots and supplier invoice XML ingestion straight into your inventory or ERP.",
        },
      },
      {
        icon: "architecture",
        title: { es: "Búsqueda inteligente en tus documentos (RAG)", en: "Smart search over your documents (RAG)" },
        body: {
          es: "Asistentes internos entrenados con tus manuales, políticas, catálogos técnicos o contratos para que tu equipo encuentre respuestas al segundo.",
          en: "Internal assistants grounded in your manuals, policies, technical catalogs or contracts so your team gets answers in seconds.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Conexión entre tus herramientas", en: "Connecting your existing tools" },
        body: {
          es: "Unimos WhatsApp, Instagram, Facebook, Google Calendar, tu CRM, tu inventario o tu facturación SUNAT en un solo flujo.",
          en: "We connect WhatsApp, Instagram, Facebook, Google Calendar, your CRM, inventory or SUNAT e-invoicing in one workflow.",
        },
      },
      {
        icon: "ai",
        title: { es: "Reglas claras y control humano", en: "Clear guardrails and human handoff" },
        body: {
          es: "El agente nunca inventa precios ni promete fuera de tus políticas; cuando un cliente necesita trato directo, deriva el chat a tu equipo.",
          en: "The agent never invents prices or breaks your rules; when a customer needs a person, it routes the conversation to your team.",
        },
      },
      {
        icon: "data",
        title: { es: "Medición de ahorro y resultados", en: "Measured savings and outcomes" },
        body: {
          es: "Medimos tiempos de respuesta, consultas resueltas y conversiones para ajustar el agente con datos reales cada semana.",
          en: "We track response times, resolved inquiries and conversions so we keep tuning the agent with real data.",
        },
      },
    ],
    pruebaTitulo: { es: "IA en producción, no demos de laboratorio", en: "Production AI, not lab demos" },
    pruebaTexto: {
      es: "Nuestros propios productos —LeadAI, Sania, FitCore y Wappido— operan con agentes de IA en producción todos los días, atendiendo clientes reales en el Perú.",
      en: "Our own products — LeadAI, Sania, FitCore and Wappido — run AI agents in production every day for real customers in Peru.",
    },
    productos: ["leadai", "sania", "wappido"],
    faqs: [
      {
        q: { es: "¿La IA puede equivocarse o inventar precios?", en: "Can the AI make mistakes or invent prices?" },
        a: {
          es: "Configuramos reglas estrictas y fuentes verificadas (tu catálogo, stock o documentos). Si algo no está en tus reglas, el agente lo reconoce y deriva el caso a tu equipo.",
          en: "We enforce strict guardrails and verified data sources (your catalog, stock or documents). If something isn't covered, the agent hands it to your team.",
        },
      },
      {
        q: { es: "¿Necesito cambiar todo el software que ya uso?", en: "Do I need to replace all the software I already use?" },
        a: {
          es: "No necesariamente. Revisamos qué herramientas ya tienes y conectamos la automatización sobre ellas siempre que permitan integración.",
          en: "Not necessarily. We audit your current tools and plug automation into them wherever integrations are available.",
        },
      },
      {
        q: { es: "¿Cómo sabemos por qué proceso empezar?", en: "How do we decide which workflow to automate first?" },
        a: {
          es: "En una llamada corta identificamos el cuello de botella que hoy te cuesta más horas o más ventas perdidas, y empezamos por ahí.",
          en: "In a short call we pinpoint the bottleneck costing you the most hours or lost sales today, and start there.",
        },
      },
    ],
    cierreTitulo: {
      es: "¿Qué tarea repetitiva quieres quitarle a tu equipo?",
      en: "Which repetitive task do you want off your team's plate?",
    },
  },
  {
    slug: "software-para-restaurantes",
    corto: { es: "Software para restaurantes", en: "Restaurant software" },
    metaTitle: {
      es: "Software para Restaurantes, Pollerías y Delivery en Perú | Norac Labs",
      en: "Software for Restaurants & WhatsApp Delivery in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Carta web, pedidos por WhatsApp sin errores, control de cocina, caja, Yape/Plin y facturación SUNAT para restaurantes y pollerías en el Perú.",
      en: "Digital menu, error-free WhatsApp orders, kitchen workflow, Yape/Plin and SUNAT billing for restaurants in Peru.",
    },
    serviceType: {
      es: "Software para restaurantes y delivery por WhatsApp",
      en: "Restaurant and WhatsApp delivery software",
    },
    h1: {
      es: "Software para restaurantes y pollerías con pedidos por WhatsApp",
      en: "Software for restaurants with automated WhatsApp ordering",
    },
    intro: {
      es: "En hora punta el WhatsApp revienta, en caja anotan mal un delivery y en cocina salen platos equivocados. Implementamos Wappido y sistemas a medida para que tus clientes pidan desde tu carta web, paguen por Yape/Plin y la comanda entre ordenada a cocina y caja.",
      en: "During rush hour WhatsApp explodes and kitchen orders get mixed up. We implement Wappido and custom systems so orders flow cleanly from digital menu to kitchen and cash register.",
    },
    whatsappText: {
      es: "Hola Norac Labs, quiero ver una demo del software para mi restaurante o pollería.",
      en: "Hi Norac Labs, I'd like a demo of your restaurant software.",
    },
    paraTiTitulo: { es: "Ideal para tu local si…", en: "Built for your restaurant if…" },
    paraTi: [
      {
        es: "Pierdes pedidos en hora punta porque nadie alcanza a responder tantos WhatsApps.",
        en: "You miss rush-hour orders because nobody can answer WhatsApp fast enough.",
      },
      {
        es: "Cada noche la caja no cuadra entre efectivo, Yape, Plin y repartidores.",
        en: "Cash register never balances across cash, Yape, Plin and riders.",
      },
      {
        es: "Pagas comisiones altas a apps de delivery y quieres tu propio canal directo.",
        en: "You pay steep marketplace commissions and want your own direct channel.",
      },
    ],
    incluyeTitulo: { es: "Qué resuelve en tu restaurante", en: "What it solves" },
    incluye: [
      {
        icon: "ai",
        title: { es: "Carta web + pedidos por WhatsApp 24/7", en: "Digital menu + 24/7 WhatsApp orders" },
        body: {
          es: "Tus clientes eligen platos, extras y dirección en segundos sin esperar que alguien les mande fotos del menú.",
          en: "Customers pick items, add-ons and address in seconds without waiting for manual replies.",
        },
      },
      {
        icon: "data",
        title: { es: "Caja cuadrada y facturación SUNAT", en: "Balanced POS & SUNAT e-invoicing" },
        body: {
          es: "Control de efectivo, Yape/Plin y emisión de boletas y facturas electrónicas ante SUNAT en un clic.",
          en: "Track cash, Yape/Plin and issue electronic SUNAT receipts in one click.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Comandas sin teléfono malogrado", en: "Error-free kitchen tickets" },
        body: {
          es: "Cada pedido pasa claro de ventas a cocina y despacho con ubicación exacta del delivery.",
          en: "Every order moves cleanly from counter to kitchen and delivery.",
        },
      },
    ],
    pruebaTitulo: { es: "Respaldado por Wappido y FacNow", en: "Backed by Wappido & FacNow" },
    pruebaTexto: {
      es: "Combinamos nuestros productos propios Wappido (pedidos y carta web) y FacNow (facturación SUNAT) con personalización a la medida de tu cocina.",
      en: "We combine our own products Wappido and FacNow tailored to your kitchen operations.",
    },
    productos: ["wappido", "facnow", "leadai"],
    faqs: [
      {
        q: { es: "¿Sirve para pollerías, cevicherías y cafeterías?", en: "Does it work for grills, cafes and dark kitchens?" },
        a: {
          es: "Sí. Funciona tanto para atención en salón como para recojo en tienda y delivery propio por WhatsApp.",
          en: "Yes, for dine-in, pickup and direct WhatsApp delivery.",
        },
      },
      {
        q: { es: "¿Se conecta con boleta y factura electrónica SUNAT?", en: "Does it connect to SUNAT e-invoicing?" },
        a: {
          es: "Sí, integramos facturación electrónica SUNAT con FacNow para que no tengas que digitar doble.",
          en: "Yes, integrated with FacNow for instant SUNAT receipts and invoices.",
        },
      },
    ],
    cierreTitulo: {
      es: "¿Listo para vender más en hora punta sin perder pedidos?",
      en: "Ready to sell more during rush hour without missed orders?",
    },
  },
  {
    slug: "software-para-gimnasios",
    corto: { es: "Software para gimnasios", en: "Gym management software" },
    metaTitle: {
      es: "Software para Gimnasios y Centros Fitness en Perú | Norac Labs",
      en: "Gym & Fitness Center Software in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Controla membresías, asistencias, alertas automáticas de renovación por WhatsApp y caja de tu gimnasio en el Perú con FitCore y Norac Labs.",
      en: "Manage memberships, attendance, automated WhatsApp renewal alerts and POS for gyms in Peru.",
    },
    serviceType: { es: "Software de gestión para gimnasios", en: "Gym management software" },
    h1: {
      es: "Software para gimnasios: membresías, acceso y renovaciones por WhatsApp",
      en: "Gym software: memberships, check-in and WhatsApp renewals",
    },
    intro: {
      es: "Cuando controlas membresías en Excel, docenas de alumnos siguen entrando vencidos y nadie les recuerda renovar a tiempo. Con FitCore automatizas vencimientos por WhatsApp, controlas accesos y ves la caja diaria real de tu gimnasio.",
      en: "Tracking memberships in spreadsheets means expired members keep walking in and renewals slip. FitCore automates WhatsApp renewal alerts, check-in and daily cash.",
    },
    whatsappText: {
      es: "Hola Norac Labs, quiero ver una demo de FitCore / software para mi gimnasio.",
      en: "Hi Norac Labs, I'd like a demo of FitCore for my gym.",
    },
    paraTiTitulo: { es: "Te sirve si tu gimnasio…", en: "Built for your gym if…" },
    paraTi: [
      {
        es: "Pierde renovaciones cada mes porque nadie avisa 3 días antes por WhatsApp.",
        en: "Loses monthly renewals because nobody sends timely WhatsApp reminders.",
      },
      {
        es: "Lleva planes, congelamientos y pagos en hojas de Excel desordenadas.",
        en: "Tracks memberships, freezes and payments in messy spreadsheets.",
      },
      {
        es: "Quiere saber en 10 segundos cuántos alumnos activos y vencidos hay hoy.",
        en: "Wants to know active vs. expired members in 10 seconds.",
      },
    ],
    incluyeTitulo: { es: "Qué controlas desde el primer día", en: "What you control from day one" },
    incluye: [
      {
        icon: "data",
        title: { es: "Control de membresías y asistencias", en: "Memberships & attendance tracking" },
        body: {
          es: "Alta rápida de alumnos, planes mensuales/trimestrales, congelamientos y alerta inmediata si el plan venció.",
          en: "Fast member onboarding, plans, freezes and instant expiration alerts.",
        },
      },
      {
        icon: "ai",
        title: { es: "Recordatorios automáticos por WhatsApp", en: "Automated WhatsApp reminders" },
        body: {
          es: "Avisa antes del vencimiento y reactiva exalumnos con mensajes automáticos que recuperan ingresos mes a mes.",
          en: "Remind before expiration and win back churned members automatically.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Caja, suplementos y reportes en vivo", en: "Cash register, retail & live reports" },
        body: {
          es: "Registra inscripciones, venta de suplementos y pagos por Yape/Plin con cierre diario exacto.",
          en: "Log memberships, supplements and Yape/Plin payments with exact daily closings.",
        },
      },
    ],
    pruebaTitulo: { es: "Operando hoy con FitCore", en: "Running live on FitCore" },
    pruebaTexto: {
      es: "FitCore es nuestro sistema propio diseñado para gimnasios, boxes y academias deportivas en el Perú, con soporte humano directo por WhatsApp.",
      en: "FitCore is our own production platform for gyms and fitness studios in Peru.",
    },
    productos: ["fitcore", "leadai", "facnow"],
    faqs: [
      {
        q: { es: "¿Sirve para gimnasios pequeños, boxes de CrossFit o academias?", en: "Does it work for boutique gyms, CrossFit or academies?" },
        a: {
          es: "Sí, se adapta desde estudios con 50 alumnos hasta gimnasios con múltiples sedes y horarios.",
          en: "Yes, from 50-member studios to multi-branch gyms.",
        },
      },
      {
        q: { es: "¿Incluye acompañamiento para migrar nuestros datos de Excel?", en: "Do you help migrate our Excel sheets?" },
        a: {
          es: "Sí, nuestro equipo te ayuda a cargar tus alumnos activos para que arranques sin perder información.",
          en: "Yes, our team helps import your active members cleanly.",
        },
      },
    ],
    cierreTitulo: {
      es: "¿Quieres recuperar las renovaciones que hoy se te escapan?",
      en: "Ready to recover the renewals slipping through the cracks?",
    },
  },
  {
    slug: "software-para-ferreterias-e-inventario",
    corto: { es: "Software para ferreterías y stock", en: "Hardware store & inventory software" },
    metaTitle: {
      es: "Software para Ferreterías, Distribuidoras e Inventario en Perú | Norac Labs",
      en: "Inventory & POS Software for Distributors and Retail in Peru | Norac Labs",
    },
    metaDescription: {
      es: "Controla stock real, multi-almacén, compras, fiados y facturación SUNAT en un solo sistema. Deja atrás los 5 Excels con StockNow y FacNow.",
      en: "Real-time multi-warehouse stock, purchasing, credit tracking and SUNAT e-invoicing in one system.",
    },
    serviceType: {
      es: "Software de inventario, ventas y facturación SUNAT",
      en: "Inventory, POS and SUNAT e-invoicing software",
    },
    h1: {
      es: "Software para ferreterías, distribuidoras y control de inventario real",
      en: "Software for hardware stores, distributors and real-time inventory",
    },
    intro: {
      es: "Si vendes miles de códigos en Excel o guías en papel, el stock fantasma, las compras duplicadas y la merma te vacían la caja sin que lo notes. Con StockNow y FacNow ves tu inventario real, tus costos y tu ganancia diaria en 10 segundos.",
      en: "Managing thousands of SKUs in Excel causes phantom stock, duplicate purchases and silent shrinkage. StockNow and FacNow give you real-time stock, costs and daily net profit in 10 seconds.",
    },
    whatsappText: {
      es: "Hola Norac Labs, quiero ordenar el inventario y facturación de mi ferretería o distribuidora.",
      en: "Hi Norac Labs, I want to streamline inventory and billing for my business.",
    },
    paraTiTitulo: { es: "Es para tu empresa si…", en: "Built for your business if…" },
    paraTi: [
      {
        es: "En tu Excel figura stock que en el almacén ya no existe.",
        en: "Your spreadsheet says you have stock that is missing on the shelf.",
      },
      {
        es: "Facturas bien todo el mes, pero al final no ves tu ganancia real.",
        en: "Sales look high all month, yet cash is tight on payday.",
      },
      {
        es: "Necesitas controlar varias tiendas o almacenes con boletas, facturas y guías SUNAT.",
        en: "You need multi-branch inventory linked directly to SUNAT e-invoicing.",
      },
    ],
    incluyeTitulo: { es: "Qué integras en un solo sistema", en: "What you get in one system" },
    incluye: [
      {
        icon: "data",
        title: { es: "Kardex y stock en tiempo real", en: "Real-time stock & multi-warehouse" },
        body: {
          es: "Cada venta, compra o traslado descuenta automáticamente de tu almacén con alertas de stock mínimo.",
          en: "Every sale, purchase or transfer updates stock automatically with low-stock alerts.",
        },
      },
      {
        icon: "cloud",
        title: { es: "Facturación SUNAT y guías en 1 clic", en: "1-click SUNAT billing & dispatch guides" },
        body: {
          es: "Boletas, facturas, notas de crédito y guías de remisión electrónicas conectadas al instante con tus ventas.",
          en: "Electronic receipts, invoices and dispatch guides synced with every sale.",
        },
      },
      {
        icon: "architecture",
        title: { es: "Cierre de caja y ganancia real diaria", en: "Daily closing & real profit dashboard" },
        body: {
          es: "Controla fiados, cuentas por cobrar, costos reales y utilidad neta cada noche desde tu celular.",
          en: "Track credit accounts, real costs and net daily profit from your phone.",
        },
      },
    ],
    pruebaTitulo: { es: "Potenciado por StockNow y FacNow", en: "Powered by StockNow & FacNow" },
    pruebaTexto: {
      es: "Unimos StockNow (control de almacén y ventas) y FacNow (facturación SUNAT) con módulos a medida si manejas rutas de vendedores o despachos.",
      en: "We combine StockNow and FacNow, plus custom modules for field sales and dispatch.",
    },
    productos: ["stocknow", "facnow", "leadai"],
    faqs: [
      {
        q: { es: "¿Soporta códigos de barras y múltiples almacenes?", en: "Does it support barcodes and multiple warehouses?" },
        a: {
          es: "Sí, puedes escanear con lector de barras, controlar stock por sucursal y hacer traslados internos auditados.",
          en: "Yes, with barcode scanning, per-branch stock and audited transfers.",
        },
      },
      {
        q: { es: "¿Puedo ver mis ventas y ganancia real desde el celular?", en: "Can I see sales and profit from my phone?" },
        a: {
          es: "Sí, el sistema funciona en la nube y te muestra ventas, costos y caja en tiempo real desde cualquier dispositivo.",
          en: "Yes, cloud-based so you check sales, costs and cash live from any device.",
        },
      },
    ],
    cierreTitulo: {
      es: "¿Listo para jubilar los 5 Excels y ver tu ganancia real?",
      en: "Ready to retire your 5 spreadsheets and see real profit?",
    },
  },
  {
    slug: "paginas-web-lima-y-arequipa",
    corto: { es: "Páginas web Lima y Arequipa", en: "Websites in Lima & Arequipa" },
    metaTitle: {
      es: "Diseño de Páginas Web en Lima, Arequipa y Perú (3 Demos Gratis) | Norac Labs",
      en: "Commercial Website Design in Lima, Arequipa & Peru (3 Free Demos) | Norac Labs",
    },
    metaDescription: {
      es: "Creamos páginas web comerciales rápidas para empresas en Lima, Arequipa, Tacna y todo el Perú, enfocadas en generar clientes por WhatsApp. Pide 3 demos visuales gratis.",
      en: "Fast commercial websites for businesses in Lima, Arequipa, Tacna and Peru, built to generate WhatsApp leads. Request 3 free visual demos.",
    },
    serviceType: {
      es: "Diseño de páginas web comerciales en Lima y Arequipa",
      en: "Commercial website design in Lima and Arequipa",
    },
    h1: {
      es: "Páginas web comerciales en Lima, Arequipa y todo el Perú",
      en: "Commercial websites in Lima, Arequipa and across Peru",
    },
    intro: {
      es: "Cuando un cliente busca tu servicio en Google y no encuentra una web seria, termina escribiéndole a tu competencia. Diseñamos páginas web rápidas, optimizadas para Google y conectadas a tu WhatsApp — y antes de empezar te mostramos 3 demos visuales gratis.",
      en: "When buyers Google your service and find no credible website, they message your competitor. We build fast, SEO-ready websites connected to WhatsApp — starting with 3 free visual demos.",
    },
    whatsappText: {
      es: "Hola Norac Labs, quiero solicitar mis 3 demos visuales gratis para mi página web.",
      en: "Hi Norac Labs, I'd like to request my 3 free visual website demos.",
    },
    paraTiTitulo: { es: "Ideal para tu negocio si…", en: "Ideal for your business if…" },
    paraTi: [
      {
        es: "Solo dependes de redes sociales y quieres captar clientes que buscan en Google en Lima, Arequipa o tu ciudad.",
        en: "You only rely on social media and want buyers searching Google in Lima, Arequipa or your city.",
      },
      {
        es: "Tu web actual carga lento, se ve antigua en celular o no genera mensajes a WhatsApp.",
        en: "Your current site is slow, outdated on mobile or brings zero WhatsApp leads.",
      },
      {
        es: "Quieres ver cómo luciría tu nueva web antes de invertir a ciegas.",
        en: "You want to see visual demos of your new site before committing.",
      },
    ],
    incluyeTitulo: { es: "Qué incluye tu página web", en: "What your website includes" },
    incluye: [
      {
        icon: "architecture",
        title: { es: "3 demos visuales gratis antes de aprobar", en: "3 free visual demos before you commit" },
        body: {
          es: "Te enviamos 3 propuestas visuales pensadas para tu rubro para que elijas la dirección exacta que quieres.",
          en: "We share 3 tailored visual concepts so you pick the exact look you love.",
        },
      },
      {
        icon: "ai",
        title: { es: "Optimizada para convertir por WhatsApp", en: "Built to convert on WhatsApp" },
        body: {
          es: "Estructura pensada para celular, botones directos a WhatsApp, formularios rápidos y opción de agente IA 24/7.",
          en: "Mobile-first layout, direct WhatsApp buttons, fast forms and optional 24/7 AI agent.",
        },
      },
      {
        icon: "cloud",
        title: { es: "SEO técnico y velocidad real en Google", en: "Technical SEO & fast load speed" },
        body: {
          es: "Construida con Next.js moderno, datos estructurados JSON-LD, SSL y lista para posicionar en Google y buscadores IA.",
          en: "Built on modern Next.js with structured JSON-LD, SSL and search/AI visibility.",
        },
      },
    ],
    pruebaTitulo: { es: "Empresa formal peruana con resultados reales", en: "Formal Peruvian company with real results" },
    pruebaTexto: {
      es: "Somos NORAC LABS E.I.R.L. (RUC 20616346548). Atendemos empresas en Lima, Arequipa, Tacna, Trujillo, Cusco y todo el Perú con factura electrónica y soporte cercano.",
      en: "NORAC LABS E.I.R.L. (RUC 20616346548), serving businesses across Lima, Arequipa, Tacna and Peru.",
    },
    productos: ["leadai", "sania", "wappido"],
    faqs: [
      {
        q: { es: "¿Cómo funcionan las 3 demos visuales gratis?", en: "How do the 3 free visual demos work?" },
        a: {
          es: "Nos escribes por WhatsApp contándonos a qué se dedica tu negocio y te preparamos 3 propuestas visuales sin compromiso para que elijas la que más te guste.",
          en: "Message us on WhatsApp about your business and we prepare 3 no-obligation visual concepts.",
        },
      },
      {
        q: { es: "¿Atienden empresas en Lima y Arequipa si están en Tacna?", en: "Do you serve Lima and Arequipa?" },
        a: {
          es: "Sí, trabajamos de forma remota con clientes en Lima, Arequipa, Tacna y todo el Perú con reuniones por Meet, seguimiento por WhatsApp y factura electrónica SUNAT.",
          en: "Yes, we work remotely with clients across Lima, Arequipa, Tacna and all of Peru.",
        },
      },
    ],
    cierreTitulo: {
      es: "¿Te enviamos hoy tus 3 demos visuales gratis?",
      en: "Want your 3 free visual demos today?",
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
