import type { Metadata } from "next";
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
      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
      zh: "https://btcco.online/zh/yinsi-zhengce",
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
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
