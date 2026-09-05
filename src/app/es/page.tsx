import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import ToolsGridEs from "@/components/ToolsGridEs";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";

export const metadata: Metadata = {
  title: "BTCCO — Herramientas Gratuitas de Bitcoin y Criptomonedas",
  description: "Suite gratuita de herramientas para Bitcoin y cripto: calculadora de ganancias, simulador DCA, conversor de satoshis, liquidación de futuros, índice de miedo y codicia y más. Sin registro.",
  alternates: {
    canonical: "https://btcco.online/es",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      nl: "https://btcco.online/nl",
      pl: "https://btcco.online/pl",
      tr: "https://btcco.online/tr",
      sv: "https://btcco.online/sv",
      ro: "https://btcco.online/ro",
      id: "https://btcco.online/id",
      ru: "https://btcco.online/ru",
      uk: "https://btcco.online/uk",
      vi: "https://btcco.online/vi",
      ja: "https://btcco.online/ja",
      ko: "https://btcco.online/ko",
      zh: "https://btcco.online/zh",
      ar: "https://btcco.online/ar",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Herramientas Gratuitas de Bitcoin y Criptomonedas",
    description: "Calculadoras profesionales y convertidores de cripto que otras plataformas cobran — 100% gratis y sin registros.",
    url: "https://btcco.online/es",
    siteName: "BTCCO",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Herramientas Gratuitas de Bitcoin y Cripto",
    description: "Herramientas y calculadoras de Bitcoin profesionales sin muros de pago.",
  },
};

export default async function HomePageEs() {
  const btcPrice = await getBTCPrice();

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -top-24 flex items-start justify-center"
        >
          <div className="h-96 w-96 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-1.5 text-sm text-[var(--muted)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
            Gratis para siempre · Sin necesidad de registro
          </span>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-[var(--accent)] to-amber-300 bg-clip-text text-transparent">
              Herramientas Gratuitas de Bitcoin y Criptomonedas
            </span>
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-lg text-[var(--muted)] leading-relaxed">
            Utilidades de nivel profesional por las que otros cobran suscripciones — completamente gratis, precisas, veloces y diseñadas para traders e inversores de todo el mundo.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#herramientas"
              className="rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              Explorar Herramientas
            </a>
            <a
              href="/es/herramientas/calculadora-ganancias-bitcoin"
              className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Calculadora de Ganancias →
            </a>
          </div>
        </div>
      </section>

      {/* ── Ticker de precio en vivo ───────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="Precio de Bitcoin en Vivo" lang="es" />

      {/* ── Panel de Análisis Técnico en Vivo ─────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 py-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
            📊 Análisis de Mercado de Bitcoin en Vivo
          </h2>
          <span className="text-xs" style={{ color: "var(--muted)" }}>
            Señales técnicas y fundamentales en tiempo real
          </span>
        </div>
        <BTCAnalysisDashboard lang="es" />
      </section>

      {/* ── Banner de anuncio superior ──────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="home-top" />
      </div>

      {/* ── Grid de Herramientas con buscador ───────────────── */}
      <section id="herramientas" className="mx-auto max-w-7xl px-4 py-12 w-full">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-[var(--foreground)]">
            Todas las Herramientas
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Calculadoras financieras, indicadores de sentimiento, convertidores de unidades y análisis de red.
          </p>
        </div>

        <ToolsGridEs />
      </section>

      {/* ── Banner de anuncio inferior ──────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-6 w-full">
        <AdBanner slot="home-bottom" />
      </div>
    </div>
  );
}