"use client";

import { useState } from "react";
import type { Locale } from "@/dictionaries";

type SolutionKey = "web" | "ai_crm" | "custom" | "saas";
type IntroModeKey = "mention" | "group" | "anonymous";

interface SolutionOption {
  key: SolutionKey;
  label: Record<Locale, string>;
  rate: Record<Locale, string>;
  payout: Record<Locale, string>;
  example: Record<Locale, string>;
}

const SOLUTIONS: SolutionOption[] = [
  {
    key: "web",
    label: {
      es: "Página Web / Tienda Online",
      en: "Website / Online Store",
    },
    rate: { es: "10% del proyecto", en: "10% of project" },
    payout: { es: "S/ 150 – S/ 350", en: "$45 – $100 USD" },
    example: {
      es: "Ej: web comercial, catálogo o tienda online con Yape/Plin.",
      en: "E.g. commercial website or online store.",
    },
  },
  {
    key: "ai_crm",
    label: {
      es: "WhatsApp con IA + CRM de Ventas",
      en: "WhatsApp AI Agent + Sales CRM",
    },
    rate: { es: "10% de implementación", en: "10% of setup" },
    payout: { es: "S/ 300 – S/ 700", en: "$85 – $200 USD" },
    example: {
      es: "Ej: bot 24/7 que clasifica leads, responde en 3s y hace seguimiento.",
      en: "E.g. 24/7 AI agent that qualifies leads and follows up.",
    },
  },
  {
    key: "custom",
    label: {
      es: "Software a Medida / App Móvil",
      en: "Custom Software / Mobile App",
    },
    rate: { es: "10% (tope S/ 1,000)", en: "10% (cap S/ 1,000)" },
    payout: { es: "S/ 500 – S/ 1,000", en: "$140 – $280 USD" },
    example: {
      es: "Ej: control de caja, inventario, almacén, pedidos o facturación SUNAT.",
      en: "E.g. inventory, POS, operations or custom mobile app.",
    },
  },
  {
    key: "saas",
    label: {
      es: "Sistemas listos (Sania, LeadAI, FacNow, StockNow, FitCore, Wappido)",
      en: "Ready-made SaaS (Sania, LeadAI, FacNow, StockNow, FitCore, Wappido)",
    },
    rate: { es: "20% del primer mes", en: "20% of first month" },
    payout: { es: "Pago rápido al activar", en: "Fast payout on activation" },
    example: {
      es: "Ej: clínicas, gimnasios, bodegas, restaurantes o negocios con WhatsApp.",
      en: "E.g. clinics, gyms, shops, restaurants or WhatsApp businesses.",
    },
  },
];

const INTRO_MODES: {
  key: IntroModeKey;
  title: Record<Locale, string>;
  hint: Record<Locale, string>;
}[] = [
  {
    key: "mention",
    title: {
      es: "Mencionen mi nombre",
      en: "Mention my name",
    },
    hint: {
      es: "Genera confianza inmediata al presentarnos.",
      en: "Builds instant trust when we reach out.",
    },
  },
  {
    key: "group",
    title: {
      es: "Yo los presento en un grupo de WhatsApp",
      en: "I will introduce you in a WhatsApp group",
    },
    hint: {
      es: "La opción que cierra 3x más rápido.",
      en: "Closes 3x faster with warm context.",
    },
  },
  {
    key: "anonymous",
    title: {
      es: "Contáctenlo sin decir que fui yo (anónimo)",
      en: "Reach out anonymously",
    },
    hint: {
      es: "Ideal si refieres a la empresa donde trabajas.",
      en: "Ideal if you are referring your own workplace.",
    },
  },
];

function generateReferralCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `REF-2027-${num}`;
}

