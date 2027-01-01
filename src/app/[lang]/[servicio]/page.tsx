import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { projects } from "@/data/projects";
import { steps } from "@/data/content";
import { company } from "@/data/company";
import { disenosTexto } from "@/data/disenos";
import { desarrolloTexto } from "@/data/desarrollo";
import { servicioPorSlug, servicios, serviciosTexto as t } from "@/data/servicios";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Icon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { SonarLogo } from "@/components/SonarLogo";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";

/** Solo existen los servicios de `data/servicios.ts`; cualquier otra ruta es 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return servicios.map((s) => ({ servicio: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[servicio]">): Promise<Metadata> {
  const { lang, servicio } = await params;
  const s = servicioPorSlug(servicio);
  if (!hasLocale(lang) || !s) return {};
  return {
    title: s.metaTitle[lang],
    description: s.metaDescription[lang],
    alternates: {
      canonical: `/${lang}/${s.slug}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/${s.slug}`])),
        "x-default": `/es/${s.slug}`,
      },
    },
    openGraph: {
      url: `/${lang}/${s.slug}`,
      title: s.metaTitle[lang],
      description: s.metaDescription[lang],
      images: [{ url: "/og.png", width: 1408, height: 768 }],
      type: "website",
      siteName: "Norac Labs",
      locale: lang === "es" ? "es_PE" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: s.metaTitle[lang],
      description: s.metaDescription[lang],
      images: ["/og.png"],
    },
  };
}

/** Página de un servicio (2026-12-25, SEO). Los textos viven en `data/servicios.ts`. */
export default async function PaginaServicio({ params }: PageProps<"/[lang]/[servicio]">) {
  const { lang, servicio } = await params;
  const s = servicioPorSlug(servicio);
  if (!hasLocale(lang) || !s) notFound();
  const dict = await getDictionary(lang);
  const productos = s.productos.flatMap((slug) => projects.filter((p) => p.slug === slug));
  const otros = servicios.filter((o) => o.slug !== s.slug);
  const whatsapp = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(s.whatsappText[lang])}`;
  const madre = `/${lang}/desarrollo-de-software`;
  const url = `${company.url}/${lang}/${s.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.h1[lang],
      serviceType: s.serviceType[lang],
      description: s.metaDescription[lang],
      url,
      provider: {
        "@type": "Organization",
        "@id": `${company.url}/#organization`,
        name: company.name,
        legalName: company.legalName,
        url: company.url,
      },
      areaServed: [
        { "@type": "Country", name: lang === "es" ? "Perú" : "Peru" },
        ...company.serviceCities.map((city) => ({ "@type": "City", name: city })),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: company.name, item: `${company.url}/${lang}` },
        {
          "@type": "ListItem",
          position: 2,
          name: desarrolloTexto.breadcrumb[lang],
          item: `${company.url}${madre}`,
        },
        { "@type": "ListItem", position: 3, name: s.corto[lang], item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q[lang],
        acceptedAnswer: { "@type": "Answer", text: f.a[lang] },
      })),
    },
  ];

  return (
    <>
      <ScrollProgress />
      <Navbar lang={lang} dict={dict} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-6xl px-6 sm:px-8">
        <section className="pb-16 pt-32 sm:pt-40">
          <nav aria-label="breadcrumb" className="text-sm text-muted">
            <a href={`/${lang}`} className="hover:text-foreground">
              {company.name}
            </a>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <a href={madre} className="hover:text-foreground">
              {desarrolloTexto.breadcrumb[lang]}
            </a>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-foreground">{s.corto[lang]}</span>
          </nav>
          <h1 className="mt-8 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            {s.h1[lang]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{s.intro[lang]}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              {t.ctaPrimary[lang]}
            </a>
            <a
              href={s.slug === "paginas-web-peru" ? `/${lang}/disenos` : madre}
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent"
            >
              {s.slug === "paginas-web-peru" ? disenosTexto.verTodos[lang] : t.ctaSecondary[lang]}
            </a>
          </div>
        </section>

        {/* Para quién es */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight">{s.paraTiTitulo[lang]}</h2>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {s.paraTi.map((item) => (
                <li key={item.es} className="flex gap-3 leading-relaxed">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-1 shrink-0 text-accent"
                    aria-hidden
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {item[lang]}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Qué incluye */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight">{s.incluyeTitulo[lang]}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {s.incluye.map((item, i) => (
              <Reveal key={item.title.es} delay={i * 60}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card/50 p-6">
                  <ServiceIcon name={item.icon} />
                  <div>
                    <h3 className="font-semibold">{item.title[lang]}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.body[lang]}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Productos que lo respaldan */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight">{s.pruebaTitulo[lang]}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{s.pruebaTexto[lang]}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productos.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <li className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card/50 p-5">
                  <Image
                    src={p.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 shrink-0 rounded-xl border border-border object-contain"
                  />
                  <div>
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{p.tagline[lang]}</p>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        {t.visitar[lang]} {p.name}
                      </a>
                    )}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Cómo trabajamos */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight">{t.stepsTitle[lang]}</h2>
          </Reveal>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((paso, i) => (
              <Reveal key={paso.icon} delay={i * 90}>
                <li className="relative h-full rounded-2xl border border-border bg-card/50 p-6">
                  <span className="absolute right-5 top-5 text-4xl font-bold text-border">
                    {i + 1}
                  </span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon name={paso.icon} />
                  </span>
                  <h3 className="mt-4 font-semibold">{paso.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{paso.body[lang]}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Preguntas */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight">{t.faqTitle[lang]}</h2>
          </Reveal>
          <Reveal delay={80}>
            <Faq lang={lang} items={s.faqs} />
          </Reveal>
        </section>

        {/* Cierre */}
        <section className="pb-16 pt-8">
          <Reveal direction="zoom">
            <div className="relative overflow-hidden rounded-3xl border border-[#38BDF8]/30 bg-[radial-gradient(circle_at_50%_26%,#172554_0%,#0B1120_64%,#070A12_100%)] px-8 py-14 text-center">
              <div className="relative flex flex-col items-center">
                <SonarLogo size="sm" className="mb-6" />
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {s.cierreTitulo[lang]}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-muted">{t.closingBody[lang]}</p>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
                >
                  {t.ctaPrimary[lang]}
                </a>
                <p className="mt-5 text-xs text-muted">
                  {lang === "es"
                    ? "¿No es para ti pero conoces un negocio que necesita esto? "
                    : "Know a business that needs this? "}
                  <a
                    href={`/${lang}/referidos`}
                    className="font-semibold text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
                  >
                    {lang === "es"
                      ? "Refiérelo y gana 10% (hasta S/ 1,000) →"
                      : "Refer them & earn 10% (up to S/ 1,000) →"}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Otros servicios */}
        <nav aria-label={t.otrosTitle[lang]} className="pb-24 text-sm text-muted">
          <span className="font-semibold text-foreground">{t.otrosTitle[lang]}:</span>{" "}
          {otros.map((o, i) => (
            <span key={o.slug}>
              {i > 0 && " · "}
              <a href={`/${lang}/${o.slug}`} className="text-accent hover:underline">
                {o.corto[lang]}
              </a>
            </span>
          ))}
        </nav>
      </main>

      <SiteFooter lang={lang} dict={dict} />
      <WhatsAppFab number={company.whatsapp} label={dict.contact.whatsapp} />
    </>
  );
}
