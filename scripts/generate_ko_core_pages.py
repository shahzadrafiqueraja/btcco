import os

dirKo = "src/app/ko"
dirKoTools = "src/app/ko/dogu"
dirKoAbout = "src/app/ko/hoesa-sogae"
dirKoPrivacy = "src/app/ko/gaein-jeongbo-cheori-bangchim"
dirKoTerms = "src/app/ko/iyong-yakgwan"

for d in [dirKo, dirKoTools, dirKoAbout, dirKoPrivacy, dirKoTerms]:
    os.makedirs(d, exist_ok=True)

# 1. Home Page: src/app/ko/page.tsx
homeKo = '''import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import ToolsGridKo from "@/components/ToolsGridKo";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — 무료 비트코인 계산기 & 암호화폐 시장 분석 도구",
  description:
    "거래소 수수료를 고려한 실질 순수익률 계산, 적립식 DCA 시뮬레이션, 사토시-원화(KRW) 환산, 채굴 수익성, 공포 & 탐욕 지수 실시간 분석 도구. 회원가입 없이 100% 무료 제공.",
  alternates: {
    canonical: "https://btcco.online/ko",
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
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — 무료 비트코인 계산기 & 암호화폐 시장 분석 도구",
    description:
      "비트코인 무료 계산 도구: 거래 수수료를 차감한 실질 수익률 계산기, 적립식 DCA 시뮬레이터, 사토시-원화 환산기, 실시간 시장 대시보드.",
    url: "https://btcco.online/ko",
    siteName: "BTCCO",
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — 무료 비트코인 계산기 & 암호화폐 시장 분석 도구",
    description:
      "전문가 수준의 비트코인 계산기: 순수익률 계산, DCA 시뮬레이션, 사토시-원화 환산.",
  },
};

export default async function HomePageKo() {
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
            <span>35가지 이상의 완전 무료 비트코인 및 암호화폐 도구</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--foreground)]">
            모든 투자자를 위한{" "}
            <span
              className="bg-gradient-to-r from-[#f7931a] to-[#ffc043] bg-clip-text text-transparent"
            >
              무료 비트코인
            </span>{" "}
            도구 모음
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--muted)]">
            국내외 거래소 수수료를 엄밀하게 반영한 실질 순수익 계산, DCA 적립식 분할 매수 시뮬레이션, 사토시-원화 환산, 채굴 수익성 예측까지 수학적 정확성을 바탕으로 암호화폐 투자를 지원합니다. 회원가입 없이 즉시 무료로 사용하세요.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#tools"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--accent)" }}
            >
              도구 목록 보기 ↓
            </a>
            <Link
              href="/ko/dogu/bitcoin-suik-gyesangi"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              수익률 계산기 열기 →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Price Ticker ────────────────────────────────────────── */}
      <BTCPriceTicker initialPrice={btcPrice} lang="ko" />

      {/* ── Technical Analysis Dashboard ────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard btcPrice={btcPrice} lang="ko" />
      </div>

      {/* ── Ad Banner: Top ──────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-2 w-full flex justify-center">
        <AdBanner slot="horizontal" />
      </div>

      {/* ── Tools Grid ──────────────────────────────────────────── */}
      <section id="tools" className="mx-auto max-w-7xl px-4 py-12 w-full">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            암호화폐 계산 도구 전체 목록
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            수익률 계산, 적립식 분할 투자 시뮬레이션, 단위 환산, 기술적 지표 등 카테고리별로 선택할 수 있습니다.
          </p>
        </div>

        <ToolsGridKo />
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
                수학적 정밀도 및 수수료 실질 계산
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                단순 시세 차익뿐만 아니라 거래소 체결 수수료(Maker/Taker) 및 온체인 전송 수수료까지 정확히 반영하여 숨겨진 비용 없는 실질 순수익을 정밀하게 산출합니다.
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
                실시간 글로벌 시장 시세 연동
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                공신력 있는 거래소 및 시장 데이터 제공업체의 공개 API를 통해 실시간 비트코인 가격, 해시레이트, 채굴 난이도, 공포 & 탐욕 지수를 지체 없이 반영합니다.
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
                철저한 개인정보 보호 · 무가입
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                이메일 가입이나 지갑 연결을 요구하지 않습니다. 입력하신 모든 수치와 포트폴리오 데이터는 사용자 브라우저 내부(클라이언트 측)에서만 안전하게 연산됩니다.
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
'''

# 2. Tools Catalog Page: src/app/ko/dogu/page.tsx
toolsKo = '''import type { Metadata } from "next";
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
'''