export function ReferralForm({
  lang,
  whatsapp,
  formKey,
}: {
  lang: Locale;
  whatsapp: string;
  formKey: string;
}) {
  const isEs = lang === "es";
  const [solution, setSolution] = useState<SolutionKey>("custom");
  const [referrerName, setReferrerName] = useState("");
  const [referrerPhone, setReferrerPhone] = useState("");
  const [referrerEmail, setReferrerEmail] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadCompany, setLeadCompany] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [introMode, setIntroMode] = useState<IntroModeKey>("mention");
  const [notes, setNotes] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [refCode, setRefCode] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "ok" | "error" | "rate"
  >("idle");

  const activeSolution =
    SOLUTIONS.find((s) => s.key === solution) ?? SOLUTIONS[0];
  const activeIntro =
    INTRO_MODES.find((m) => m.key === introMode) ?? INTRO_MODES[0];

  const disabled =
    !referrerName.trim() ||
    !referrerPhone.trim() ||
    !leadName.trim() ||
    !leadPhone.trim() ||
    status === "sending";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;

    if (botcheck) {
      setRefCode(generateReferralCode());
      setStatus("ok");
      return;
    }

    try {
      const now = Date.now();
      const raw = localStorage.getItem("nl_referral_sends");
      const sends: number[] = raw ? JSON.parse(raw) : [];
      const recent = sends.filter((t) => now - t < 60 * 60 * 1000);
      const last = recent[recent.length - 1] ?? 0;
      if (now - last < 20 * 1000 || recent.length >= 8) {
        setStatus("rate");
        return;
      }
    } catch {
      /* ignore */
    }

    const code = generateReferralCode();
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: formKey,
          botcheck: false,
          subject: `[REFERIDO ${code}] ${referrerName.trim()} refirió a ${leadCompany.trim() || leadName.trim()} (${activeSolution.label.es})`,
          from_name: `${referrerName.trim()} — Programa de Referidos Norac Labs`,
          replyto: referrerEmail.trim() || undefined,
          Codigo_Referido: code,
          Referidor_Nombre: referrerName.trim(),
          Referidor_WhatsApp: referrerPhone.trim(),
          Referidor_Correo: referrerEmail.trim() || "No indicado",
          Cliente_Referido: leadName.trim(),
          Empresa_o_Rubro: leadCompany.trim() || "No indicado",
          Cliente_WhatsApp: leadPhone.trim(),
          Solucion_Estimada: activeSolution.label.es,
          Comision_Aplicable: activeSolution.rate.es,
          Modo_De_Contacto: activeIntro.title.es,
          Contexto_Problema: notes.trim() || "Sin notas adicionales",
        }),
      });

      if (res.ok) {
        try {
          const now = Date.now();
          const raw = localStorage.getItem("nl_referral_sends");
          const sends: number[] = raw ? JSON.parse(raw) : [];
          sends.push(now);
          localStorage.setItem(
            "nl_referral_sends",
            JSON.stringify(sends.filter((t) => now - t < 60 * 60 * 1000)),
          );
        } catch {
          /* ignore */
        }
        setRefCode(code);
        setSubmittedSummary(
          `Hola Norac Labs, acabo de registrar el referido ${code} en noraclabs.com/referidos:\n• Soy: ${referrerName.trim()}\n• Referido: ${leadName.trim()}${leadCompany.trim() ? ` (${leadCompany.trim()})` : ""}\n• Solución: ${activeSolution.label.es}\n• Contacto: ${activeIntro.title.es}`,
        );
        setStatus("ok");
        setReferrerName("");
        setReferrerPhone("");
        setReferrerEmail("");
        setLeadName("");
        setLeadCompany("");
        setLeadPhone("");
        setNotes("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

  if (status === "ok") {
    const waUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(submittedSummary)}`;
    return (
      <div className="rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
          {isEs ? "Referido registrado correctamente" : "Referral registered"}
        </div>
        <h3 className="mt-4 text-2xl font-bold text-foreground">
          {isEs
            ? "Tu comisión quedó protegida por 60 días"
            : "Your commission is protected for 60 days"}
        </h3>
        <p className="mt-2 text-sm text-muted">
          {isEs
            ? "Ya recibimos el registro en nuestro correo con fecha y hora. Guarda este código para hacer seguimiento a tu referido:"
            : "We received your referral by email with timestamp. Save this tracking code:"}
        </p>
        <div className="mt-4 inline-block rounded-xl border border-emerald-400/40 bg-background/80 px-5 py-3 font-mono text-lg font-bold tracking-wider text-emerald-300">
          {refCode}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            {isEs
              ? "Acelerar contacto por WhatsApp (opcional)"
              : "Speed up on WhatsApp (optional)"}
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent"
          >
            {isEs ? "Registrar otro referido" : "Register another referral"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Calculadora rápida de comisión */}
      <div className="rounded-3xl border border-border bg-card/40 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {isEs
              ? "1. ¿Qué necesita tu referido? (calcula tu comisión)"
              : "1. What does your referral need? (estimate your payout)"}
          </p>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
            {activeSolution.rate[lang]}
          </span>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {SOLUTIONS.map((opt) => {
            const selected = opt.key === solution;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSolution(opt.key)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  selected
                    ? "border-accent bg-accent/15 shadow-sm"
                    : "border-border bg-background/50 hover:border-accent/50"
                }`}
              >
                <div className="text-sm font-semibold text-foreground">
                  {opt.label[lang]}
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="text-muted">{opt.rate[lang]}</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {opt.payout[lang]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
          <p className="text-xs text-muted">{activeSolution.example[lang]}</p>
          <p className="text-sm font-semibold text-emerald-300">
            {isEs ? "Comisión estimada: " : "Estimated payout: "}
            <span className="font-mono text-base font-bold text-white">
              {activeSolution.payout[lang]}
            </span>
          </p>
        </div>
      </div>

      {/* Formulario de registro */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-border bg-card/40 p-5 sm:p-7"
      >
        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={botcheck}
          onChange={(e) => setBotcheck(e.target.value)}
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
          aria-hidden
        />

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {isEs
              ? "2. Tus datos (para avisarte y Yapearte cuando cierre)"
              : "2. Your details (so we can notify and pay you)"}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder={isEs ? "Tu nombre completo *" : "Your full name *"}
              value={referrerName}
              onChange={(e) => setReferrerName(e.target.value)}
              className={inputClass}
            />
            <input
              type="tel"
              required
              placeholder={
                isEs ? "Tu WhatsApp / Yape (+51...) *" : "Your WhatsApp *"
              }
              value={referrerPhone}
              onChange={(e) => setReferrerPhone(e.target.value)}
              className={inputClass}
            />
          </div>
          <input
            type="email"
            placeholder={
              isEs
                ? "Tu correo (opcional, para enviarte actualizaciones)"
                : "Your email (optional, for status updates)"
            }
            value={referrerEmail}
            onChange={(e) => setReferrerEmail(e.target.value)}
            className={`${inputClass} mt-3`}
          />
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {isEs
              ? "3. Datos del negocio o persona que recomiendas"
              : "3. Business or person you are referring"}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder={
                isEs
                  ? "Nombre del contacto o dueño *"
                  : "Contact / owner name *"
              }
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              className={inputClass}
            />
            <input
              type="tel"
              required
              placeholder={
                isEs
                  ? "WhatsApp o teléfono del referido *"
                  : "Referral WhatsApp or phone *"
              }
              value={leadPhone}
              onChange={(e) => setLeadPhone(e.target.value)}
              className={inputClass}
            />
          </div>
          <input
            type="text"
            placeholder={
              isEs
                ? "Nombre de su empresa o rubro (ej. clínica, distribuidora, ferretería)"
                : "Company name or industry (e.g. clinic, distributor, retail)"
            }
            value={leadCompany}
            onChange={(e) => setLeadCompany(e.target.value)}
            className={`${inputClass} mt-3`}
          />
          <textarea
            rows={3}
            placeholder={
              isEs
                ? "¿Qué problema tiene hoy? (opcional — ej. pierde ventas en WhatsApp, lleva todo en Excel, necesita web)"
                : "What problem do they have today? (optional)"
            }
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`${inputClass} mt-3 resize-none`}
          />
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {isEs
              ? "4. ¿Cómo prefieres que lo contactemos?"
              : "4. How should we reach out?"}
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {INTRO_MODES.map((m) => {
              const selected = m.key === introMode;
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setIntroMode(m.key)}
                  className={`rounded-2xl border p-3.5 text-left transition-all ${
                    selected
                      ? "border-accent bg-accent/15"
                      : "border-border bg-background/50 hover:border-accent/50"
                  }`}
                >
                  <div className="text-xs font-semibold text-foreground">
                    {m.title[lang]}
                  </div>
                  <div className="mt-1 text-[11px] leading-relaxed text-muted">
                    {m.hint[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {status === "error" && (
          <p className="mt-4 text-sm text-red-400">
            {isEs
              ? "No pudimos enviar el registro ahora. Intenta de nuevo o escríbenos a noraclabspe@gmail.com."
              : "Could not send right now. Please retry or email noraclabspe@gmail.com."}
          </p>
        )}
        {status === "rate" && (
          <p className="mt-4 text-sm text-amber-400">
            {isEs
              ? "Espera unos segundos antes de enviar otro referido."
              : "Please wait a few seconds before submitting another referral."}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={disabled}
            className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {status === "sending"
              ? isEs
                ? "Registrando referido..."
                : "Registering referral..."
              : isEs
                ? "Registrar referido y asegurar mi comisión"
                : "Register referral & lock my commission"}
          </button>
          <p className="text-xs text-muted">
            {isEs
              ? "Recibes código de seguimiento inmediato · Sin costo ni permanencia."
              : "Instant tracking code · Free to join."}
          </p>
        </div>
      </form>
    </div>
  );
}
