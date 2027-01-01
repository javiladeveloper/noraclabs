import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { company } from "@/data/company";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SonarLogo } from "@/components/SonarLogo";
import { LeakCalculator } from "@/components/LeakCalculator";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";

const RUTA = "/calculadora";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/calculadora">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const isEs = lang === "es";
  const title = isEs
    ? "Calculadora Gratuita: ¿Cuánta plata pierdes en WhatsApp? | Norac Labs"
    : "Free Calculator: How Much Revenue Do You Lose on WhatsApp? | Norac Labs";
  const description = isEs
    ? "Calcula en 15 segundos cuánto dinero pierde tu negocio cada mes por responder tarde en WhatsApp, llevar caja en Excel o no confirmar citas. Herramienta gratis para pymes en Perú."
    : "Calculate in 15 seconds how much revenue your business loses monthly from slow WhatsApp replies and manual spreadsheets.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${RUTA}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${RUTA}`])),
        "x-default": `/es${RUTA}`,
      },
    },
    openGraph: {
      url: `/${lang}${RUTA}`,
      title,
      description,
      images: [{ url: "/og.png", width: 1408, height: 768 }],
      type: "website",
      siteName: "Norac Labs",
      locale: isEs ? "es_PE" : "en_US",
    },
  };
}

export default async function CalculadoraPage({
  params,
}: PageProps<"/[lang]/calculadora">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const isEs = lang === "es";
  const url = `${company.url}/${lang}${RUTA}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: isEs
      ? "Calculadora de Fugas en WhatsApp y Procesos Manuales — Norac Labs"
      : "WhatsApp & Operations Leakage Calculator — Norac Labs",
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "PEN" },
    provider: {
      "@type": "Organization",
      name: company.name,
      url: company.url,
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar lang={lang} dict={dict} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-20">
        <section className="max-w-3xl">
          <div className="flex items-center gap-5">
            <SonarLogo size="sm" className="shrink-0" />
            <span className="inline-flex items-center rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-1.5 font-mono text-xs font-semibold text-amber-300">
              {isEs
                ? "HERRAMIENTA GRATUITA · SIN REGISTRO"
                : "FREE TOOL · NO SIGNUP REQUIRED"}
            </span>
          </div>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            {isEs ? (
              <>
                ¿Cuánta plata pierde tu negocio al mes en{" "}
                <span className="text-accent">WhatsApp y Excels?</span>
              </>
            ) : (
              <>
                How much money does your business lose monthly on{" "}
                <span className="text-accent">WhatsApp & manual sheets?</span>
              </>
            )}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {isEs
              ? "Mueve los controles y obtén en 10 segundos tu radiografía real en soles: cuántos clientes se van a la competencia por demoras y cómo está la salud operativa de tu negocio."
              : "Move the sliders to estimate in 10 seconds how many leads are lost to slow replies and manual tracking."}
          </p>
        </section>

        <section className="mt-10">
          <LeakCalculator lang={lang} whatsapp={company.whatsapp} />
        </section>
      </main>

      <SiteFooter lang={lang} dict={dict} />
      <WhatsAppFab number={company.whatsapp} label={dict.nav.contact} />
    </div>
  );
}
