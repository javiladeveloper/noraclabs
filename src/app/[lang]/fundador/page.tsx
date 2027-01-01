import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { projects } from "@/data/projects";
import { profile, experience, skills } from "@/data/profile";
import { company } from "@/data/company";
import { metrics } from "@/data/highlights";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SkillGraph } from "@/components/SkillGraph";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { SiteFooter } from "@/components/SiteFooter";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/fundador">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.founderTitle,
    description: dict.meta.founderDescription,
    alternates: {
      canonical: `/${lang}/fundador`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/fundador`])),
        "x-default": "/es/fundador",
      },
    },
    openGraph: {
      url: `/${lang}/fundador`,
      title: dict.meta.founderTitle,
      description: dict.meta.founderDescription,
      images: [{ url: "/og.png", width: 1408, height: 768 }],
      type: "profile",
      siteName: "Norac Labs",
      locale: lang === "es" ? "es_PE" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.founderTitle,
      description: dict.meta.founderDescription,
      images: ["/og.png"],
    },
  };
}

/**
 * El fundador (2026-12-16): lo que antes era la home — perfil, mapa de
 * habilidades, experiencia, CV — y los proyectos que no están en la vitrina.
 */
export default async function Fundador({
  params,
}: PageProps<"/[lang]/fundador">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const f = dict.founder;
  const resume = profile.resume[lang];
  const others = projects.filter((p) => !p.showcase);
  const url = `${company.url}/${lang}/fundador`;
  const personJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${company.url}/es/fundador#person`,
      name: profile.fullName,
      alternateName: profile.name,
      jobTitle: f.role,
      description: dict.meta.founderDescription,
      url,
      image: `${company.url}/portrait.png`,
      email: profile.email,
      nationality: profile.nationality[lang],
      knowsAbout: skills,
      worksFor: {
        "@type": "Organization",
        "@id": `${company.url}/#organization`,
        name: company.name,
        url: company.url,
      },
      sameAs: [profile.socials.linkedin, profile.socials.github].filter(Boolean),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: company.name, item: `${company.url}/${lang}` },
        { "@type": "ListItem", position: 2, name: dict.nav.founder, item: url },
      ],
    },
  ];

  return (
    <>
      <ScrollProgress />
      <Navbar lang={lang} dict={dict} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <main className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Presentación */}
        <section className="grid items-center gap-10 py-20 md:grid-cols-[1.5fr_1fr]">
          <div>
            <a
              href={`/${lang}`}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              ← {f.back}
            </a>
            <p className="mt-8 text-sm font-medium text-accent">{f.eyebrow}</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              {f.name}
            </h1>
            <p className="mt-2 text-lg text-muted">{f.role}</p>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">{f.body2}</p>
            {resume && (
              <a
                href={resume}
                target="_blank"
                rel="noreferrer"
                className="btn-shine mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.04]"
              >
                {dict.nav.resume}
              </a>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-card/50 p-6">
            <div className="mx-auto mb-5 w-36 rounded-2xl bg-gradient-to-br from-accent via-violet-500 to-fuchsia-500 p-[2px] shadow-[0_16px_50px_-18px_var(--accent)]">
              <div className="relative aspect-square overflow-hidden rounded-[calc(1rem-2px)]">
                <Image
                  src="/portrait.png"
                  alt={profile.fullName}
                  fill
                  priority
                  sizes="9rem"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="text-center text-sm font-semibold">{profile.fullName}</p>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                { l: f.labelLocation, v: profile.location[lang] },
                { l: f.labelNationality, v: profile.nationality[lang] },
                { l: f.labelLanguages, v: profile.languages[lang] },
              ].map((row) => (
                <div key={row.l} className="flex flex-col">
                  <dt className="text-xs text-muted/70">{row.l}</dt>
                  <dd>{row.v}</dd>
                </div>
              ))}
              <div className="flex flex-col">
                <dt className="text-xs text-muted/70">{f.labelEmail}</dt>
                <dd>
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Cifras de la carrera */}
        <Reveal>
          <section className="grid grid-cols-2 gap-6 border-t border-border py-12 sm:grid-cols-4">
            {metrics.map((m) => (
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

        {/* Mapa de habilidades */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{f.skillsTitle}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">{f.skillsHint}</p>
            <div className="mt-6">
              <SkillGraph lang={lang} />
            </div>
          </Reveal>
        </section>

        {/* Experiencia */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">
              {f.experienceTitle}
            </h2>
          </Reveal>
          <div className="mt-10 ml-2 border-l border-border">
            {experience.map((item, i) => (
              <Reveal key={item.company} delay={i * 60} direction="left">
                <div className="relative pb-10 pl-8 last:pb-0">
                  <span
                    className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background"
                    style={{ background: "var(--accent)" }}
                    aria-hidden
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{item.role[lang]}</h3>
                    <span className="text-xs text-muted">
                      {item.start} — {item.end || f.present}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-accent">{item.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description[lang]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Otros proyectos */}
        <section className="border-t border-border py-20">
          <Reveal>
            <h2 className="text-sm font-semibold text-accent">{f.otherTitle}</h2>
            <p className="mt-2 text-2xl font-bold tracking-tight">
              {f.otherSubtitle}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {others.map((project, i) => (
              <Reveal key={project.slug} delay={i * 60} className="h-full">
                <ProjectCard project={project} lang={lang} dict={dict} />
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
