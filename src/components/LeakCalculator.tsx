"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/dictionaries";

type ReplySpeed = "fast" | "medium" | "slow";

export function LeakCalculator({
  lang,
  whatsapp,
}: {
  lang: Locale;
  whatsapp: string;
}) {
  const isEs = lang === "es";
  const [dailyChats, setDailyChats] = useState(35);
  const [avgTicket, setAvgTicket] = useState(250);
  const [replySpeed, setReplySpeed] = useState<ReplySpeed>("slow");
  const [usesExcel, setUsesExcel] = useState(true);
  const [runsAds, setRunsAds] = useState(true);

  const metrics = useMemo(() => {
    // Tasa conservadora de compradores reales en WhatsApp (~14%) y fuga según demora
    const monthlyChats = dailyChats * 26;
    const realBuyers = monthlyChats * 0.14;
    const dropRate =
      replySpeed === "fast" ? 0.12 : replySpeed === "medium" ? 0.34 : 0.56;
    const lostClientsMonth = Math.max(1, Math.round(realBuyers * dropRate));
    const waLossMonth = lostClientsMonth * avgTicket;
    const opsLossMonth = usesExcel ? Math.round(waLossMonth * 0.18 + 650) : 0;
    const totalMonth = waLossMonth + opsLossMonth;
    const totalYear = totalMonth * 12;

    const bars = [
      {
        label: isEs ? "Velocidad en WhatsApp" : "WhatsApp Reply Speed",
        score: replySpeed === "fast" ? 88 : replySpeed === "medium" ? 48 : 22,
      },
      {
        label: isEs ? "Seguimiento de ventas" : "Sales Follow-Up",
        score: replySpeed === "fast" ? 72 : usesExcel ? 28 : 46,
      },
      {
        label: isEs ? "Control de caja y stock" : "Cash & Inventory Control",
        score: usesExcel ? 32 : 76,
      },
      {
        label: isEs ? "Retorno de anuncios" : "Ad Spend Efficiency",
        score: runsAds
          ? replySpeed === "fast"
            ? 84
            : replySpeed === "medium"
              ? 44
              : 24
          : 60,
      },
      {
        label: isEs ? "Automatización 24/7" : "24/7 Automation",
        score: replySpeed === "fast" && !usesExcel ? 78 : 20,
      },
    ];

    const overallScore = Math.round(
      bars.reduce((acc, b) => acc + b.score, 0) / bars.length,
    );

    return {
      lostClientsMonth,
      waLossMonth,
      opsLossMonth,
      totalMonth,
      totalYear,
      bars,
      overallScore,
    };
  }, [dailyChats, avgTicket, replySpeed, usesExcel, runsAds, isEs]);

  const fmt = (n: number) =>
    `S/ ${n.toLocaleString("es-PE", { maximumFractionDigits: 0 })}`;

  const waMessage = isEs
    ? `Hola Norac Labs, acabo de usar la calculadora en noraclabs.com/calculadora:\n• Recibo aprox. ${dailyChats} chats/día (ticket S/ ${avgTicket})\n• Fuga estimada: ${fmt(metrics.totalMonth)}/mes (${metrics.lostClientsMonth} clientes perdidos/mes)\n• Puntaje operativo: ${metrics.overallScore}/100\nQuiero ver cómo frenar esta fuga en mi negocio.`
    : `Hi Norac Labs, I just used the calculator on noraclabs.com/calculadora:\n• ~${dailyChats} chats/day (avg ticket S/ ${avgTicket})\n• Estimated monthly leakage: ${fmt(metrics.totalMonth)}/mo\n• Operational score: ${metrics.overallScore}/100\nI want to fix this in my business.`;

  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
      {/* Panel izquierdo: Controles */}
      <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
          {isEs ? "AJUSTA LOS DATOS DE TU NEGOCIO" : "ADJUST YOUR BUSINESS NUMBERS"}
        </p>

        {/* Slider 1 */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="daily-chats" className="font-medium text-foreground">
              {isEs
                ? "Consultas nuevas al día por WhatsApp"
                : "New daily WhatsApp inquiries"}
            </label>
            <span className="rounded-lg bg-accent/15 px-3 py-1 font-mono text-sm font-bold text-accent">
              {dailyChats} / {isEs ? "día" : "day"}
            </span>
          </div>
          <input
            id="daily-chats"
            type="range"
            min={5}
            max={200}
            step={5}
            value={dailyChats}
            onChange={(e) => setDailyChats(Number(e.target.value))}
            className="mt-3 w-full accent-[#6366f1]"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
            <span>5</span>
            <span>100</span>
            <span>200+</span>
          </div>
        </div>

        {/* Slider 2 */}
        <div className="mt-7">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="avg-ticket" className="font-medium text-foreground">
              {isEs
                ? "Venta o consulta promedio (Soles)"
                : "Average sale / consultation (PEN)"}
            </label>
            <span className="rounded-lg bg-emerald-500/15 px-3 py-1 font-mono text-sm font-bold text-emerald-300">
              {fmt(avgTicket)}
            </span>
          </div>
          <input
            id="avg-ticket"
            type="range"
            min={50}
            max={4000}
            step={50}
            value={avgTicket}
            onChange={(e) => setAvgTicket(Number(e.target.value))}
            className="mt-3 w-full accent-[#10b981]"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
            <span>S/ 50</span>
            <span>S/ 1,500</span>
            <span>S/ 4,000+</span>
          </div>
        </div>

        {/* Selector velocidad */}
        <div className="mt-7">
          <p className="text-sm font-medium text-foreground">
            {isEs
              ? "¿Cuánto tardan en responder un WhatsApp hoy?"
              : "How fast does your team reply on WhatsApp today?"}
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {(
              [
                {
                  key: "fast",
                  label: isEs ? "< 5 min" : "< 5 min",
                  sub: isEs ? "Rápido" : "Fast",
                },
                {
                  key: "medium",
                  label: isEs ? "30 min – 2 h" : "30 min – 2 h",
                  sub: isEs ? "Se enfrían" : "Cooling off",
                },
                {
                  key: "slow",
                  label: isEs ? "+3 horas" : "3+ hours",
                  sub: isEs ? "Se van a otro" : "Lost to rivals",
                },
              ] as const
            ).map((opt) => {
              const active = replySpeed === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setReplySpeed(opt.key)}
                  className={`rounded-2xl border p-3 text-left transition-all ${
                    active
                      ? "border-accent bg-accent/15"
                      : "border-border bg-background/50 hover:border-accent/50"
                  }`}
                >
                  <div className="font-mono text-sm font-bold text-foreground">
                    {opt.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted">{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Checkboxes de fricción */}
        <div className="mt-7 space-y-3">
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-background/40 p-3.5">
            <input
              type="checkbox"
              checked={usesExcel}
              onChange={(e) => setUsesExcel(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#6366f1]"
            />
            <span className="text-xs leading-relaxed text-muted">
              <strong className="text-foreground">
                {isEs
                  ? "Llevamos caja, stock o citas en Excel / cuaderno"
                  : "We track cash, stock or bookings in Excel / notebooks"}
              </strong>{" "}
              {isEs
                ? "(suma merma, citas olvidadas y descuadres diarios)"
                : "(adds shrinkage, missed bookings and daily discrepancies)"}
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-background/40 p-3.5">
            <input
              type="checkbox"
              checked={runsAds}
              onChange={(e) => setRunsAds(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#6366f1]"
            />
            <span className="text-xs leading-relaxed text-muted">
              <strong className="text-foreground">
                {isEs
                  ? "Invertimos en anuncios (Meta Ads / TikTok / Google)"
                  : "We spend on paid ads (Meta / TikTok / Google)"}
              </strong>{" "}
              {isEs
                ? "(cada mensaje sin respuesta quema tu presupuesto)"
                : "(every slow reply wastes ad spend)"}
            </span>
          </label>
        </div>
      </div>

      {/* Panel derecho: Radiografía estilo ventana diagnóstica con barras */}
      <div className="flex flex-col justify-between rounded-3xl border border-red-500/40 bg-[radial-gradient(circle_at_50%_0%,#2d0a12_0%,#11111a_58%,#0a0a0f_100%)] p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between border-b border-border/70 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-xs font-semibold text-muted">
                {isEs ? "RADIOGRAFÍA DE FUGAS · EN VIVO" : "LEAKAGE DIAGNOSTIC · LIVE"}
              </span>
            </div>
            <span className="rounded-full border border-red-400/40 bg-red-500/15 px-3 py-0.5 font-mono text-xs font-bold text-red-300">
              {metrics.overallScore}/100
            </span>
          </div>

          <div className="mt-6">
            <p className="font-mono text-xs font-semibold uppercase text-red-300">
              {isEs
                ? "FUGA ESTIMADA CADA MES"
                : "ESTIMATED MONTHLY LEAKAGE"}
            </p>
            <p className="mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              -{fmt(metrics.totalMonth)}
              <span className="text-lg font-semibold text-muted">/mes</span>
            </p>
            <p className="mt-2 text-xs text-muted">
              {isEs ? (
                <>
                  Aprox.{" "}
                  <strong className="text-amber-300">
                    {metrics.lostClientsMonth} clientes perdidos al mes
                  </strong>{" "}
                  · Al año equivale a{" "}
                  <strong className="text-red-300">
                    -{fmt(metrics.totalYear)}
                  </strong>
                  .
                </>
              ) : (
                <>
                  Approx.{" "}
                  <strong className="text-amber-300">
                    {metrics.lostClientsMonth} lost clients/month
                  </strong>{" "}
                  · Annual impact:{" "}
                  <strong className="text-red-300">
                    -{fmt(metrics.totalYear)}
                  </strong>
                  .
                </>
              )}
            </p>
          </div>

          {/* 5 Barras diagnósticas */}
          <div className="mt-6 space-y-3.5">
            {metrics.bars.map((bar) => {
              const barColor =
                bar.score >= 70
                  ? "bg-emerald-400"
                  : bar.score >= 45
                    ? "bg-amber-400"
                    : "bg-red-500";
              return (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">
                      {bar.label}
                    </span>
                    <span className="font-mono text-muted">{bar.score}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${bar.score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-border/70 pt-6">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="btn-shine flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
          >
            {isEs
              ? "Frenar esta fuga · Pedir diagnóstico gratis por WhatsApp"
              : "Stop this leak · Request free WhatsApp audit"}
          </a>
          <p className="mt-3 text-center text-xs text-muted">
            {isEs
              ? "¿Conoces a un dueño que pierde esta plata cada mes? "
              : "Know a business owner losing this every month? "}
            <a
              href={`/${lang}/referidos`}
              className="font-semibold text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
            >
              {isEs
                ? "Refiérelo y gana 10% (hasta S/ 1,000) →"
                : "Refer them & earn 10% (up to S/ 1,000) →"}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
