// Korean SEO Metadata Registry for all 35 Tools with 17-Way Symmetrical Hreflang Clusters
import type { Metadata } from "next";
import { getMappingByKoSlug } from "./slug-map";

export interface ToolSEOMetaKo {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataKo(koSlug: string, meta: ToolSEOMetaKo): Metadata {
  const mapping = getMappingByKoSlug(koSlug);
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;
  const trUrl = mapping ? `${SITE}/tr/araclar/${mapping.trSlug}` : `${SITE}/tr/araclar`;
  const svUrl = mapping ? `${SITE}/sv/verktyg/${mapping.svSlug}` : `${SITE}/sv/verktyg`;
  const roUrl = mapping ? `${SITE}/ro/instrumente/${mapping.roSlug}` : `${SITE}/ro/instrumente`;
  const idUrl = mapping ? `${SITE}/id/alat/${mapping.idSlug}` : `${SITE}/id/alat`;
  const ruUrl = mapping ? `${SITE}/ru/instrumenty/${mapping.ruSlug}` : `${SITE}/ru/instrumenty`;
  const ukUrl = mapping ? `${SITE}/uk/instrumenty/${mapping.ukSlug}` : `${SITE}/uk/instrumenty`;
  const viUrl = mapping ? `${SITE}/vi/cong-cu/${mapping.viSlug}` : `${SITE}/vi/cong-cu`;
  const jaUrl = mapping ? `${SITE}/ja/tsuru/${mapping.jaSlug}` : `${SITE}/ja/tsuru`;
  const koUrl = `${SITE}/ko/dogu/${koSlug}`;
  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;
  const arUrl = mapping ? `${SITE}/ar/adawat/${mapping.arSlug}` : `${SITE}/ar/adawat`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    alternates: {
      canonical: koUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        de: deUrl,
        fr: frUrl,
        pt: ptUrl,
        it: itUrl,
        nl: nlUrl,
        pl: plUrl,
        tr: trUrl,
        sv: svUrl,
        ro: roUrl,
        id: idUrl,
        ru: ruUrl,
        uk: ukUrl,
        vi: viUrl,
        ja: jaUrl,
        ko: koUrl,
        zh: zhUrl,
        ar: arUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: koUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "ko_KR",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export function buildWebAppSchemaKo(koSlug: string, toolName: string, desc: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${toolName} — BTCCO`,
    url: `${SITE}/ko/dogu/${koSlug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KRW",
    },
    description: desc,
  };
}

export function buildBreadcrumbSchemaKo(koSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "홈",
        item: `${SITE}/ko`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "도구 목록",
        item: `${SITE}/ko/dogu`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/ko/dogu/${koSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_KO: Record<string, ToolSEOMetaKo> = {
  "bitcoin-suik-gyesangi": {
    title: "비트코인 수익 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "거래소 수수료(지정가/시장가), 매수가 및 매도가를 반영한 비트코인 순수익, 투자수익률(ROI), 손익(PnL)을 실시간으로 정밀 계산.",
    keywords: ["비트코인 수익 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-dca-jeoknip-gyesangi": {
    title: "비트코인 DCA 적립식 투자 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "바이낸스 공식 과거 실적 데이터를 기반으로 정기 적립식 투자(DCA)의 성과와 일시불 거치식 투자의 수익률을 실시간 비교 시뮬레이션.",
    keywords: ["비트코인 DCA 적립식 투자 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "satoshi-krw-byeonhwan-gyesangi": {
    title: "사토시·원화(KRW) 변환기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "사토시(Satoshi), 비트코인(BTC), 원화(KRW), 미국 달러(USD)를 실시간 시장 환율로 상호 즉시 변환.",
    keywords: ["사토시·원화(KRW) 변환기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-gongpo-tamyok-jisu": {
    title: "비트코인 공포·탐욕 지수 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "변동성, 시장 거래량, SNS 심리를 반영한 암호화폐 시장 감정 지수(0-100)와 30일간의 추세 및 과거 저점 매수 신호 제공.",
    keywords: ["비트코인 공포·탐욕 지수", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-ban-gamgi-kaunteudaun": {
    title: "비트코인 반감기 카운트다운 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "2028년 제5차 비트코인 반감기까지의 잔여 일수, 실시간 블록 높이, 채굴 보상 감소(3.125→1.5625 BTC) 실시간 타이머.",
    keywords: ["비트코인 반감기 카운트다운", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-chaegul-suikseong-gyesangi": {
    title: "비트코인 채굴 수익성 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "해시레이트, 소비 전력(W), 전기요금(kWh당 원화/달러), ASIC 장비 비용을 바탕으로 채굴 순이익과 손익분기점을 정밀 계산.",
    keywords: ["비트코인 채굴 수익성 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-roi-suikryul-gyesangi": {
    title: "암호화폐 ROI(투자수익률) 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "매수·매도 거래 수수료를 차감한 실질 투자수익률(ROI), 자본 배수, 순이익을 한눈에 산출하는 투자자 필수 도구.",
    keywords: ["암호화폐 ROI(투자수익률) 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-segeum-gyesangi": {
    title: "가상자산 세금 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "가상자산 양도차익, 소득세율, 기본공제액을 반영한 예상 납부 세액 및 절세 전략 시뮬레이터.",
    keywords: ["가상자산 세금 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "gwageo-bitcoin-sasseumyeon": {
    title: "과거에 비트코인을 샀더라면? — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "2010년부터 2024년까지 과거 특정 시점에 비트코인을 매수했을 경우 현재 보유 자산 가치와 누적 수익률을 시뮬레이션.",
    keywords: ["과거에 비트코인을 샀더라면?", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-cheongsan-gagyeok-gyesangi": {
    title: "가상자산 강제청산가 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "선물 및 마진 거래에서 레버리지 배율, 진입가, 유지증거금을 고려한 롱·숏 강제청산(로스컷) 가격 정밀 산출.",
    keywords: ["가상자산 강제청산가 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-staking-suikryul-gyesangi": {
    title: "가상자산 스테이킹 이자율(APY/APR) 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "단리(APR) 및 복리(APY), 재투자 주기, 검증인 수수료를 반영한 실질 스테이킹 보상 산출.",
    keywords: ["가상자산 스테이킹 이자율(APY/APR) 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-cagr-yeonpyeonggyun-seongjangryul-gyesangi": {
    title: "비트코인 CAGR(연평균 복리 성장률) 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "보유 기간별 비트코인의 연평균 복리 성장률(CAGR)을 산출하고 금(Gold), S&P 500 지수와 비교 분석.",
    keywords: ["비트코인 CAGR(연평균 복리 성장률) 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-position-size-risk-gyesangi": {
    title: "암호화폐 포지션 규모 및 리스크 관리 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "총 자본 대비 허용 위험 비율(1~2%)과 손절 라인(Stop Loss)에 기반한 최적의 포지션 진입 크기 산출.",
    keywords: ["암호화폐 포지션 규모 및 리스크 관리 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-mirae-gachi-gyesangi": {
    title: "비트코인 미래 가치 예측 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "연간 목표 성장률 시나리오를 바탕으로 5년, 10년, 20년 후 비트코인의 복리 자산 가치를 시뮬레이션.",
    keywords: ["비트코인 미래 가치 예측 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-portfolio-gyesangi": {
    title: "암호화폐 포트폴리오 비중 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "지갑 연결 없이 코인별 투자 비중, 평균 매수가, 미실현 손익(평가손익)을 안전하게 실시간 추적.",
    keywords: ["암호화폐 포트폴리오 비중 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-hwanryul-byeonhwan-gyesangi": {
    title: "비트코인 환율 변환기 (BTC/KRW) — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "비트코인과 대한민국 원화(KRW), 미국 달러(USD), 유로(EUR) 등 전 세계 주요 법정화폐 간 실시간 환율 상호 변환.",
    keywords: ["비트코인 환율 변환기 (BTC/KRW)", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-danwi-byeonhwan-gyesangi": {
    title: "비트코인 단위 변환기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "BTC, mBTC, bits, Satoshi, Finney, Nakamoto 등 모든 비트코인 블록체인 단위를 실시간으로 완벽 동기화 변환.",
    keywords: ["비트코인 단위 변환기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "chaegul-hashrate-danwi-byeonhwan-gyesangi": {
    title: "채굴 해시레이트 단위 변환기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "채굴 연산력 단위(H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s)를 실시간으로 상호 변환.",
    keywords: ["채굴 해시레이트 단위 변환기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-songgeum-sususryo-gyesangi": {
    title: "비트코인 송금 수수료(Gas/Fee) 예측기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "Mempool 실시간 네트워크 혼잡도를 바탕으로 우선순위별 권장 sat/vB 요율 및 원화·달러 환산 수수료 산출.",
    keywords: ["비트코인 송금 수수료(Gas/Fee) 예측기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-juso-geomjeung-dogu": {
    title: "비트코인 지갑 주소 검증기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "Legacy(1...), SegWit(3...), Native SegWit(bc1q...), Taproot(bc1p...) 포맷 유효성 및 체크섬을 즉시 검증.",
    keywords: ["비트코인 지갑 주소 검증기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-rainbow-chart-mujege-chateu": {
    title: "비트코인 레인보우 차트 (Rainbow Chart) — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "장기 로그 회귀 모델을 기반으로 비트코인의 역사적 과열·버블 구간과 최적의 저가 매집 구간을 시각화 분석.",
    keywords: ["비트코인 레인보우 차트 (Rainbow Chart)", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-ath-gogajeom-harakryul-gyesangi": {
    title: "비트코인 역대 최고가(ATH) 대비 하락률 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "사상 최고치(ATH) 대비 현재 하락률(MDD)과 전고점 회복을 위해 필요한 상승률을 계산.",
    keywords: ["비트코인 역대 최고가(ATH) 대비 하락률 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-inflation-heji-gyesangi": {
    title: "비트코인 인플레이션·구매력 방어 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "법정화폐 통화량 팽창에 따른 가치 하락과 공급량이 정해진 비트코인의 장기 구매력 보존 효과 비교.",
    keywords: ["비트코인 인플레이션·구매력 방어 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-baekmanjangja-gyesangi": {
    title: "비트코인 백만장자(10억 클럽) 달성 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "미래 목표 가격(1억, 5억, 10억, 100만 달러 등) 도달 시 순자산 100만 달러를 달성하는 데 필요한 BTC 수량 역산.",
    keywords: ["비트코인 백만장자(10억 클럽) 달성 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "satoshi-jeoknip-mokpyo-gyesangi": {
    title: "사토시 모으기(Stacking Sats) 목표 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "100만 사토시, 1000만 사토시, 혹은 1 BTC 달성을 위한 주기별 적립 매수 금액과 기간 계획 수립.",
    keywords: ["사토시 모으기(Stacking Sats) 목표 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-ban-gamgi-hu-gagyeok-gyesangi": {
    title: "비트코인 반감기 후 가격 예측 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "역대 반감기 사이클(2012, 2016, 2020, 2024)의 가격 상승 배수를 기반으로 다음 사이클 잠재 가격 시뮬레이션.",
    keywords: ["비트코인 반감기 후 가격 예측 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-leverage-pnl-gyesangi": {
    title: "암호화폐 레버리지 PnL 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "2배부터 125배까지 레버리지 거래 시 필요 증거금, 청산 위험도, 펀딩비 및 목표 수익금 산출.",
    keywords: ["암호화폐 레버리지 PnL 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-atm-sususryo-gyesangi": {
    title: "비트코인 ATM 수수료 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "오프라인 비트코인 ATM 이용 시 발생하는 스프레드, 운영 수수료와 거래소 대비 숨은 프리미엄 분석.",
    keywords: ["비트코인 ATM 수수료 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-jasan-sunwi-percentile-gyesangi": {
    title: "비트코인 자산 상위 백분위 순위 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "온체인 주소 분포 데이터를 기반으로 내 비트코인 보유량이 전 세계 홀더 중 상위 몇 %인지 실시간 확인.",
    keywords: ["비트코인 자산 상위 백분위 순위 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-multhagi-pyeongdan-gyesangi": {
    title: "암호화폐 물타기·평균단가 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "하락장에서 분할 추가 매수(물타기) 시 새로운 평균 매입 단가와 본전 회복 손익분기점을 정밀 계산.",
    keywords: ["암호화폐 물타기·평균단가 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-yaksejang-badak-gyesangi": {
    title: "비트코인 하락장·바닥가 예측 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "과거 4년 주기 사이클의 역사적 최대 하락폭(-84%, -77% 등)을 분석하여 잠재적 바닥 지지선 예측.",
    keywords: ["비트코인 하락장·바닥가 예측 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-georaeso-sususryo-bigyo": {
    title: "국내외 암호화폐 거래소 수수료 비교 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "업비트, 빗썸, 바이낸스, 바이비트 등 주요 거래소의 메이커(지정가) 및 테이커(시장가) 수수료를 한눈에 비교.",
    keywords: ["국내외 암호화폐 거래소 수수료 비교", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-stock-to-flow-s2f-model": {
    title: "비트코인 Stock-to-Flow(S2F) 모델 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "비트코인의 희소성과 반감기 주기를 기반으로 한 PlanB의 장기 가격 예측 밴드 실시간 추적.",
    keywords: ["비트코인 Stock-to-Flow(S2F) 모델", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "bitcoin-euntoe-fire-gyesangi": {
    title: "비트코인 조기 은퇴 및 FIRE 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "트리니티 스터디 4% 인출률 규칙과 비트코인 성장 모델을 결합하여 조기 은퇴(FIRE)에 필요한 목표 자산 산출.",
    keywords: ["비트코인 조기 은퇴 및 FIRE 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
  "crypto-ikjeol-mokpyoga-take-profit-gyesangi": {
    title: "암호화폐 분할 익절(Take Profit) 목표 계산기 — 무료 온라인 암호화폐 계산 도구 | BTCCO",
    description: "다단계 분할 매도 전략(래더 엑시트)에 따른 평균 실현 가격과 최종 확정 순익 시뮬레이션.",
    keywords: ["암호화폐 분할 익절(Take Profit) 목표 계산기", "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"],
  },
};
