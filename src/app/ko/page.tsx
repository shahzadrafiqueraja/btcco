import type { Metadata } from "next";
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
      zh: "https://btcco.online/zh",
      ar: "https://btcco.online/ar",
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
      <BTCPriceTicker price={btcPrice} label="비트코인 실시간 가격" lang="ko" />

      {/* ── Technical Analysis Dashboard ────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard lang="ko" />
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
