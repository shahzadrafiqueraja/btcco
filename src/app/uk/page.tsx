import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridUk from "@/components/ToolsGridUk";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Безкоштовні Професійні Калькулятори Bitcoin та Криптовалют",
  description:
    "Точний розрахунок чистого прибутку з вирахуванням комісій, симулятор DCA накопичень, живий конвертер Сатоші в Гривні (UAH), калькулятор майнінгу та теханаліз.",
  alternates: {
    canonical: "https://btcco.online/uk",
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
    title: "BTCCO — Безкоштовні Професійні Калькулятори Bitcoin та Криптовалют",
    description:
      "Безкоштовні Bitcoin калькулятори: чистий дохід після біржових комісій, DCA симулятор, онлайн конвертер Сатоші в гривні та ринкові індикатори.",
    url: "https://btcco.online/uk",
    siteName: "BTCCO",
    type: "website",
    locale: "uk_UA",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Професійні Калькулятори Bitcoin та Криптовалют",
    description:
      "Професійні калькулятори Bitcoin: чистий прибуток, симулятор DCA, конвертер Сатоші в UAH.",
  },
};

export default async function HomePageUk() {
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
            className="h-96 w-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
            <span>⚡</span>
            <span>35+ Безкоштовних Крипто-Інструментів Онлайн</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--foreground)]">
            Безкоштовні Інструменти{" "}
            <span
              className="bg-gradient-to-r from-[#f7931a] to-[#ffc043] bg-clip-text text-transparent"
            >
              Bitcoin
            </span>{" "}
            для Кожного
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--muted)]">
            Розраховуйте прибуток з повним вирахуванням біржових комісій, моделюйте стратегію DCA, конвертуйте Сатоші в гривні (UAH) та аналізуйте ринок з математичною точністю. Без реєстрації.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/uk/instrumenty"
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-black transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Переглянути Всі 35+ Інструментів
            </Link>
            <Link
              href="/uk/instrumenty/kalkulyator-prybutku-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-all hover:border-[var(--accent)] active:scale-95"
            >
              Калькулятор Прибутку
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker ───────────────────────────────────────── */}
      <BTCPriceTicker
        price={btcPrice}
        label="Ціна Bitcoin у Реальному Часі"
        lang="uk"
      />

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="my-6 flex justify-center px-4">
        <AdBanner slot="top" />
      </div>

      {/* ── Analytics Dashboard ──────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard lang="uk" />
      </div>

      {/* ── Tools Grid ───────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Каталог Криптовалютних Інструментів
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Оберіть калькулятор або конвертер для швидких та надійних фінансових розрахунків
            </p>
          </div>
        </div>

        <ToolsGridUk />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="my-8 flex justify-center px-4">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
