import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridIt from "@/components/ToolsGridIt";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Strumenti e Calcolatori Bitcoin Gratuiti in Italiano",
  description:
    "Suite completa di strumenti e calcolatori Bitcoin gratuiti: profitto netto, simulatore DCA, convertitore Satoshi in Euro, calcolatore mining e Fear & Greed.",
  alternates: {
    canonical: "https://btcco.online/it",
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
    title: "BTCCO — Strumenti e Calcolatori Bitcoin Gratuiti in Italiano",
    description:
      "Suite completa di calcolatori Bitcoin gratuiti: profitto, simulatore DCA, convertitore Satoshi in Euro e indicatori di mercato in tempo reale.",
    url: "https://btcco.online/it",
    siteName: "BTCCO",
    type: "website",
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Strumenti e Calcolatori Bitcoin Gratuiti in Italiano",
    description:
      "Suite completa di calcolatori Bitcoin gratuiti: profitto, simulatore DCA, convertitore Satoshi in Euro.",
  },
};

export default async function HomePageIt() {
  const btcPrice = await getBTCPrice();

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div
            className="h-[350px] w-[600px] rounded-full opacity-15 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-1.5 text-xs font-medium text-[var(--accent)]">
            <span>₿</span>
            <span>Suite Gratuita di Strumenti Crypto · Senza Registrazione</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Strumenti Bitcoin Professionali,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Gratuiti
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Calcolatori di profitto netto, simulatore piano di accumulo (DCA/PAC), convertitore Satoshi in Euro (EUR) e indicatori tecnici al minuto. Concepito per investitori e trader italiani.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/it/strumenti/calcolatore-guadagno-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Calcolatore di Guadagno
            </Link>
            <Link
              href="/it/strumenti/simulatore-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Simulatore DCA (PAC)
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="QUOTAZIONE BITCOIN IN TEMPO REALE" lang="it" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="it" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="strumenti">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Tutti gli Strumenti e Calcolatori Crypto
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Esplora oltre 35 calcolatori e convertitori specializzati senza alcun limite di utilizzo.
          </p>
        </div>

        <ToolsGridIt />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
