import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridPl from "@/components/ToolsGridPl";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Darmowe Profesjonalne Kalkulatory i Narzędzia Bitcoin po Polsku",
  description:
    "Kompletny pakiet bezpłatnych narzędzi dla Bitcoina: kalkulator zysku netto, symulator DCA, przelicznik Satoshi na PLN, rentowność kopania i sentyment rynku na żywo.",
  alternates: {
    canonical: "https://btcco.online/pl",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      nl: "https://btcco.online/nl",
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
      pl: "https://btcco.online/pl",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Darmowe Profesjonalne Kalkulatory i Narzędzia Bitcoin po Polsku",
    description:
      "Darmowe profesjonalne kalkulatory Bitcoin: obliczanie zysku, symulator DCA, przelicznik Satoshi na PLN i wskaźniki rynkowe na żywo.",
    url: "https://btcco.online/pl",
    siteName: "BTCCO",
    type: "website",
    locale: "pl_PL",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Darmowe Profesjonalne Kalkulatory i Narzędzia Bitcoin po Polsku",
    description:
      "Darmowe profesjonalne kalkulatory Bitcoin: zysk netto, DCA, przelicznik Satoshi na PLN.",
  },
};

export default async function HomePagePl() {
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
            <span>Darmowy Pakiet Narzędzi Krypto · Bez Rejestracji i Bez Opłat</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Profesjonalne Narzędzia Bitcoin,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Bezpłatnie
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Precyzyjne kalkulatory zysku netto z potrąceniem prowizji handlowych, symulator planu oszczędnościowego DCA, przelicznik Satoshi na Złote (PLN) oraz wskaźniki rynkowe w czasie rzeczywistym.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/pl/narzedzia/kalkulator-zysku-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Kalkulator Zysku
            </Link>
            <Link
              href="/pl/narzedzia/kalkulator-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Symulator DCA
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="AKTUALNY KURS BITCOINA NA ŻYWO" lang="pl" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="pl" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Wszystkie Kalkulatory i Narzędzia Krypto
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Odkryj ponad 35 zaawansowanych narzędzi i przeliczników bez żadnych limitów użytkowania.
          </p>
        </div>

        <ToolsGridPl />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
