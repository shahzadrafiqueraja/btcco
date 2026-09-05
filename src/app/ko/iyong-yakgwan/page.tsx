import type { Metadata } from "next";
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
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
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
