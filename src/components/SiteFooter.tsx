import Image from "next/image";
import type { Dictionary, Locale } from "@/dictionaries";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

/** Pie de página de la empresa: razón social, RUC, dirección y productos. */
export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const showcase = projects.filter((p) => p.showcase);

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 text-sm text-muted sm:grid-cols-[1.4fr_1fr_1fr] sm:px-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo-norac.svg"
              unoptimized
              alt="Norac Labs"
              width={28}
              height={28}
              className="h-7 w-7"
            />
            <span className="font-semibold text-foreground">{company.name}</span>
          </div>
          <p className="text-xs">
            {company.legalName} · RUC {company.ruc}
          </p>
          <p className="text-xs">{company.address}</p>
          <p className="mt-2 text-xs">
            © 2026 {company.name}. {dict.footer.rights}
          </p>
        </div>

        <div>
          <p className="font-semibold text-foreground">{dict.footer.products}</p>
          <ul className="mt-3 space-y-2">
            {showcase.map((p) => (
              <li key={p.slug}>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    {p.name}
                  </a>
                ) : (
                  <span>{p.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-foreground">{dict.nav.contact}</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                WhatsApp {company.whatsappLabel}
              </a>
            </li>
            <li>
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-foreground"
              >
                {company.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="transition-colors hover:text-foreground"
              >
                {company.email}
              </a>
            </li>
            {profile.socials.linkedin && (
              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
              </li>
            )}
            <li>
              <a
                href={`/${lang}/desarrollo-de-software`}
                className="transition-colors hover:text-foreground"
              >
                {dict.nav.custom}
              </a>
            </li>
            <li>
              <a
                href={`/${lang}/fundador`}
                className="transition-colors hover:text-foreground"
              >
                {dict.nav.founder}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
