import type { Metadata } from "next";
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
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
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
