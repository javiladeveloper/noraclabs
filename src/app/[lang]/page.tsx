import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { services } from "@/data/highlights";
import { steps } from "@/data/content";
import { company, companyFaqs, companyMetrics, pillars } from "@/data/company";
import { servicios } from "@/data/servicios";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TiltCard } from "@/components/TiltCard";
import { HeroOrbit } from "@/components/HeroOrbit";
import { SonarLogo } from "@/components/SonarLogo";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ContactForm } from "@/components/ContactForm";
import { CountUp } from "@/components/CountUp";
import { Icon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { SiteFooter } from "@/components/SiteFooter";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": "/es",
      },
    },
    openGraph: {
      url: `/${lang}`,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [{ url: "/og.png", width: 1408, height: 768 }],
      type: "website",
      siteName: "Norac Labs",
      locale: lang === "es" ? "es_PE" : "en_US",
    },
  };
}

/**
 * Home de la EMPRESA (2026-12-16). Antes era el portafolio personal de Jonathan;
 * eso vive ahora en /fundador. Aquí: qué hace Norac Labs, sus productos, por qué
 * elegirla, software a medida y contacto.
 */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const showcase = projects.filter((p) => p.showcase);
  const [featured, ...rest] = showcase;

  const orbitProducts = showcase.map((p) => ({
    slug: p.slug,
    name: p.name,
    icon: p.icon,
    accent: p.accent,
    label: p.audience[lang],
    stat: p.tagline[lang],
    cta: dict.hero.orbitCta,
    href: `#producto-${p.slug}`,
  }));

  const titleWords = dict.hero.title.split(" ");
  const afterTitle = 140 + titleWords.length * 80;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: companyFaqs.map((f) => ({
      "@type": "Question",
      name: f.q[lang],
      acceptedAnswer: { "@type": "Answer", text: f.a[lang] },
    })),
  };

  return (
    <>
      <ScrollProgress />
      <Navbar lang={lang} dict={dict} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Hero */}
        <section className="relative flex min-h-[86vh] items-center py-20">
          <div
            className="full-bleed pointer-events-none absolute inset-y-0 -z-10 overflow-hidden"
            aria-hidden
          >
            <Image
              src="/hero.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
            />
            <div
              className="orb orb-a left-[8%] top-16 h-96 w-96 opacity-35"
              style={{ background: "var(--accent)" }}
            />
            <div
              className="orb orb-b right-[6%] bottom-8 h-80 w-80 opacity-25"
              style={{ background: "#d946ef" }}
            />
          </div>

          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div>
              {/* La empresa primero (2026-10-05): Apple verifica que el sitio sea de
                  la organización (migración de la cuenta de desarrollador). */}
              <p className="hero-rise text-sm font-medium text-muted">
                {dict.hero.empresa}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
                {/* El espacio va FUERA de la palabra: dentro de un inline-block
                    el espacio final se recorta y las palabras salen pegadas. */}
                {titleWords.map((w, i) => (
                  <Fragment key={`${w}-${i}`}>
                    <span
                      className="word-rise"
                      style={{ ["--word-delay" as string]: `${140 + i * 80}ms` }}
                    >
                      {w}
                    </span>
                    {i < titleWords.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </h1>
              <p
                className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-muted"
                style={{ ["--rise-delay" as string]: `${afterTitle}ms` }}
              >
                {dict.hero.tagline}
              </p>
              <div
                className="hero-rise mt-8 flex flex-wrap items-center gap-3.5"
                style={{ ["--rise-delay" as string]: `${afterTitle + 120}ms` }}
              >
                <a
                  href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
                    lang === "es"
                      ? "Hola Norac Labs, quiero solicitar una demo para mi negocio."
                      : "Hi Norac Labs, I would like to request a demo for my business.",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.04]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M17.5 14.4c-.3-.15-1.7-.84-2-.94-.26-.1-.46-.15-.65.15-.2.3-.75.94-.92 1.13-.17.2-.34.22-.63.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.34.44-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.57-.9-2.15-.24-.56-.48-.48-.65-.49h-.56c-.2 0-.5.07-.77.37-.26.3-1 .98-1 2.4 0 1.4 1.02 2.76 1.17 2.95.15.2 2.02 3.08 4.9 4.32.68.3 1.22.47 1.63.6.69.22 1.31.19 1.8.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.27-.19-.56-.34zM12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2z" />
                  </svg>
                  {lang === "es" ? "Pedir demo por WhatsApp" : "Request WhatsApp demo"}
                </a>
                <a
                  href="#productos"
                  className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent"
                >
                  {dict.hero.ctaProducts}
                </a>
              </div>
              {/* Proof strip visible en primer pantallazo móvil (CRO) + acceso a Referidos 10% */}
              <div
                className="hero-rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted"
                style={{ ["--rise-delay" as string]: `${afterTitle + 200}ms` }}
              >
                <span className="font-medium text-foreground/90">
                  {lang === "es"
                    ? "✓ +80 clínicas activas · 6 sistemas propios · RUC 20616346548"
                    : "✓ 80+ active clinics · 6 own SaaS products · Peru & LATAM"}
                </span>
                <a
                  href={`/${lang}/referidos`}
                  className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  {lang === "es"
                    ? "¿Conoces a un negocio? Gana 10% →"
                    : "Know a business? Earn 10% →"}
                </a>
              </div>
            </div>

            <HeroOrbit
              products={orbitProducts}
              hub={{ src: "/logo-norac.svg", alt: "Norac Labs" }}
            />
          </div>
        </section>

        {/* Cifras de la empresa */}
        <Reveal>
          <section className="grid grid-cols-2 gap-6 border-t border-border py-12 sm:grid-cols-4">
            {companyMetrics.map((m) => (
              <div key={m.value} className="text-center sm:text-left">
                <div className="text-3xl font-bold tracking-tight text-accent sm:text-4xl">
                  <CountUp value={m.value} />
                </div>
                <div className="mt-1 text-xs leading-snug text-muted">
                  {m.label[lang]}
                </div>
              </div>
            ))}
          </section>
        </Reveal>

        {/* Productos */}
        <section
          id="productos"
          className="scroll-mt-24 border-t border-border py-20"
        >
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">
              {dict.products.title}
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {dict.products.subtitle}
            </p>
          </Reveal>

          {/* Sania, el producto principal */}
          {featured && (
            <Reveal delay={60}>
              <article
                id={`producto-${featured.slug}`}
                className="relative mt-10 scroll-mt-28 overflow-hidden rounded-3xl border bg-card p-8 sm:p-10"
                style={{
                  borderColor: `${featured.accent}66`,
                  boxShadow: `0 30px 80px -40px ${featured.accent}`,
                }}
              >
                <div
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
                  style={{ background: featured.accent }}
                  aria-hidden
                />
                <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr]">
                  <div>
                    <p
                      className="text-xs font-semibold"
                      style={{ color: featured.accent }}
                    >
                      {dict.products.featured}
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                      <Image
                        src={featured.icon}
                        alt=""
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-2xl border border-border object-contain"
                      />
                      <div>
                        <h3 className="text-2xl font-bold">{featured.name}</h3>
                        <p className="text-sm text-muted">
                          {featured.audience[lang]}
                        </p>
                      </div>
                    </div>
                    <p className="mt-6 text-xl font-semibold leading-snug">
                      {featured.tagline[lang]}
                    </p>
                    <p className="mt-4 leading-relaxed text-muted">
                      {featured.description[lang]}
                    </p>
                    {featured.url && (
                      <a
                        href={featured.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.04]"
                        style={{ background: featured.accent }}
                      >
                        {dict.products.visit} {featured.name}
                      </a>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border bg-background/40 p-6">
                    <div>
                      <div
                        className="text-5xl font-bold tracking-tight"
                        style={{ color: featured.accent }}
                      >
                        <CountUp value="+80" />
                      </div>
                      <p className="mt-1 text-sm text-muted">
                        {dict.products.featuredStat}
                      </p>
                    </div>
                    <ul className="space-y-3 text-sm">
                      {dict.products.saniaFeatures.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={featured.accent}
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="mt-0.5 shrink-0"
                            aria-hidden
                          >
                            <path d="M5 12.5 10 17 19 7" />
                          </svg>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          <div
            className={`mt-6 grid gap-6 ${rest.length % 2 === 0 ? "md:grid-cols-2" : "md:grid-cols-3"}`}
          >
            {rest.map((project, i) => (
              <Reveal
                key={project.slug}
                delay={i * 70}
                direction="zoom"
                className="h-full"
              >
                <div id={`producto-${project.slug}`} className="h-full scroll-mt-28">
                  <TiltCard>
                    <ProjectCard
                      project={project}
                      lang={lang}
                      dict={dict}
                      variant="company"
                    />
                  </TiltCard>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Por qué Norac Labs */}
        <section id="por-que" className="scroll-mt-24 border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{dict.why.title}</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {dict.why.subtitle}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {pillars.map((b, i) => (
              <Reveal key={b.icon} delay={i * 70}>
                <div className="flex h-full gap-5 rounded-2xl border border-border bg-card/50 p-6">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon name={b.icon} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{b.title[lang]}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {b.body[lang]}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Software a medida */}
        <section id="a-medida" className="scroll-mt-24 border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{dict.custom.title}</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {dict.custom.subtitle}
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              {dict.custom.body}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.icon} delay={i * 70}>
                <div className="flex h-full gap-4 rounded-2xl border border-border bg-card/50 p-6">
                  <ServiceIcon name={s.icon} />
                  <div>
                    <h3 className="font-semibold">{s.title[lang]}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {s.body[lang]}
                    </p>
                    {s.href && s.linkLabel && (
                      <a
                        href={`/${lang}${s.href}`}
                        className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        {s.linkLabel[lang]} →
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`/${lang}/desarrollo-de-software`}
                className="inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent"
              >
                {dict.custom.cta} →
              </a>
              {servicios.map((srv) => (
                <a
                  key={srv.slug}
                  href={`/${lang}/${srv.slug}`}
                  className="inline-flex rounded-full border border-border/70 bg-card/40 px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  {srv.corto[lang]}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <h3 className="mt-16 text-lg font-semibold">{dict.custom.stepsTitle}</h3>
          </Reveal>
          {/* Es una secuencia real: por eso los pasos van numerados. */}
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.icon} delay={i * 90}>
                <li className="relative h-full rounded-2xl border border-border bg-card/50 p-6">
                  <span className="absolute right-5 top-5 text-4xl font-bold text-border">
                    {i + 1}
                  </span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon name={s.icon} />
                  </span>
                  <h4 className="mt-4 font-semibold">{s.title[lang]}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.body[lang]}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Quién está detrás */}
        <section className="border-t border-border py-20">
          <Reveal>
            <div className="grid items-center gap-8 rounded-3xl border border-border bg-card/50 p-8 sm:grid-cols-[auto_1fr] sm:p-10">
              <div className="mx-auto w-32 rounded-2xl bg-gradient-to-br from-accent via-violet-500 to-fuchsia-500 p-[2px] sm:mx-0">
                <div className="relative aspect-square overflow-hidden rounded-[calc(1rem-2px)]">
                  <Image
                    src="/portrait.png"
                    alt={profile.fullName}
                    fill
                    sizes="8rem"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-accent">
                  {dict.founder.title}
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                  {dict.founder.body}
                </p>
                <a
                  href={`/${lang}/fundador`}
                  className="mt-6 inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent"
                >
                  {dict.founder.cta}
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{dict.faq.title}</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {dict.faq.subtitle}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <Faq lang={lang} items={companyFaqs} />
          </Reveal>
        </section>

        {/* CTA */}
        <section className="py-16">
          <Reveal direction="zoom">
            <div className="relative overflow-hidden rounded-3xl border border-[#38BDF8]/30 bg-[radial-gradient(circle_at_50%_26%,#172554_0%,#0B1120_64%,#070A12_100%)] px-8 py-16 text-center">
              <div className="relative flex flex-col items-center">
                <SonarLogo size="md" className="mb-7" />
                <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
                  {dict.cta.title}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-muted">{dict.cta.body}</p>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M17.5 14.4c-.3-.15-1.7-.84-2-.94-.26-.1-.46-.15-.65.15-.2.3-.75.94-.92 1.13-.17.2-.34.22-.63.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.34.44-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.57-.9-2.15-.24-.56-.48-.48-.65-.49h-.56c-.2 0-.5.07-.77.37-.26.3-1 .98-1 2.4 0 1.4 1.02 2.76 1.17 2.95.15.2 2.02 3.08 4.9 4.32.68.3 1.22.47 1.63.6.69.22 1.31.19 1.8.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.27-.19-.56-.34zM12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2z" />
                  </svg>
                  {dict.cta.button}
                </a>
                <p className="mt-5 text-xs text-muted">
                  {lang === "es"
                    ? "¿Conoces a un negocio que necesita web, sistema o IA? "
                    : "Know a business that needs a website, software or AI? "}
                  <a
                    href={`/${lang}/referidos`}
                    className="font-semibold text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
                  >
                    {lang === "es"
                      ? "Recomiéndalo y gana 10% por referido →"
                      : "Refer them and earn 10% commission →"}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Contacto */}
        <section id="contacto" className="scroll-mt-24 border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{dict.contact.title}</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {dict.contact.subtitle}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {dict.contact.body}
            </p>
            <ContactForm
              dict={dict}
              email={company.email}
              whatsapp={company.whatsapp}
              formKey={profile.web3formsKey}
            />
          </Reveal>
        </section>
      </main>

      <SiteFooter lang={lang} dict={dict} />
      <WhatsAppFab number={company.whatsapp} label={dict.contact.whatsapp} />
    </>
  );
}
