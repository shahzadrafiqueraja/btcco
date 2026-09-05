import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import ToolsGridJa from "@/components/ToolsGridJa";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — 無料ビットコイン計算機＆暗号資産分析ツール",
  description:
    "取引所の手数料を考慮した純利益計算、積立DCAシミュレーション、Satoshi・日本円（JPY）換算、マイニング収益性、Fear & Greed指数のリアルタイム分析ツール。会員登録不要・完全無料。",
  alternates: {
    canonical: "https://btcco.online/ja",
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
    title: "BTCCO — 無料ビットコイン計算機＆暗号資産分析ツール",
    description:
      "ビットコイン無料計算ツール：取引手数料を差し引いた純利益計算、積立DCAシミュレーター、Satoshi・日本円換算機、最新市場分析ダッシュボード。",
    url: "https://btcco.online/ja",
    siteName: "BTCCO",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — 無料ビットコイン計算機＆暗号資産分析ツール",
    description:
      "プロ仕様のビットコイン計算ツール：純利益計算、DCAシミュレーション、Satoshi・日本円換算。",
  },
};

export default async function HomePageJa() {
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
            <span>35以上の完全無料ビットコイン・暗号資産計算ツール</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--foreground)]">
            すべての投資家のための{" "}
            <span
              className="bg-gradient-to-r from-[#f7931a] to-[#ffc043] bg-clip-text text-transparent"
            >
              無料ビットコイン
            </span>{" "}
            ツール
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--muted)]">
            取引手数料を正確に反映した純利益の算出、積立DCAシミュレーション、Satoshi・日本円換算、マイニング収益性の予測など、暗号資産の運用を数学的精度で支援。会員登録不要ですぐに使えます。
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#tools"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--accent)" }}
            >
              ツール一覧を見る ↓
            </a>
            <Link
              href="/ja/tsuru/bitcoin-rieki-keisanki"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              利益計算機を開く →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Price Ticker ────────────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="ビットコイン リアルタイム価格" lang="ja" />

      {/* ── Technical Analysis Dashboard ────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard lang="ja" />
      </div>

      {/* ── Ad Banner: Top ──────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-2 w-full flex justify-center">
        <AdBanner slot="horizontal" />
      </div>

      {/* ── Tools Grid ──────────────────────────────────────────── */}
      <section id="tools" className="mx-auto max-w-7xl px-4 py-12 w-full">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            暗号資産ツール 一覧
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            利益計算、積立シミュレーション、単位換算、テクニカル指標など、カテゴリから選択できます。
          </p>
        </div>

        <ToolsGridJa />
      </section>

      {/* ── Ad Banner: Mid ──────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-2 w-full flex justify-center">
        <AdBanner slot="horizontal" />
      </div>

      {/* ── Value Props ─────────────────────────────────────────── */}
      <section className="border-t border-[var(--card-border)] py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div
              className="rounded-xl p-6"
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--card-border)",
              }}
            >
              <div className="mb-3 text-3xl">🎯</div>
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                数学的精度と手数料の厳密計算
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                表面的な価格変動だけでなく、取引所の手数料（Maker/Taker）やネットワーク送金手数料まで差し引いた「本当の純利益」をミリサトシ単位で精密に算出します。
              </p>
            </div>

            <div
              className="rounded-xl p-6"
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--card-border)",
              }}
            >
              <div className="mb-3 text-3xl">⚡</div>
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                リアルタイム相場データ連携
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                CoinGeckoおよび主要APIから直接取得した最新のビットコイン価格、ネットワークハッシュレート、採掘難易度（Difficulty）、恐怖＆強欲指数を瞬時に反映します。
              </p>
            </div>

            <div
              className="rounded-xl p-6"
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--card-border)",
              }}
            >
              <div className="mb-3 text-3xl">🔒</div>
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                完全プライベート・登録不要
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                メールアドレスの登録やウォレットの接続は一切不要です。すべての入力値はお客様のブラウザ内（クライアントサイド）でのみ安全に処理されます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ad Banner: Bottom ───────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full flex justify-center">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
