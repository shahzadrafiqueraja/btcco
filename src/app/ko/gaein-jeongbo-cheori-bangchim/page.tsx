import type { Metadata } from "next";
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
      zh: "https://btcco.online/zh/yinsi-zhengce",
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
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
