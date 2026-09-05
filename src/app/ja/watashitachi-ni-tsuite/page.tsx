import type { Metadata } from "next";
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
      ko: "https://btcco.online/ko/hoesa-sogae",
      zh: "https://btcco.online/zh/guanyu-women",
      ar: "https://btcco.online/ar/man-nahnu",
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
