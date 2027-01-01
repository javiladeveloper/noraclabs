import type { Locale } from "@/dictionaries";

type Localized = Record<Locale, string>;

/**
 * Diseños de muestra (2027-01-01). Los negocios son INVENTADOS y se dice en la
 * página: nunca presentarlos como clientes. El código vive en el repo local
 * `norac-muestras`; `publicar.py` lo copia a `public/disenos/<slug>`.
 */
export const disenos: {
  slug: string;
  marca: string;
  rubro: Localized;
  texto: Localized;
  fondo: string;
  tinta: string;
}[] = [
  {
    slug: "restaurante",
    marca: "Caleta Nueve",
    rubro: { es: "Restaurante", en: "Restaurant" },
    texto: {
      es: "Tu cliente elige qué tan picante lo quiere, arma su pedido y lo manda a tu WhatsApp.",
      en: "Your customer picks how spicy they want it, builds the order and sends it to your WhatsApp.",
    },
    fondo: "#05343c",
    tinta: "#ffffff",
  },
  {
    slug: "ropa",
    marca: "Llano",
    rubro: { es: "Ropa", en: "Clothing" },
    texto: {
      es: "Tu cliente cambia el color, arma su pedido por tallas y lo manda a tu WhatsApp con el total.",
      en: "Your customer changes the color, builds an order by size and sends it to your WhatsApp with the total.",
    },
    fondo: "#ff5a2c",
    tinta: "#16120f",
  },
  {
    slug: "dental",
    marca: "Molar",
    rubro: { es: "Consultorio dental", en: "Dental office" },
    texto: {
      es: "Un espejito de dentista recorre la foto. Tu paciente elige motivo, día y hora, y pide su cita.",
      en: "A dental mirror moves over the photo. Patients pick a reason, day and time, and book.",
    },
    fondo: "#9be8d3",
    tinta: "#05282b",
  },
  {
    slug: "hotel",
    marca: "Casa Cantería",
    rubro: { es: "Hotel", en: "Hotel" },
    texto: {
      es: "La fachada pasa del día a la noche, se abren las puertas y el huésped ve el precio de sus fechas.",
      en: "The building goes from day to night, the doors open and guests see the price for their dates.",
    },
    fondo: "#12173a",
    tinta: "#ffffff",
  },
  {
    slug: "barberia",
    marca: "La Patilla",
    rubro: { es: "Barbería", en: "Barbershop" },
    texto: {
      es: "Se corta el pelo con el dedo. Después tu cliente separa su turno con su barbero.",
      en: "Visitors shave the screen with a finger, then book a slot with their barber.",
    },
    fondo: "#d3222f",
    tinta: "#ffffff",
  },
  {
    slug: "turismo",
    marca: "Cota 5000",
    rubro: { es: "Turismo", en: "Travel agency" },
    texto: {
      es: "Al bajar, subes de la playa a la nieve. El viajero arma su ruta y consulta fechas.",
      en: "Scroll down to climb from the beach to the snow. Travelers build their route and ask for dates.",
    },
    fondo: "#f0bd3e",
    tinta: "#1a1200",
  },
  {
    slug: "constructora",
    marca: "Plomada",
    rubro: { es: "Constructora", en: "Construction company" },
    texto: {
      es: "El plano se dibuja y el edificio se levanta piso por piso. Luego calculan cuánto saldría su casa.",
      en: "The plan draws itself and the building goes up floor by floor. Then visitors estimate the cost of their house.",
    },
    fondo: "#12357a",
    tinta: "#ffffff",
  },
  {
    slug: "pasteleria",
    marca: "Doña Miga",
    rubro: { es: "Pastelería", en: "Bakery" },
    texto: {
      es: "Tu cliente diseña su torta, le pone el nombre y te la pide por WhatsApp.",
      en: "Your customer designs a cake, writes the name on it and orders it on WhatsApp.",
    },
    fondo: "#ff8fab",
    tinta: "#3a1a10",
  },
  {
    slug: "agroexportacion",
    marca: "Ayllara",
    rubro: { es: "Agroexportación", en: "Agricultural exports" },
    texto: {
      es: "El comprador ve qué hay en cosecha cada mes, en español o inglés, y pide su cotización.",
      en: "Buyers see what is in season each month, in Spanish or English, and request a quote.",
    },
    fondo: "#22332a",
    tinta: "#ffffff",
  },
  {
    slug: "grafica",
    marca: "Rodillo",
    rubro: { es: "Gráfica e imprenta", en: "Print shop" },
    texto: {
      es: "Calcula el precio al instante y muestra el nombre del cliente puesto en un letrero de la calle.",
      en: "It calculates the price instantly and shows the customer's name on a real street sign.",
    },
    fondo: "#ffdd00",
    tinta: "#101010",
  },
];

export const disenosTexto = {
  nav: { es: "Diseños", en: "Designs" },
  metaTitle: {
    es: "Diseños de páginas web por rubro | Norac Labs",
    en: "Website designs by industry | Norac Labs",
  },
  metaDescription: {
    es: "Mira y prueba diseños de páginas web para restaurantes, hoteles, barberías, dentistas, tiendas de ropa, constructoras y más. Muestras de Norac Labs.",
    en: "See and try website designs for restaurants, hotels, barbershops, dentists, clothing, builders and more. Samples by Norac Labs.",
  },
  h1: { es: "Páginas web que se mueven", en: "Websites that move" },
  intro: {
    es: "Entra, baja, toca los botones. Son muestras nuestras con negocios inventados, para que veas lo que podemos hacer con el tuyo.",
    en: "Go in, scroll, press the buttons. These are our own samples with made-up businesses, so you can see what we could do with yours.",
  },
  probar: { es: "Probar la página de", en: "Try the page for" },
  cierreTitulo: { es: "¿Y la de tu negocio?", en: "And yours?" },
  cierreTexto: {
    es: "Cuéntanos qué vendes y te decimos qué haríamos.",
    en: "Tell us what you sell and we'll tell you what we would build.",
  },
  cta: { es: "Hablar por WhatsApp", en: "Chat on WhatsApp" },
  whatsappText: {
    es: "Hola, vi los diseños de páginas web y quiero uno para mi negocio.",
    en: "Hi, I saw the website designs and I'd like one for my business.",
  },
  verTodos: { es: "Ver diseños de muestra", en: "See sample designs" },
} satisfies Record<string, Localized>;
