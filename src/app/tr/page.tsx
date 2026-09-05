import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridTr from "@/components/ToolsGridTr";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Ücretsiz Profesyonel Bitcoin ve Kripto Para Hesaplama Araçları",
  description:
    "Komisyonsuz net kâr/zarar (PnL) hesaplama, DCA simülatörü, Satoshi TL çevirici, madencilik kârlılığı ve canlı piyasa analizi sunan kapsamlı ücretsiz Bitcoin araçları.",
  alternates: {
    canonical: "https://btcco.online/tr",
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
    title: "BTCCO — Ücretsiz Profesyonel Bitcoin ve Kripto Para Hesaplama Araçları",
    description:
      "Ücretsiz profesyonel Bitcoin hesaplayıcıları: net kâr hesaplama, DCA birikim simülatörü, canlı Satoshi/TL çevirici ve piyasa analiz göstergeleri.",
    url: "https://btcco.online/tr",
    siteName: "BTCCO",
    type: "website",
    locale: "tr_TR",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Ücretsiz Profesyonel Bitcoin ve Kripto Para Hesaplama Araçları",
    description:
      "Ücretsiz profesyonel Bitcoin hesaplayıcıları: net kâr, DCA simülatörü, canlı Satoshi TL çevirici.",
  },
};

export default async function HomePageTr() {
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
            <span>Ücretsiz Kripto Araç Paketi · Kayıt Yok, Limit Yok</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Profesyonel Bitcoin Araçları,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              %100 Ücretsiz
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Borsa komisyonları düşülmüş net kâr/zarar hesaplama, düzenli alım (DCA) simülatörü, anlık Satoshi/TL çevirici ve canlı piyasa teknik göstergeleri.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/tr/araclar/bitcoin-kar-hesaplama"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Kâr Hesaplayıcı
            </Link>
            <Link
              href="/tr/araclar/bitcoin-dca-hesaplama"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              DCA Simülatörü
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="GÜNCEL CANLI BİTCOİN FİYATI" lang="tr" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="tr" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Tüm Kripto Para ve Bitcoin Hesaplayıcıları
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            35'ten fazla gelişmiş finansal hesaplama ve analiz aracını hiçbir sınır olmadan kullanın.
          </p>
        </div>

        <ToolsGridTr />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
