import type { Metadata } from "next";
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
      ko: "https://btcco.online/ko/dogu",
      zh: "https://btcco.online/zh/gongju",
      ar: "https://btcco.online/ar/adawat",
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
