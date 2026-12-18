import Image from "next/image";
import type { Dictionary, Locale } from "@/dictionaries";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  lang,
  dict,
  variant = "personal",
}: {
  project: Project;
  lang: Locale;
  dict: Dictionary;
  /** "company": vitrina de la empresa — chip de para quién es, sin «Rol». */
  variant?: "company" | "personal";
}) {
  const isCompany = variant === "company";
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_8px_30px_-10px_var(--accent)]"
      style={{ ["--accent" as string]: project.accent }}
    >
      <span
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: project.accent }}
        aria-hidden
      />
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Image
            src={project.icon}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-xl border border-border object-contain"
          />
          <h3 className="text-lg font-semibold">{project.name}</h3>
        </div>
        {isCompany ? (
          <span
            className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
            style={{ borderColor: `${project.accent}66`, color: project.accent }}
          >
            {project.audience[lang]}
          </span>
        ) : (
          <span className="font-mono text-xs text-muted">{project.year}</span>
        )}
      </div>

      <p className="mt-3 text-sm font-medium" style={{ color: project.accent }}>
        {project.tagline[lang]}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {project.description[lang]}
      </p>

{!isCompany && (
              <p className="mt-4 text-xs text-muted">
        <span className="font-semibold text-foreground">
          {dict.products.roleLabel}:
        </span>{" "}
        {project.role[lang]}
      </p>
      )}

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-border px-2.5 py-1 text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      {(project.url || project.repo) && (
        <div className="mt-5 flex gap-4 text-sm font-medium">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              {dict.products.visit} →
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-foreground"
            >
              {dict.products.code}
            </a>
          )}
        </div>
      )}
    </article>
  );
}
