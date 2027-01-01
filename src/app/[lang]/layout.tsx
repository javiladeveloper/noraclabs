import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "./globals.css";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { company } from "@/data/company";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL("https://www.noraclabs.com"),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: "Norac Labs",
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      images: [{ url: "/og.png", width: 1408, height: 768 }],
      type: "website",
      siteName: "Norac Labs",
      locale: lang === "es" ? "es_PE" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og.png"],
    },
  };
}

const ORGANIZACION_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // ProfessionalService (2026-12-25, SEO): además de organización, es un
      // negocio que presta servicios de desarrollo de software en Perú.
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${company.url}/#organization`,
      name: company.name,
      description:
        "Empresa de desarrollo de software en Tacna, Perú: software a medida, páginas web, tiendas online, apps Android y iPhone, chatbots para WhatsApp y agentes de IA para empresas de todo el Perú y Latinoamérica.",
      areaServed: [
        { "@type": "Country", name: "Perú" },
        ...company.serviceCities.map((city) => ({ "@type": "City", name: city })),
      ],
      knowsAbout: [
        "Desarrollo de software a medida",
        "Diseño y desarrollo de páginas web en Perú",
        "Tiendas online conectadas a inventario",
        "Desarrollo de apps Android y iOS",
        "Chatbots para WhatsApp",
        "Agentes de inteligencia artificial",
        "Automatización de procesos con IA",
        "Facturación electrónica SUNAT",
      ],
      legalName: company.legalName,
      url: company.url,
      logo: `${company.url}/logo-norac.png`,
      image: `${company.url}/og.png`,
      priceRange: "$$",
      sameAs: Object.values(company.socials),
      taxID: company.ruc,
      email: company.email,
      telephone: company.phone,
      slogan: "Software que atiende por ti",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: company.whatsappLabel,
          contactType: "sales",
          areaServed: "PE",
          availableLanguage: ["Spanish", "English"],
          url: `https://wa.me/${company.whatsapp}`,
        },
        {
          "@type": "ContactPoint",
          telephone: company.phone,
          contactType: "customer support",
          areaServed: "PE",
          availableLanguage: ["Spanish", "English"],
        },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Cal. José Olaya 110, Urb. Bolognesi",
        addressLocality: "Tacna",
        addressRegion: "Tacna",
        addressCountry: "PE",
      },
      founder: {
        "@type": "Person",
        "@id": `${company.url}/es/fundador#person`,
        name: "Jonathan Joan Avila Huamolle",
        url: `${company.url}/es/fundador`,
      },
      foundingDate: "2026-08-11",
      brand: [
        { name: "Sania", url: "https://www.saniape.com/" },
        { name: "FitCore", url: "https://fitcorecenter.com/" },
        { name: "LeadAI", url: "https://leadai-pe.com/" },
        { name: "Wappido", url: "https://wappido.com/" },
        { name: "FacNow", url: "https://facnow.net/" },
        { name: "StockNow", url: "https://stocknowpe.com/" },
      ].map((b) => ({
        "@type": "Brand",
        name: b.name,
        url: b.url,
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${company.url}/#website`,
      url: company.url,
      name: company.name,
      inLanguage: ["es-PE", "en-US"],
      publisher: { "@id": `${company.url}/#organization` },
    },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        {/* Datos de la ORGANIZACIÓN para buscadores y verificadores (2026-10-05):
            Apple exige que el sitio sea de la empresa para migrar la cuenta de
            desarrollador de individual a organización. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZACION_GRAPH) }}
        />
        {children}
      </body>
    </html>
  );
}
