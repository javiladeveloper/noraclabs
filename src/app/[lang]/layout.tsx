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

const ORGANIZACION = {
  "@context": "https://schema.org",
  // ProfessionalService (2026-12-25, SEO): además de organización, es un
  // negocio que presta servicios de desarrollo de software en Tacna.
  "@type": ["Organization", "ProfessionalService"],
  name: company.name,
  description:
    "Empresa de desarrollo de software en Tacna, Perú: software a medida, páginas web, tiendas online, apps Android y iPhone, chatbots para WhatsApp y agentes de IA.",
  areaServed: { "@type": "Country", name: "Perú" },
  knowsAbout: [
    "Desarrollo de software a medida",
    "Desarrollo de páginas web",
    "Tiendas online",
    "Desarrollo de apps Android y iOS",
    "Chatbots para WhatsApp",
    "Agentes de inteligencia artificial",
    "Automatización de procesos",
    "Facturación electrónica SUNAT",
  ],
  legalName: company.legalName,
  url: company.url,
  logo: `${company.url}/logo-norac.png`,
  image: `${company.url}/og.png`,
  // sameAs: le dice a Google que la página de LinkedIn es de esta misma empresa.
  sameAs: [company.linkedin],
  taxID: company.ruc,
  email: company.email,
  telephone: company.phone,
  slogan: "Software que atiende por ti",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cal. José Olaya 110, Urb. Bolognesi",
    addressLocality: "Tacna",
    addressCountry: "PE",
  },
  founder: { "@type": "Person", name: "Jonathan Joan Avila Huamolle" },
  foundingDate: "2026-08-11",
  brand: ["Sania", "FitCore", "LeadAI", "FacNow", "StockNow"].map((name) => ({
    "@type": "Brand",
    name,
  })),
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZACION) }}
        />
        {children}
      </body>
    </html>
  );
}
