import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/dictionaries";
import { disenosTexto } from "@/data/disenos";
import { LangSwitcher } from "./LangSwitcher";

export function Navbar({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const links = [
    { href: `/${lang}#productos`, label: dict.nav.products },
    { href: `/${lang}#por-que`, label: dict.nav.why },
    { href: `/${lang}/desarrollo-de-software`, label: dict.nav.custom },
    { href: `/${lang}/disenos`, label: disenosTexto.nav[lang] },
    { href: `/${lang}/referidos`, label: dict.nav.referrals },
    { href: `/${lang}/fundador`, label: dict.nav.founder },
    { href: `/${lang}#contacto`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight"
        >
          <Image
            src="/logo-norac.svg"
            unoptimized
            alt="Norac Labs"
            width={28}
            height={28}
            className="h-7 w-7"
          />
          Norac Labs
        </Link>
        <div className="hidden items-center gap-5 text-sm text-muted lg:flex xl:gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
        <LangSwitcher current={lang} />
      </nav>
    </header>
  );
}
