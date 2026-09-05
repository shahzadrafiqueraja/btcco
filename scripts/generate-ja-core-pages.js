const fs = require("fs");
const path = require("path");

const dirJa = "src/app/ja";
const dirJaTools = "src/app/ja/tsuru";
const dirJaAbout = "src/app/ja/watashitachi-ni-tsuite";
const dirJaPrivacy = "src/app/ja/puraibasi-porisi";
const dirJaTerms = "src/app/ja/riyou-kiyaku";

[dirJa, dirJaTools, dirJaAbout, dirJaPrivacy, dirJaTerms].forEach((d) => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Home Page: src/app/ja/page.tsx
const homeJa = `import type { Metadata } from "next";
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
      <BTCPriceTicker initialPrice={btcPrice} lang="ja" />

      {/* ── Technical Analysis Dashboard ────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard btcPrice={btcPrice} lang="ja" />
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
`;

// 2. Tools Catalog Page: src/app/ja/tsuru/page.tsx
const toolsJa = `import type { Metadata } from "next";
import ToolsGridJa from "@/components/ToolsGridJa";
import AdBanner from "@/components/AdBanner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "全暗号資産・ビットコイン計算機ツール一覧 — BTCCO",
  description:
    "利益計算機、DCA積立シミュレーター、Satoshi・日本円換算機、半減期カウントダウン、マイニング損益計算など、35種類のプロ仕様ビットコインツールを網羅。",
  alternates: {
    canonical: "https://btcco.online/ja/tsuru",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      pl: "https://btcco.online/pl/narzedzia",
      tr: "https://btcco.online/tr/araclar",
      sv: "https://btcco.online/sv/verktyg",
      ro: "https://btcco.online/ro/instrumente",
      id: "https://btcco.online/id/alat",
      ru: "https://btcco.online/ru/instrumenty",
      uk: "https://btcco.online/uk/instrumenty",
      vi: "https://btcco.online/vi/cong-cu",
      ja: "https://btcco.online/ja/tsuru",
      "x-default": "https://btcco.online/tools",
    },
  },
  openGraph: {
    title: "全暗号資産・ビットコイン計算機ツール一覧 — BTCCO",
    description:
      "35種類の無料暗号資産ツール：利益計算、積立DCA、Satoshi換算、市場指標。",
    url: "https://btcco.online/ja/tsuru",
    siteName: "BTCCO",
    type: "website",
    locale: "ja_JP",
  },
};

export default function ToolsCatalogPageJa() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ja" className="hover:text-[var(--accent)] transition-colors">
          ホーム
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">ツール一覧</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)]">
          ビットコイン・暗号資産ツール 一覧
        </h1>
        <p className="mt-2 text-base text-[var(--muted)] max-w-2xl">
          投資計画、リスク管理、市場分析に役立つ全35種類の無料ツールをご利用いただけます。
        </p>
      </div>

      {/* Top Banner */}
      <div className="mb-8 flex justify-center">
        <AdBanner slot="horizontal" />
      </div>

      {/* Grid */}
      <ToolsGridJa />

      {/* Bottom Banner */}
      <div className="mt-12 flex justify-center">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
`;

// 3. About Page: src/app/ja/watashitachi-ni-tsuite/page.tsx
const aboutJa = `import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "BTCCOについて — 開発理念と運営チーム",
  description:
    "BTCCO.onlineのミッション、開発者Jawad JDのプロフィール、14年以上のエンジニアリング実績とビットコイン投資への情熱について。",
  alternates: {
    canonical: "https://btcco.online/ja/watashitachi-ni-tsuite",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      nl: "https://btcco.online/nl/over-ons",
      pl: "https://btcco.online/pl/o-nas",
      tr: "https://btcco.online/tr/hakkimizda",
      sv: "https://btcco.online/sv/om-oss",
      ro: "https://btcco.online/ro/despre-noi",
      id: "https://btcco.online/id/tentang-kami",
      ru: "https://btcco.online/ru/o-nas",
      uk: "https://btcco.online/uk/pro-nas",
      vi: "https://btcco.online/vi/ve-chung-toi",
      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "BTCCOについて — 開発理念と運営チーム",
    description:
      "BTCCO.onlineのミッション、開発者Jawad JDのプロフィールと暗号資産ツールの開発理念。",
    url: "https://btcco.online/ja/watashitachi-ni-tsuite",
    siteName: "BTCCO",
    type: "website",
    locale: "ja_JP",
  },
};

export default function AboutPageJa() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ja" className="hover:text-[var(--accent)] transition-colors">
          ホーム
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">会社概要・運営者について</span>
      </nav>

      <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)] mb-6">
        BTCCOについて
      </h1>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--muted)]">
        <section
          className="rounded-xl p-6"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <h2 className="text-xl font-bold text-[var(--foreground)] mb-3">
            私たちのミッション
          </h2>
          <p>
            BTCCO（Bitcoin &amp; Crypto Calculation Online）は、世界中の暗号資産投資家に向け、完全無料・登録不要で利用できる高精度な計算機および市場分析ツールを提供するために設立されました。
          </p>
          <p className="mt-3">
            多くの暗号資産ツールが有料プランや過剰な広告、強制的なウォレット接続を要求する中、BTCCOは「透明性」「数学的正確性」「プライバシー最優先」の3原則を貫き、誰もが公正な情報にアクセスできる環境を守り続けます。
          </p>
        </section>

        <section
          className="rounded-xl p-6"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <h2 className="text-xl font-bold text-[var(--foreground)] mb-3">
            創設者＆主任開発者：Jawad JD
          </h2>
          <p>
            BTCCOは、ソフトウェアエンジニアであり、14年以上のSEO・Webアーキテクチャ実績を持つ暗号資産アクティブトレーダー「Jawad JD」によって設計・開発されています。
          </p>
          <p className="mt-3">
            ビットコイン黎明期からの投資経験を通じて感じた「手数料を無視した非現実的な利益計算ツールの多さ」に対する不満から、取引所ごとの手数料体系やブロックチェーンの送金コストを厳密に組み込んだツールの自作を開始しました。
          </p>
        </section>

        <section
          className="rounded-xl p-6"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <h2 className="text-xl font-bold text-[var(--foreground)] mb-3">
            運営における3つの約束
          </h2>
          <ul className="space-y-3 list-disc pl-5">
            <li>
              <strong className="text-[var(--foreground)]">100% 無料・課金なし：</strong> 全35種類以上のツールは永久に無料で提供され、有料版や機能制限は一切設けません。
            </li>
            <li>
              <strong className="text-[var(--foreground)]">プライバシー第一主義：</strong> 入力された資産額や取引データはサーバーに保存されず、ブラウザのメモリ内でのみ安全に計算されます。
            </li>
            <li>
              <strong className="text-[var(--foreground)]">投資助言の排除：</strong> 当サイトは客観的な計算結果と教育的知見のみを提供し、特定の暗号資産の購入や売却を推奨することは決してありません。
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-8 flex justify-center">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
`;

// 4. Privacy Policy Page: src/app/ja/puraibasi-porisi/page.tsx
const privacyJa = `import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー — BTCCO",
  description:
    "BTCCOにおける個人情報の取り扱い、Cookie利用、サーバーサイド計算およびプライバシー保護方針について。",
  alternates: {
    canonical: "https://btcco.online/ja/puraibasi-porisi",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      nl: "https://btcco.online/nl/privacy",
      pl: "https://btcco.online/pl/prywatnosc",
      tr: "https://btcco.online/tr/gizlilik",
      sv: "https://btcco.online/sv/integritetspolicy",
      ro: "https://btcco.online/ro/politica-de-confidentialitate",
      id: "https://btcco.online/id/kebijakan-privasi",
      ru: "https://btcco.online/ru/politika-konfidencialnosti",
      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",
      vi: "https://btcco.online/vi/chinh-sach-bao-mat",
      ja: "https://btcco.online/ja/puraibasi-porisi",
      "x-default": "https://btcco.online/privacy",
    },
  },
  openGraph: {
    title: "プライバシーポリシー — BTCCO",
    description: "BTCCOにおける個人情報の保護方針およびCookieの利用について。",
    url: "https://btcco.online/ja/puraibasi-porisi",
    siteName: "BTCCO",
    type: "website",
    locale: "ja_JP",
  },
};

export default function PrivacyPageJa() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ja" className="hover:text-[var(--accent)] transition-colors">
          ホーム
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">プライバシーポリシー</span>
      </nav>

      <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)] mb-2">
        プライバシーポリシー
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">最終改定日: 2026年3月</p>

      <div
        className="rounded-xl p-8 space-y-6 text-sm leading-relaxed text-[var(--muted)]"
        style={{
          backgroundColor: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            1. 基本方針
          </h2>
          <p>
            BTCCO.online（以下「当サイト」）は、ユーザーのプライバシーを尊重し、個人情報の保護に最大限の配慮を払っています。当サイトのご利用にあたり、氏名、住所、電話番号、メールアドレス、暗号資産ウォレットのアドレスや秘密鍵の入力を求めることは一切ありません。
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            2. 計算データの処理について
          </h2>
          <p>
            当サイトで提供されているすべての計算ツール（利益計算、積立シミュレーション、換算機等）において入力された数値は、ユーザーがお使いのブラウザ内部（クライアントサイド）でのみリアルタイムに処理されます。入力データが当サイトのサーバーに送信または保存されることはありません。
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            3. Cookieおよびアクセス解析
          </h2>
          <p>
            当サイトでは、サービスの改善、トラフィック分析、および広告配信の最適化を目的としてCookie（クッキー）を使用することがあります。Cookieはお使いのブラウザの設定により無効化することが可能です。
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            4. 広告配信について
          </h2>
          <p>
            当サイトでは、第三者配信事業者（Google AdSense等）による広告サービスを利用しています。これらの事業者は、ユーザーの興味に応じた広告を表示するために、当サイトや他のウェブサイトへのアクセス情報（氏名、住所、メールアドレス、電話番号は含まれません）を使用することがあります。
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            5. お問い合わせ
          </h2>
          <p>
            本プライバシーポリシーに関するご質問やご意見がございましたら、当サイトのお問い合わせ窓口までご連絡ください。
          </p>
        </section>
      </div>
    </div>
  );
}
`;

// 5. Terms of Service Page: src/app/ja/riyou-kiyaku/page.tsx
const termsJa = `import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "利用規約 — BTCCO",
  description:
    "BTCCO.onlineの利用規約、免責事項、非投資助言の確認および知的所有権に関する規定。",
  alternates: {
    canonical: "https://btcco.online/ja/riyou-kiyaku",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      nl: "https://btcco.online/nl/voorwaarden",
      pl: "https://btcco.online/pl/regulamin",
      tr: "https://btcco.online/tr/kosullar",
      sv: "https://btcco.online/sv/anvandarvillkor",
      ro: "https://btcco.online/ro/termeni-si-conditii",
      id: "https://btcco.online/id/syarat-ketentuan",
      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",
      uk: "https://btcco.online/uk/umovy-vykorystannya",
      vi: "https://btcco.online/vi/dieu-khoan-su-dung",
      ja: "https://btcco.online/ja/riyou-kiyaku",
      "x-default": "https://btcco.online/terms",
    },
  },
  openGraph: {
    title: "利用規約 — BTCCO",
    description: "BTCCO.onlineの利用規約および投資助言に関する免責事項。",
    url: "https://btcco.online/ja/riyou-kiyaku",
    siteName: "BTCCO",
    type: "website",
    locale: "ja_JP",
  },
};

export default function TermsPageJa() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ja" className="hover:text-[var(--accent)] transition-colors">
          ホーム
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">利用規約</span>
      </nav>

      <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)] mb-2">
        利用規約
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">最終改定日: 2026年3月</p>

      <div
        className="rounded-xl p-8 space-y-6 text-sm leading-relaxed text-[var(--muted)]"
        style={{
          backgroundColor: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            1. 規約への同意
          </h2>
          <p>
            BTCCO.online（以下「当サイト」）にアクセスし利用することにより、ユーザーは本利用規約のすべての条項に同意したものとみなされます。本規約に同意いただけない場合は、当サイトの利用を中止してください。
          </p>
        </section>

        <section className="rounded-lg p-4" style={{ backgroundColor: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.2)" }}>
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            2. 投資助言の完全否定（免責事項）
          </h2>
          <p className="text-xs leading-relaxed text-[var(--foreground)]">
            当サイトが提供するすべての計算ツール、シミュレーター、チャート、指標、教育コンテンツは、一般的な情報提供および学習のみを目的としており、金融商品の売買、投資助言、財務・税務上の助言を構成するものではありません。暗号資産投資には高いボラティリティと元本毀損のリスクが伴います。投資判断は自己の責任において行ってください。
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            3. 計算結果の正確性と保証の否認
          </h2>
          <p>
            当サイトは信頼性の高いデータソース（CoinGecko API、mempool.space等）と正確な数学的モデルの構築に努めておりますが、計算結果の完全性、正確性、即時性について明示または黙示を問わずいかなる保証も行いません。当サイトのツールの利用によって生じた損害や損失について、運営者は一切の責任を負いません。
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            4. 知的財産権
          </h2>
          <p>
            当サイトのコンテンツ、デザイン、テキスト、コード、UI構造に関する知的財産権はBTCCOおよびその開発者に帰属します。私的使用の範囲を超えて、無断で複製、転載、再配布することを禁じます。
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            5. 規約の変更
          </h2>
          <p>
            当サイトは、必要に応じて事前の通知なく本規約を変更する権利を有します。変更後の規約は本ページに掲載された時点で効力を生じます。
          </p>
        </section>
      </div>
    </div>
  );
}
`;

fs.writeFileSync(path.join(dirJa, "page.tsx"), homeJa, "utf-8");
fs.writeFileSync(path.join(dirJaTools, "page.tsx"), toolsJa, "utf-8");
fs.writeFileSync(path.join(dirJaAbout, "page.tsx"), aboutJa, "utf-8");
fs.writeFileSync(path.join(dirJaPrivacy, "page.tsx"), privacyJa, "utf-8");
fs.writeFileSync(path.join(dirJaTerms, "page.tsx"), termsJa, "utf-8");

console.log("Successfully generated all 5 Japanese core pages!");
