import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { company } from "@/data/company";
import { profile } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ReferralForm } from "@/components/ReferralForm";
import { SonarLogo } from "@/components/SonarLogo";
import { Faq } from "@/components/Faq";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";

const RUTA = "/referidos";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/referidos">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const isEs = lang === "es";
  const title = isEs
    ? "Programa de Referidos · Gana 10% (hasta S/ 1,000 por cierre) | Norac Labs"
    : "Referral Program · Earn 10% (up to S/ 1,000 per close) | Norac Labs";
  const description = isEs
    ? "Recomienda negocios que necesiten web, software a medida o IA para WhatsApp: tú ganas el 10% en efectivo (hasta S/ 1,000 por proyecto) y tu referido recibe 3 demos visuales o diagnóstico gratis."
    : "Refer businesses needing websites, custom software or WhatsApp AI: earn 10% cash (up to S/ 1,000) and your referral gets 3 free visual demos or a free audit.";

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
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

export default async function ReferidosPage({
  params,
}: PageProps<"/[lang]/referidos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const isEs = lang === "es";
  const url = `${company.url}/${lang}${RUTA}`;

  const faqs = [
    {
      q: {
        es: "¿Cuánto gano exactamente por cada referido?",
        en: "How much do I earn per referral?",
      },
      a: {
        es: "Ganas el 10% del monto del proyecto cerrado (con un tope máximo de S/ 1,000 por proyecto) en páginas web, tiendas online, integraciones de IA o software a medida. Si tu referido contrata uno de nuestros productos SaaS por suscripción (Sania, LeadAI, FacNow, StockNow, FitCore o Wappido), ganas el 20% de su primer pago mensual.",
        en: "You earn 10% of the closed project value (capped at S/ 1,000 per project) on websites, online stores, AI integrations or custom software, or 20% of the first monthly payment on our SaaS products.",
      },
    },
    {
      q: {
        es: "¿Cuándo y cómo me pagan mi comisión?",
        en: "When and how do I get paid?",
      },
      a: {
        es: "Apenas el cliente aprueba la propuesta y realiza el abono inicial o adelanto, te pagamos en máximo 24 horas por Yape, Plin o transferencia bancaria (BCP / Interbank). No necesitas esperar meses.",
        en: "Within 24 hours after the referred client pays their deposit or first invoice, via Yape, Plin or bank transfer.",
      },
    },
    {
      q: {
        es: "¿Puedo recomendar a la empresa donde trabajo sin quedar expuesto?",
        en: "Can I refer my own workplace anonymously?",
      },
      a: {
        es: "Sí. En el formulario puedes marcar la opción 'Contáctenlo sin decir que fui yo (anónimo)' y nos acercamos de manera profesional y confidencial.",
        en: "Yes. Select the anonymous option in the form and we will reach out professionally without disclosing your name.",
      },
    },
    {
      q: {
        es: "¿Qué pasa si el cliente se demora semanas en decidir?",
        en: "How long is my referral protected?",
      },
      a: {
        es: "Tu registro queda protegido por 60 días calendario con fecha, hora y código único. Si el cliente cierra dentro de ese plazo, la comisión es tuya.",
        en: "Your referral is protected for 60 calendar days with a unique tracking code.",
      },
    },
    {
      q: {
        es: "¿Hay un límite de referidos o necesito ser programador?",
        en: "Is there a referral limit or do I need tech skills?",
      },
      a: {
        es: "No hay límite y no necesitas saber nada de tecnología. Solo nos conectas con negocios reales que pierden ventas por WhatsApp, sufren con Excels desordenados o necesitan web o software.",
        en: "No limit and no technical knowledge required. Just connect us with real businesses that need a website, AI agent or custom software.",
      },
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Norac Labs",
          item: `${company.url}/${lang}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isEs ? "Programa de Referidos" : "Referral Program",
          item: url,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q[lang],
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a[lang],
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar lang={lang} dict={dict} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-5xl px-6 py-14 sm:px-8 sm:py-20">
        {/* Hero */}
        <section className="max-w-3xl">
          <div className="flex items-center gap-5">
            <SonarLogo size="sm" className="shrink-0" />
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              {isEs
                ? "PROGRAMA DE REFERIDOS · PERÚ Y LATAM"
                : "REFERRAL PROGRAM · PERU & LATAM"}
            </div>
          </div>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            {isEs ? (
              <>
                Gana el <span className="text-emerald-400">10% (hasta S/ 1,000)</span>{" "}
                por cada negocio que recomiendes
              </>
            ) : (
              <>
                Earn <span className="text-emerald-400">10% (up to S/ 1,000)</span>{" "}
                for every business you refer
              </>
            )}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {isEs
              ? "Beneficio doble sin incomodidad: tú cobras el 10% en efectivo (tope S/ 1,000 por proyecto) por Yape, Plin o transferencia apenas cierre, y tu referido recibe 3 demos visuales o un diagnóstico gratuito."
              : "Win-win double-sided reward: you earn 10% cash (up to S/ 1,000 per project) upon closing and your referral receives 3 free visual demos or a free technical audit."}
          </p>

          {/* Tarjeta Win-Win Doble Incentivo (skill referrals) */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
              <p className="font-mono text-xs font-bold uppercase text-emerald-300">
                {isEs ? "LO QUE GANAS TÚ" : "WHAT YOU EARN"}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {isEs
                  ? "10% en efectivo (hasta S/ 1,000 por proyecto) o 20% del 1er mes SaaS"
                  : "10% cash (up to S/ 1,000 per project) or 20% of 1st SaaS month"}
              </p>
            </div>
            <div className="rounded-2xl border border-sky-400/40 bg-sky-500/10 p-4">
              <p className="font-mono text-xs font-bold uppercase text-sky-300">
                {isEs ? "LO QUE RECIBE TU REFERIDO" : "WHAT YOUR REFERRAL GETS"}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {isEs
                  ? "3 demos visuales gratis o diagnóstico operativo sin costo"
                  : "3 free visual demos or a free operational audit"}
              </p>
            </div>
          </div>
        </section>

        {/* 3 tarjetas de comisión */}
        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <p className="font-mono text-xs font-semibold text-emerald-400">
              {isEs ? "PROYECTOS A MEDIDA Y WEBS" : "CUSTOM SOFTWARE & WEBS"}
            </p>
            <p className="mt-2 text-3xl font-bold text-foreground">10%</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {isEs
                ? "Sobre el proyecto cerrado, con tope de S/ 1,000 por cliente (webs, tiendas, apps, sistemas e IA)."
                : "Of closed project value, capped at S/ 1,000 per client (websites, stores, apps & AI)."}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <p className="font-mono text-xs font-semibold text-accent">
              {isEs ? "PRODUCTOS SAAS PROPIOS" : "OWN SAAS PRODUCTS"}
            </p>
            <p className="mt-2 text-3xl font-bold text-foreground">20%</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {isEs
                ? "Del primer pago mensual en Sania, LeadAI, FacNow, StockNow, FitCore o Wappido."
                : "Of the first monthly payment on Sania, LeadAI, FacNow, StockNow, FitCore or Wappido."}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <p className="font-mono text-xs font-semibold text-amber-300">
              {isEs ? "PAGO RÁPIDO Y PROTEGIDO" : "FAST & PROTECTED PAYOUT"}
            </p>
            <p className="mt-2 text-3xl font-bold text-foreground">24h</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {isEs
                ? "Pagamos por Yape, Plin o transferencia al abono del cliente. Protección 60 días."
                : "Paid via Yape, Plin or bank transfer upon client deposit. 60-day protection."}
            </p>
          </div>
        </section>

        {/* Formulario + Calculadora */}
        <section id="registrar" className="mt-12">
          <ReferralForm
            lang={lang}
            whatsapp={company.whatsapp}
            formKey={profile.web3formsKey}
          />
        </section>

        {/* Cómo funciona */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight">
            {isEs ? "Cómo funciona en 3 pasos" : "How it works in 3 steps"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                n: "01",
                title: isEs ? "Registras el referido" : "Register your referral",
                body: isEs
                  ? "Llenas el formulario en 20 segundos y recibes un código único con fecha y hora."
                  : "Fill out the 20-second form and get a timestamped tracking code.",
              },
              {
                n: "02",
                title: isEs
                  ? "Nosotros cotizamos y cerramos"
                  : "We quote and close",
                body: isEs
                  ? "Nuestro equipo se encarga de la demo, propuesta técnica y contrato formal con RUC."
                  : "Our team handles the demo, technical proposal and contract.",
              },
              {
                n: "03",
                title: isEs ? "Cobras tu comisión" : "Collect your payout",
                body: isEs
                  ? "Apenas el cliente abona el adelanto, te transferimos tu 10% (o 20% SaaS) en máximo 24h."
                  : "Once the client pays their deposit, we transfer your commission within 24h.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="rounded-2xl border border-border bg-card/30 p-5"
              >
                <span className="font-mono text-xs font-bold text-accent">
                  PASO {step.n}
                </span>
                <h3 className="mt-2 text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reglas claras */}
        <section className="mt-12 rounded-2xl border border-border bg-card/30 p-6">
          <h2 className="text-lg font-semibold text-foreground">
            {isEs ? "Reglas claras y sin letra chica" : "Clear, simple rules"}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              •{" "}
              {isEs
                ? "La comisión es del 10% por proyecto cerrado con un tope máximo de S/ 1,000 por cliente (o 20% del 1er mes en SaaS) y aplica al abono real del cliente."
                : "Commission is 10% per closed project capped at S/ 1,000 (or 20% of 1st SaaS month) upon verified deposit."}
            </li>
            <li>
              •{" "}
              {isEs
                ? "Tu registro protege al cliente por 60 días calendario desde el envío del formulario."
                : "Your submission locks attribution for 60 calendar days."}
            </li>
            <li>
              •{" "}
              {isEs
                ? "Operamos formalmente como NORAC LABS E.I.R.L. (RUC 20616346548) desde Tacna para todo el Perú y LATAM."
                : "Operated formally by NORAC LABS E.I.R.L. (RUC 20616346548) from Peru."}
            </li>
          </ul>
        </section>

        {/* FAQs */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight">
            {isEs ? "Preguntas frecuentes" : "Frequently asked questions"}
          </h2>
          <Faq lang={lang} items={faqs} />
        </section>
      </main>

      <SiteFooter lang={lang} dict={dict} />
      <WhatsAppFab number={company.whatsapp} label={dict.nav.contact} />
    </div>
  );
}
