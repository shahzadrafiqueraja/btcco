import type { Metadata } from "next";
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
      zh: "https://btcco.online/zh/guanyu-women",
      ar: "https://btcco.online/ar/man-nahnu",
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
