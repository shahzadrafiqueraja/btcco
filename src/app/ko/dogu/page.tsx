import type { Metadata } from "next";
import ToolsGridKo from "@/components/ToolsGridKo";
import AdBanner from "@/components/AdBanner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "전체 비트코인 및 암호화폐 도구 목록 — BTCCO",
  description:
    "수익률 계산기, DCA 적립식 분할 투자 시뮬레이터, 사토시-원화 환산기, 반감기 카운트다운, 채굴 수익 계산 등 35가지 전문 암호화폐 도구 모음.",
  alternates: {
    canonical: "https://btcco.online/ko/dogu",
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
    title: "전체 비트코인 및 암호화폐 도구 목록 — BTCCO",
    description:
      "35가지 무료 암호화폐 계산 도구: 수익률 계산, 적립식 DCA, 사토시 환산, 시장 분석 지표.",
    url: "https://btcco.online/ko/dogu",
    siteName: "BTCCO",
    type: "website",
    locale: "ko_KR",
  },
};

export default function ToolsCatalogPageKo() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ko" className="hover:text-[var(--accent)] transition-colors">
          홈
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">도구 목록</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)]">
          비트코인 및 암호화폐 도구 전체 목록
        </h1>
        <p className="mt-2 text-base text-[var(--muted)] max-w-2xl">
          투자 계획, 리스크 통제, 시장 정밀 분석에 필요한 35가지 무료 도구를 자유롭게 이용해 보세요.
        </p>
      </div>

      {/* Top Banner */}
      <div className="mb-8 flex justify-center">
        <AdBanner slot="horizontal" />
      </div>

      {/* Grid */}
      <ToolsGridKo />

      {/* Bottom Banner */}
      <div className="mt-12 flex justify-center">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