# 3. About Page: src/app/ko/hoesa-sogae/page.tsx
aboutKo = '''import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "BTCCO 소개 — 개발 철학 및 운영진",
  description:
    "BTCCO.online의 미션, 설립자 Jawad JD의 프로필, 14년 이상의 엔지니어링 실적과 비트코인 투자 철학에 대하여.",
  alternates: {
    canonical: "https://btcco.online/ko/hoesa-sogae",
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
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "BTCCO 소개 — 개발 철학 및 운영진",
    description:
      "BTCCO.online의 미션, 개발자 Jawad JD의 프로필과 암호화폐 계산 도구 개발 철학.",
    url: "https://btcco.online/ko/hoesa-sogae",
    siteName: "BTCCO",
    type: "website",
    locale: "ko_KR",
  },
};

export default function AboutPageKo() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ko" className="hover:text-[var(--accent)] transition-colors">
          홈
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">회사 소개 · 개발자 정보</span>
      </nav>

      <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)] mb-6">
        BTCCO 소개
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
            우리의 사명 (Mission)
          </h2>
          <p>
            BTCCO(Bitcoin &amp; Crypto Calculation Online)는 전 세계 모든 암호화폐 투자자에게 완전 무료이자 가입 절차 없이 이용 가능한 고정밀 계산기 및 시장 분석 도구를 제공하기 위해 설립되었습니다.
          </p>
          <p className="mt-3">
            많은 암호화폐 사이트가 유료 구독 플랜이나 과도한 팝업 광고, 불필요한 지갑 연결을 요구하는 반면, BTCCO는 ‘투명성’, ‘수학적 정확성’, ‘개인정보 보호 최우선’이라는 세 가지 원칙을 엄격히 지켜나가고 있습니다.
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
            설립자 &amp; 수석 개발자: Jawad JD
          </h2>
          <p>
            BTCCO는 소프트웨어 엔지니어이자 14년 이상의 검색엔진 최적화(SEO) 및 웹 아키텍처 경력을 지닌 현역 암호화폐 트레이더 ‘Jawad JD’에 의해 직접 설계되고 개발되었습니다.
          </p>
          <p className="mt-3">
            비트코인 초기 시장부터 직접 매매하며 느꼈던 기존 계산기들의 ‘거래 수수료 무시와 비현실적 수익률 부풀리기’ 문제를 해결하고자, 거래소별 실제 수수료율과 온체인 전송 비용을 엄격히 반영하는 정밀 분석 도구를 개발하게 되었습니다.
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
            BTCCO 운영의 세 가지 약속
          </h2>
          <ul className="space-y-3 list-disc pl-5">
            <li>
              <strong className="text-[var(--foreground)]">100% 영구 무료:</strong> 35가지 이상의 모든 도구는 영구적으로 무료 제공되며 유료 전환이나 기능 제한이 없습니다.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">개인정보 철저 보호:</strong> 사용자가 입력한 자산 규모나 거래 내역은 서버에 저장되지 않고 웹 브라우저 메모리 안에서만 안전하게 처리됩니다.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">객관적 정보 지향:</strong> 본 사이트는 수학적 계산 결과와 교육적 인사이트만을 제공하며 특정 코인의 매수나 매도를 절대 권유하지 않습니다.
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
'''

# 4. Privacy Policy Page: src/app/ko/gaein-jeongbo-cheori-bangchim/page.tsx
privacyKo = '''import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보 처리방침 — BTCCO",
  description:
    "BTCCO의 개인정보 보호 방침, 쿠키 이용, 클라이언트 사이드 연산 원칙 및 이용자 권리 보호에 대하여.",
  alternates: {
    canonical: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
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
      "x-default": "https://btcco.online/privacy",
    },
  },
  openGraph: {
    title: "개인정보 처리방침 — BTCCO",
    description: "BTCCO의 개인정보 보호 정책 및 쿠키 활용 방침 안내.",
    url: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
    siteName: "BTCCO",
    type: "website",
    locale: "ko_KR",
  },
};

export default function PrivacyPageKo() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ko" className="hover:text-[var(--accent)] transition-colors">
          홈
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">개인정보 처리방침</span>
      </nav>

      <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)] mb-2">
        개인정보 처리방침
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">최종 개정일: 2026년 3월</p>

      <div
        className="rounded-xl p-8 space-y-6 text-sm leading-relaxed text-[var(--muted)]"
        style={{
          backgroundColor: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            1. 기본 원칙
          </h2>
          <p>
            BTCCO.online(이하 ‘당사’)은 이용자의 프라이버시를 매우 소중하게 여기며 개인정보 보호 법령을 준수합니다. 당사는 서비스 이용 과정에서 이름, 주소, 전화번호, 이메일, 개인 지갑 주소나 개인키(Private Key)의 입력을 일절 요구하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            2. 계산 데이터의 연산 및 처리
          </h2>
          <p>
            당사 사이트에서 제공되는 모든 계산 도구(수익률 계산기, 적립식 DCA, 단위 환산기 등)에 입력된 수치는 전적으로 이용자의 웹 브라우저 내부(클라이언트 측)에서만 실시간으로 처리됩니다. 입력 데이터는 당사의 외부 서버로 전송되거나 보관되지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            3. 쿠키(Cookie) 및 웹 분석 도구
          </h2>
          <p>
            당사는 웹사이트 성능 개선, 트래픽 통계 분석 및 광고 최적화를 위해 쿠키를 활용할 수 있습니다. 이용자는 웹 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            4. 제3자 광고 서비스 제공
          </h2>
          <p>
            당사는 Google AdSense 등 신뢰할 수 있는 제3자 광고 네트워크를 운영할 수 있습니다. 이러한 광고 사업자는 이용자의 관심사에 맞춘 맞춤형 광고를 제공하기 위해 방문 기록 정보(이름, 이메일, 전화번호 등 식별 정보 제외)를 활용할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            5. 문의 사항
          </h2>
          <p>
            본 개인정보 처리방침과 관련하여 궁금한 점이나 의견이 있으신 경우 당사 공식 연락처로 언제든지 문의해 주시기 바랍니다.
          </p>
        </section>
      </div>
    </div>
  );
}
'''

