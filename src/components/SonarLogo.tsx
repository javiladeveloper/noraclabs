/**
 * Emblema oficial animado de Norac Labs: ícono N dentro de un cuadrado
 * redondeado con borde celeste brillante y ondas sonar concéntricas
 * (mismo sello visual de los reels oficiales de Norac Labs).
 */
export function SonarLogo({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? { box: "h-14 w-14 rounded-2xl border-2", icon: 34, ring: "h-16 w-16" }
      : size === "lg"
        ? { box: "h-28 w-28 rounded-[28px] border-[3px]", icon: 64, ring: "h-32 w-32" }
        : { box: "h-24 w-24 rounded-3xl border-[3px]", icon: 54, ring: "h-28 w-28" };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-label="Norac Labs"
    >
      {/* Ondas sonar concéntricas 100% centradas por flexbox */}
      <span
        aria-hidden
        className={`sonar-ring sonar-ring-1 pointer-events-none absolute rounded-full border-2 border-[#38BDF8] ${dims.ring}`}
      />
      <span
        aria-hidden
        className={`sonar-ring sonar-ring-2 pointer-events-none absolute rounded-full border-2 border-[#6366F1] ${dims.ring}`}
      />
      <span
        aria-hidden
        className={`sonar-ring sonar-ring-3 pointer-events-none absolute rounded-full border border-[#38BDF8]/80 ${dims.ring}`}
      />

      {/* Emblema N con halo luminoso */}
      <div
        className={`sonar-emblem relative z-10 flex items-center justify-center border-[#38BDF8] bg-[#0F172A] shadow-[0_0_40px_rgba(56,189,248,0.42)] ${dims.box}`}
      >
        <svg
          viewBox="0 0 64 64"
          width={dims.icon}
          height={dims.icon}
          aria-hidden
        >
          <path
            d="M12 52V12h11l18 24V12h11v40H41L23 28v24H12z"
            fill="#6366F1"
          />
          <path
            d="M12 12h11l18 24v16L23 28V12z"
            fill="#38BDF8"
          />
        </svg>
      </div>
    </div>
  );
}
