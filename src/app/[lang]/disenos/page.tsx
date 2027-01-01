import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/dictionaries";
import { company } from "@/data/company";
import { disenos, disenosTexto as t } from "@/data/disenos";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { VideoDiseno } from "@/components/VideoDiseno";
import { WhatsAppFab } from "@/components/WhatsAppFab";

const RUTA = "/disenos";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/disenos">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const images = [{ url: "/disenos/video/ropa.jpg", width: 1120, height: 700 }];
  return {
    title: t.metaTitle[lang],
    description: t.metaDescription[lang],
    alternates: {
      canonical: `/${lang}${RUTA}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${RUTA}`])),
        "x-default": `/es${RUTA}`,
      },
    },
    openGraph: {
      url: `/${lang}${RUTA}`,
      title: t.metaTitle[lang],
      description: t.metaDescription[lang],
      images,
      type: "website",
      siteName: "Norac Labs",
      locale: lang === "es" ? "es_PE" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t.metaTitle[lang],
      description: t.metaDescription[lang],
      images: ["/disenos/video/ropa.jpg"],
    },
  };
}

/** Diseños de muestra por rubro: cada uno ocupa la pantalla y el siguiente se monta encima. */
export default async function Disenos({ params }: PageProps<"/[lang]/disenos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const whatsapp = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(t.whatsappText[lang])}`;

  return (
    <>
      <Navbar lang={lang} dict={dict} />
      <main>
        <section className="mx-auto max-w-6xl px-6 pb-14 pt-16 sm:px-8 sm:pt-24">
          <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-tighter sm:text-8xl">
            {t.h1[lang]}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.intro[lang]}</p>
          <ul className="mt-9 flex flex-wrap gap-2.5">
            {disenos.map((d) => (
              <li key={d.slug}>
                <a
                  href={`/disenos/${d.slug}`}
                  className="block rounded-full px-5 py-3 font-semibold transition-transform duration-150 active:scale-95"
                  style={{ background: d.fondo, color: d.tinta }}
                >
                  {d.rubro[lang]}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {disenos.map((d) => (
          <section
            key={d.slug}
            className="sticky top-0 flex min-h-svh items-center overflow-hidden rounded-t-[2rem] pb-10 pt-24"
            style={{ background: d.fondo, color: d.tinta }}
          >
            <a
              href={`/disenos/${d.slug}`}
              className="group mx-auto grid w-full max-w-7xl items-center gap-7 px-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12"
            >
              <span className="order-2 lg:order-1">
                <h2 className="text-4xl font-bold leading-none tracking-tighter sm:text-6xl lg:text-5xl xl:text-[3.5rem]">
                  {d.rubro[lang]}
                </h2>
                <span className="mt-4 block max-w-md text-lg leading-snug">{d.texto[lang]}</span>
                <span
                  className="mt-6 inline-flex rounded-full px-6 py-3.5 font-semibold transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
                  style={{ background: d.tinta, color: d.fondo }}
                >
                  {t.probar[lang]} {d.marca}
                </span>
              </span>
              <VideoDiseno
                slug={d.slug}
                className="order-1 h-auto w-full rounded-2xl shadow-2xl transition-transform duration-500 ease-out group-hover:scale-[1.02] lg:order-2"
              />
            </a>
          </section>
        ))}

        <section className="relative rounded-t-[2rem] bg-background px-6 py-28 text-center">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-7xl">{t.cierreTitulo[lang]}</h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted">{t.cierreTexto[lang]}</p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center rounded-full bg-[#25D366] px-7 py-3.5 font-semibold text-black transition-transform hover:scale-105"
          >
            {t.cta[lang]}
          </a>
        </section>
      </main>
      <div className="relative bg-background">
        <SiteFooter lang={lang} dict={dict} />
      </div>
      <WhatsAppFab number={company.whatsapp} label={dict.contact.whatsapp} />
    </>
  );
}