# 5. Terms of Service Page: src/app/ko/iyong-yakgwan/page.tsx
termsKo = '''import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "이용약관 — BTCCO",
  description:
    "BTCCO.online의 서비스 이용약관, 법적 면책 고지, 비투자 조언 확인 및 지식재산권 안내.",
  alternates: {
    canonical: "https://btcco.online/ko/iyong-yakgwan",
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
      "x-default": "https://btcco.online/terms",
    },
  },
  openGraph: {
    title: "이용약관 — BTCCO",
    description: "BTCCO.online의 이용약관 및 투자 조언 배제에 관한 법적 면책 안내.",
    url: "https://btcco.online/ko/iyong-yakgwan",
    siteName: "BTCCO",
    type: "website",
    locale: "ko_KR",
  },
};

export default function TermsPageKo() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ko" className="hover:text-[var(--accent)] transition-colors">
          홈
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">이용약관</span>
      </nav>

      <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--foreground)] mb-2">
        이용약관
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">최종 개정일: 2026년 3월</p>

      <div
        className="rounded-xl p-8 space-y-6 text-sm leading-relaxed text-[var(--muted)]"
        style={{
          backgroundColor: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            1. 약관의 효력 및 동의
          </h2>
          <p>
            BTCCO.online(이하 ‘본 사이트’)을 방문하거나 도구를 이용함으로써 귀하는 본 이용약관의 모든 규정에 동의하는 것으로 간주됩니다. 본 약관에 동의하지 않으시는 경우 본 사이트의 이용을 즉시 중단하여 주시기 바랍니다.
          </p>
        </section>

        <section className="rounded-lg p-4" style={{ backgroundColor: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.2)" }}>
          <h2 className="text-base font-bold text-[var(--accent)] mb-2">
            2. 투자 조언의 완전 배제 (법적 면책 고지)
          </h2>
          <p className="text-xs leading-relaxed text-[var(--foreground)]">
            본 사이트에서 제공하는 모든 계산 도구, 시뮬레이터, 차트, 기술적 지표 및 교육 콘텐츠는 오직 일반 정보 제공 및 학습 목적으로만 제작되었습니다. 이는 어떠한 경우에도 금융 상품의 매매 권유, 금융 투자 자문 또는 세무·법률 자문에 해당하지 않습니다. 암호화폐 투자는 매우 높은 가격 변동성과 원금 손실 위험이 수반되므로 모든 투자 결정은 전적으로 투자자 본인의 책임과 판단 하에 이루어져야 합니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            3. 계산 결과의 정확성 및 보증의 부인
          </h2>
          <p>
            본 사이트는 신뢰할 수 있는 외부 공개 API(CoinGecko, mempool.space 등)와 표준 금융공학 공식을 바탕으로 최신 데이터 유지에 최선을 다하고 있습니다. 그러나 계산 결과의 완전성, 정확성, 무오결성이나 적시성에 대해 어떠한 명시적·묵시적 보증도 하지 않습니다. 본 사이트의 도구 활용으로 인해 발생한 직·간접적 손실이나 손해에 대해 당사는 법적 책임을 지지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            4. 지식재산권
          </h2>
          <p>
            본 사이트의 상표, 로고, 디자인, UI 구성, 텍스트, 알고리즘 및 소스 코드에 대한 모든 지식재산권은 BTCCO 및 해당 개발자에게 귀속됩니다. 사전 서면 허가 없는 무단 복제, 상업적 재배포 또는 무단 전재를 엄격히 금지합니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-2">
            5. 약관의 변경
          </h2>
          <p>
            본 사이트는 관련 법령의 개정이나 운영 정책의 변경에 따라 사전 공지 없이 본 약관을 개정할 수 있습니다. 변경된 약관은 본 페이지에 게시된 즉시 그 효력이 발생합니다.
          </p>
        </section>
      </div>
    </div>
  );
}
'''

with open(os.path.join(dirKo, "page.tsx"), "w", encoding="utf-8") as f:
    f.write(homeKo)
with open(os.path.join(dirKoTools, "page.tsx"), "w", encoding="utf-8") as f:
    f.write(toolsKo)
with open(os.path.join(dirKoAbout, "page.tsx"), "w", encoding="utf-8") as f:
    f.write(aboutKo)
with open(os.path.join(dirKoPrivacy, "page.tsx"), "w", encoding="utf-8") as f:
    f.write(privacyKo)
with open(os.path.join(dirKoTerms, "page.tsx"), "w", encoding="utf-8") as f:
    f.write(termsKo)

print("Successfully generated all 5 Korean core pages!")