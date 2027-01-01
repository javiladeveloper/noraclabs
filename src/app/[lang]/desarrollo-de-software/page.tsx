import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { projects } from "@/data/projects";
import { steps } from "@/data/content";
import { company } from "@/data/company";
import {
  desarrolloFaqs,
  desarrolloMeta,
  desarrolloQueHacemos,
  desarrolloServicios,
  desarrolloStack,
  desarrolloTexto as t,
} from "@/data/desarrollo";
import { servicioPorSlug } from "@/data/servicios";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Icon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { SonarLogo } from "@/components/SonarLogo";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";

const RUTA = "/desarrollo-de-software";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/desarrollo-de-software">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: desarrolloMeta.title[lang],
    description: desarrolloMeta.description[lang],
    alternates: {
      canonical: `/${lang}${RUTA}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${RUTA}`])),
        "x-default": `/es${RUTA}`,
      },
    },
    openGraph: {
      url: `/${lang}${RUTA}`,
      title: desarrolloMeta.title[lang],
      description: desarrolloMeta.description[lang],
      images: [{ url: "/og.png", width: 1408, height: 768 }],
      type: "website",
      siteName: "Norac Labs",
      locale: lang === "es" ? "es_PE" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: desarrolloMeta.title[lang],
      description: desarrolloMeta.description[lang],
      images: ["/og.png"],
    },
  };
}

/**
 * Desarrollo de software a medida (2026-12-25, SEO). La home habla de los
 * productos; esta página es la que debe salir cuando buscan «empresa de
 * desarrollo de software» en Perú o en Tacna.
 */
export default async function DesarrolloDeSoftware({
  params,
}: PageProps<"/[lang]/desarrollo-de-software">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const productos = projects.filter((p) => p.showcase);
  const whatsapp = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(t.whatsappText[lang])}`;
  const url = `${company.url}/${lang}${RUTA}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t.h1[lang],
      serviceType: lang === "es" ? "Desarrollo de software a medida" : "Custom software development",
      description: desarrolloMeta.description[lang],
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
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t.servicesTitle[lang],
        itemListElement: desarrolloServicios.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title[lang],
            description: s.body[lang],
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: company.name, item: `${company.url}/${lang}` },
        { "@type": "ListItem", position: 2, name: t.breadcrumb[lang], item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: desarrolloFaqs.map((f) => ({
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
        {/* Encabezado */}
        <section className="pb-16 pt-32 sm:pt-40">
          <nav aria-label="breadcrumb" className="text-sm text-muted">
            <a href={`/${lang}`} className="hover:text-foreground">
              {company.name}
            </a>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-foreground">{t.breadcrumb[lang]}</span>
          </nav>
          <p className="mt-8 text-sm font-medium text-muted">{t.eyebrow[lang]}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            {t.h1[lang]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {t.intro[lang]}
          </p>
          <ul className="mt-8 flex max-w-3xl flex-wrap gap-2" aria-label={t.servicesTitle[lang]}>
            {desarrolloQueHacemos.map((item) => (
              <li
                key={item.es}
                className="rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-sm font-medium text-foreground"
              >
                {item[lang]}
              </li>
            ))}
          </ul>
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
              href={`/${lang}#contacto`}
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent"
            >
              {t.ctaSecondary[lang]}
            </a>
          </div>
        </section>

        {/* Qué desarrollamos */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{t.servicesTitle[lang]}</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {t.servicesSubtitle[lang]}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {desarrolloServicios.map((s, i) => (
              <Reveal key={s.title.es} delay={i * 60}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card/50 p-6">
                  <ServiceIcon name={s.icon} />
                  <div>
                    <h3 className="font-semibold">{s.title[lang]}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.body[lang]}</p>
                    {s.pagina && (
                      <a
                        href={`/${lang}/${s.pagina}`}
                        className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        {servicioPorSlug(s.pagina)?.corto[lang]}
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Lo que ya construimos */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{t.proofTitle[lang]}</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">{t.proofSubtitle[lang]}</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{t.proofBody[lang]}</p>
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
                    <h3 className="font-semibold">
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noreferrer" className="hover:text-accent">
                          {p.name}
                        </a>
                      ) : (
                        p.name
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{p.tagline[lang]}</p>
                    <p className="mt-2 text-xs font-medium" style={{ color: p.accent }}>
                      {p.audience[lang]}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Con qué lo construimos */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{t.stackTitle[lang]}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{t.stackBody[lang]}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {desarrolloStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Cómo trabajamos */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{t.stepsTitle[lang]}</h2>
          </Reveal>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.icon} delay={i * 90}>
                <li className="relative h-full rounded-2xl border border-border bg-card/50 p-6">
                  <span className="absolute right-5 top-5 text-4xl font-bold text-border">
                    {i + 1}
                  </span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="mt-4 font-semibold">{s.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body[lang]}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Preguntas */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{t.faqTitle[lang]}</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">{t.faqSubtitle[lang]}</p>
          </Reveal>
          <Reveal delay={80}>
            <Faq lang={lang} items={desarrolloFaqs} />
          </Reveal>
        </section>

        {/* Cierre */}
        <section className="pb-24 pt-8">
          <Reveal direction="zoom">
            <div className="relative overflow-hidden rounded-3xl border border-[#38BDF8]/30 bg-[radial-gradient(circle_at_50%_26%,#172554_0%,#0B1120_64%,#070A12_100%)] px-8 py-14 text-center">
              <div className="relative flex flex-col items-center">
                <SonarLogo size="sm" className="mb-6" />
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {t.closingTitle[lang]}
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
                    ? "¿Conoces un negocio que necesita software, web o IA? "
                    : "Know a business that needs custom software, a website or AI? "}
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
      </main>

      <SiteFooter lang={lang} dict={dict} />
      <WhatsAppFab number={company.whatsapp} label={dict.contact.whatsapp} />
    </>
  );
}
