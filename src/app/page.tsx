import type { Metadata } from "next";
import { getT, type Lang } from "@/lib/i18n";
import { getBTCPrice } from "@/lib/crypto";
import { tools, toolContent } from "@/lib/tools";
import ToolsGrid from "@/components/ToolsGrid";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";

export const metadata: Metadata = {
  title: "BTCCO - Free Bitcoin & Crypto Tools",
  description: "Free Bitcoin & crypto tools: profit calculator, DCA calculator, Satoshi converter, mining profitability, Fear & Greed index, and more.",
  alternates: {
    canonical: "https://btcco.online",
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
    title: "BTCCO - Free Bitcoin & Crypto Tools",
    description: "Free Bitcoin & crypto tools: profit calculator, DCA calculator, Satoshi converter, mining profitability, Fear & Greed index, and more.",
    url: "https://btcco.online",
    siteName: "BTCCO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO - Free Bitcoin & Crypto Tools",
    description: "Free Bitcoin & crypto tools: profit calculator, DCA calculator, Satoshi converter, mining profitability, Fear & Greed index, and more.",
  },
};

export default async function HomePage() {
  const lang: Lang = "en";
  const t = getT(lang);

  const btcPrice = await getBTCPrice();

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://btcco.online/#website",
        "url": "https://btcco.online",
        "name": "BTCCO",
        "description": "Free Bitcoin & crypto tools: profit calculator, DCA calculator, Satoshi converter, mining profitability, Fear & Greed index, and more.",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://btcco.online/tools?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://btcco.online/#organization",
        "name": "BTCCO",
        "url": "https://btcco.online",
        "logo": "https://btcco.online/icon-512.png",
        "founder": {
          "@type": "Person",
          "name": "Jawad JD",
          "url": "https://btcco.online/about",
        },
      },
      {
        "@type": "ItemList",
        "name": "Free Bitcoin & Crypto Tools Suite",
        "numberOfItems": tools.length,
        "itemListElement": tools.slice(0, 10).map((tool, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": toolContent[tool.slug]?.[lang]?.name || tool.slug,
          "url": `https://btcco.online/tools/${tool.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        {/* background glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -top-24 flex items-start justify-center"
        >
          <div className="h-96 w-96 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          {/* badge */}
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-1.5 text-sm text-[var(--muted)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
            Free forever · No sign-up required
          </span>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-[var(--accent)] to-amber-300 bg-clip-text text-transparent">
              {t.home.hero_title}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-lg text-[var(--muted)] leading-relaxed">
            {t.home.hero_subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#tools"
              className="rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              {t.home.hero_cta}
            </a>
            <a
              href="/tools/bitcoin-profit-calculator"
              className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              BTC Profit Calculator →
            </a>
          </div>
        </div>
      </section>

      {/* ── Live BTC Price Ticker ─────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label={t.common.live_price} lang={lang} />

      {/* ── BTC Market Analysis Dashboard ─────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 py-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
            📊 Bitcoin Market Analysis
          </h2>
          <span className="text-xs" style={{ color: "var(--muted)" }}>
            Live technical &amp; fundamental signals
          </span>
        </div>
        <BTCAnalysisDashboard />
      </section>

      {/* ── Ad Banner ────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-7xl px-4 py-4">
        <AdBanner slot="homepage-top" />
      </div>

      {/* ── Tools Grid ───────────────────────────────────────── */}
      <section id="tools" className="mx-auto w-full max-w-7xl px-4 pb-20 pt-4">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">
            {t.home.tools_heading}
          </h2>
          <span className="text-sm text-[var(--muted)]">
            {tools.length} tools
          </span>
        </div>

        <ToolsGrid tools={tools} toolContent={toolContent} lang={lang} t={t} />
      </section>
    </div>
  );
}