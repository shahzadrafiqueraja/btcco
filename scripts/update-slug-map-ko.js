const fs = require("fs");

const koData = {
  "bitcoin-profit-calculator": { koSlug: "bitcoin-suik-gyesangi", nameKo: "비트코인 수익 계산기", descKo: "거래소 수수료(지정가/시장가), 매수가 및 매도가를 반영한 비트코인 순수익, 투자수익률(ROI), 손익(PnL)을 실시간으로 정밀 계산." },
  "bitcoin-dca-calculator": { koSlug: "bitcoin-dca-jeoknip-gyesangi", nameKo: "비트코인 DCA 적립식 투자 계산기", descKo: "바이낸스 공식 과거 실적 데이터를 기반으로 정기 적립식 투자(DCA)의 성과와 일시불 거치식 투자의 수익률을 실시간 비교 시뮬레이션." },
  "satoshi-converter": { koSlug: "satoshi-krw-byeonhwan-gyesangi", nameKo: "사토시·원화(KRW) 변환기", descKo: "사토시(Satoshi), 비트코인(BTC), 원화(KRW), 미국 달러(USD)를 실시간 시장 환율로 상호 즉시 변환." },
  "fear-greed-index": { koSlug: "bitcoin-gongpo-tamyok-jisu", nameKo: "비트코인 공포·탐욕 지수", descKo: "변동성, 시장 거래량, SNS 심리를 반영한 암호화폐 시장 감정 지수(0-100)와 30일간의 추세 및 과거 저점 매수 신호 제공." },
  "bitcoin-halving-countdown": { koSlug: "bitcoin-ban-gamgi-kaunteudaun", nameKo: "비트코인 반감기 카운트다운", descKo: "2028년 제5차 비트코인 반감기까지의 잔여 일수, 실시간 블록 높이, 채굴 보상 감소(3.125→1.5625 BTC) 실시간 타이머." },
  "mining-profitability-calculator": { koSlug: "bitcoin-chaegul-suikseong-gyesangi", nameKo: "비트코인 채굴 수익성 계산기", descKo: "해시레이트, 소비 전력(W), 전기요금(kWh당 원화/달러), ASIC 장비 비용을 바탕으로 채굴 순이익과 손익분기점을 정밀 계산." },
  "crypto-roi-calculator": { koSlug: "crypto-roi-suikryul-gyesangi", nameKo: "암호화폐 ROI(투자수익률) 계산기", descKo: "매수·매도 거래 수수료를 차감한 실질 투자수익률(ROI), 자본 배수, 순이익을 한눈에 산출하는 투자자 필수 도구." },
  "crypto-tax-estimator": { koSlug: "crypto-segeum-gyesangi", nameKo: "가상자산 세금 계산기", descKo: "가상자산 양도차익, 소득세율, 기본공제액을 반영한 예상 납부 세액 및 절세 전략 시뮬레이터." },
  "crypto-liquidation-calculator": { koSlug: "crypto-cheongsan-gagyeok-gyesangi", nameKo: "가상자산 강제청산가 계산기", descKo: "선물 및 마진 거래에서 레버리지 배율, 진입가, 유지증거금을 고려한 롱·숏 강제청산(로스컷) 가격 정밀 산출." },
  "what-if-i-bought-bitcoin": { koSlug: "gwageo-bitcoin-sasseumyeon", nameKo: "과거에 비트코인을 샀더라면?", descKo: "2010년부터 2024년까지 과거 특정 시점에 비트코인을 매수했을 경우 현재 보유 자산 가치와 누적 수익률을 시뮬레이션." },
  "crypto-leverage-pnl-calculator": { koSlug: "crypto-leverage-pnl-gyesangi", nameKo: "암호화폐 레버리지 PnL 계산기", descKo: "2배부터 125배까지 레버리지 거래 시 필요 증거금, 청산 위험도, 펀딩비 및 목표 수익금 산출." },
  "bitcoin-cagr-calculator": { koSlug: "bitcoin-cagr-yeonpyeonggyun-seongjangryul-gyesangi", nameKo: "비트코인 CAGR(연평균 복리 성장률) 계산기", descKo: "보유 기간별 비트코인의 연평균 복리 성장률(CAGR)을 산출하고 금(Gold), S&P 500 지수와 비교 분석." },
  "bitcoin-future-value-calculator": { koSlug: "bitcoin-mirae-gachi-gyesangi", nameKo: "비트코인 미래 가치 예측 계산기", descKo: "연간 목표 성장률 시나리오를 바탕으로 5년, 10년, 20년 후 비트코인의 복리 자산 가치를 시뮬레이션." },
  "crypto-portfolio-calculator": { koSlug: "crypto-portfolio-gyesangi", nameKo: "암호화폐 포트폴리오 비중 계산기", descKo: "지갑 연결 없이 코인별 투자 비중, 평균 매수가, 미실현 손익(평가손익)을 안전하게 실시간 추적." },
  "bitcoin-currency-converter": { koSlug: "bitcoin-hwanryul-byeonhwan-gyesangi", nameKo: "비트코인 환율 변환기 (BTC/KRW)", descKo: "비트코인과 대한민국 원화(KRW), 미국 달러(USD), 유로(EUR) 등 전 세계 주요 법정화폐 간 실시간 환율 상호 변환." },
  "crypto-unit-converter": { koSlug: "bitcoin-danwi-byeonhwan-gyesangi", nameKo: "비트코인 단위 변환기", descKo: "BTC, mBTC, bits, Satoshi, Finney, Nakamoto 등 모든 비트코인 블록체인 단위를 실시간으로 완벽 동기화 변환." },
  "hash-rate-converter": { koSlug: "chaegul-hashrate-danwi-byeonhwan-gyesangi", nameKo: "채굴 해시레이트 단위 변환기", descKo: "채굴 연산력 단위(H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s)를 실시간으로 상호 변환." },
  "bitcoin-fee-estimator": { koSlug: "bitcoin-songgeum-sususryo-gyesangi", nameKo: "비트코인 송금 수수료(Gas/Fee) 예측기", descKo: "Mempool 실시간 네트워크 혼잡도를 바탕으로 우선순위별 권장 sat/vB 요율 및 원화·달러 환산 수수료 산출." },
  "bitcoin-address-validator": { koSlug: "bitcoin-juso-geomjeung-dogu", nameKo: "비트코인 지갑 주소 검증기", descKo: "Legacy(1...), SegWit(3...), Native SegWit(bc1q...), Taproot(bc1p...) 포맷 유효성 및 체크섬을 즉시 검증." },
  "bitcoin-rainbow-chart": { koSlug: "bitcoin-rainbow-chart-mujege-chateu", nameKo: "비트코인 레인보우 차트 (Rainbow Chart)", descKo: "장기 로그 회귀 모델을 기반으로 비트코인의 역사적 과열·버블 구간과 최적의 저가 매집 구간을 시각화 분석." },
  "bitcoin-ath-calculator": { koSlug: "bitcoin-ath-gogajeom-harakryul-gyesangi", nameKo: "비트코인 역대 최고가(ATH) 대비 하락률 계산기", descKo: "사상 최고치(ATH) 대비 현재 하락률(MDD)과 전고점 회복을 위해 필요한 상승률을 계산." },
  "bitcoin-inflation-calculator": { koSlug: "bitcoin-inflation-heji-gyesangi", nameKo: "비트코인 인플레이션·구매력 방어 계산기", descKo: "법정화폐 통화량 팽창에 따른 가치 하락과 공급량이 정해진 비트코인의 장기 구매력 보존 효과 비교." },
  "bitcoin-millionaire-calculator": { koSlug: "bitcoin-baekmanjangja-gyesangi", nameKo: "비트코인 백만장자(10억 클럽) 달성 계산기", descKo: "미래 목표 가격(1억, 5억, 10억, 100만 달러 등) 도달 시 순자산 100만 달러를 달성하는 데 필요한 BTC 수량 역산." },
  "bitcoin-sats-goal-calculator": { koSlug: "satoshi-jeoknip-mokpyo-gyesangi", nameKo: "사토시 모으기(Stacking Sats) 목표 계산기", descKo: "100만 사토시, 1000만 사토시, 혹은 1 BTC 달성을 위한 주기별 적립 매수 금액과 기간 계획 수립." },
  "crypto-average-down-calculator": { koSlug: "crypto-multhagi-pyeongdan-gyesangi", nameKo: "암호화폐 물타기·평균단가 계산기", descKo: "하락장에서 분할 추가 매수(물타기) 시 새로운 평균 매입 단가와 본전 회복 손익분기점을 정밀 계산." },
  "crypto-position-size-calculator": { koSlug: "crypto-position-size-risk-gyesangi", nameKo: "암호화폐 포지션 규모 및 리스크 관리 계산기", descKo: "총 자본 대비 허용 위험 비율(1~2%)과 손절 라인(Stop Loss)에 기반한 최적의 포지션 진입 크기 산출." },
  "crypto-profit-target-calculator": { koSlug: "crypto-ikjeol-mokpyoga-take-profit-gyesangi", nameKo: "암호화폐 분할 익절(Take Profit) 목표 계산기", descKo: "다단계 분할 매도 전략(래더 엑시트)에 따른 평균 실현 가격과 최종 확정 순익 시뮬레이션." },
  "crypto-exchange-fee-calculator": { koSlug: "crypto-georaeso-sususryo-bigyo", nameKo: "국내외 암호화폐 거래소 수수료 비교", descKo: "업비트, 빗썸, 바이낸스, 바이비트 등 주요 거래소의 메이커(지정가) 및 테이커(시장가) 수수료를 한눈에 비교." },
  "bitcoin-stock-to-flow": { koSlug: "bitcoin-stock-to-flow-s2f-model", nameKo: "비트코인 Stock-to-Flow(S2F) 모델", descKo: "비트코인의 희소성과 반감기 주기를 기반으로 한 PlanB의 장기 가격 예측 밴드 실시간 추적." },
  "crypto-staking-calculator": { koSlug: "crypto-staking-suikryul-gyesangi", nameKo: "가상자산 스테이킹 이자율(APY/APR) 계산기", descKo: "단리(APR) 및 복리(APY), 재투자 주기, 검증인 수수료를 반영한 실질 스테이킹 보상 산출." },
  "bitcoin-atm-fee-calculator": { koSlug: "bitcoin-atm-sususryo-gyesangi", nameKo: "비트코인 ATM 수수료 계산기", descKo: "오프라인 비트코인 ATM 이용 시 발생하는 스프레드, 운영 수수료와 거래소 대비 숨은 프리미엄 분석." },
  "bitcoin-bear-market-calculator": { koSlug: "bitcoin-yaksejang-badak-gyesangi", nameKo: "비트코인 하락장·바닥가 예측 계산기", descKo: "과거 4년 주기 사이클의 역사적 최대 하락폭(-84%, -77% 등)을 분석하여 잠재적 바닥 지지선 예측." },
  "bitcoin-halving-price-calculator": { koSlug: "bitcoin-ban-gamgi-hu-gagyeok-gyesangi", nameKo: "비트코인 반감기 후 가격 예측 계산기", descKo: "역대 반감기 사이클(2012, 2016, 2020, 2024)의 가격 상승 배수를 기반으로 다음 사이클 잠재 가격 시뮬레이션." },
  "bitcoin-wealth-percentile": { koSlug: "bitcoin-jasan-sunwi-percentile-gyesangi", nameKo: "비트코인 자산 상위 백분위 순위 계산기", descKo: "온체인 주소 분포 데이터를 기반으로 내 비트코인 보유량이 전 세계 홀더 중 상위 몇 %인지 실시간 확인." },
  "bitcoin-retirement-calculator": { koSlug: "bitcoin-euntoe-fire-gyesangi", nameKo: "비트코인 조기 은퇴 및 FIRE 계산기", descKo: "트리니티 스터디 4% 인출률 규칙과 비트코인 성장 모델을 결합하여 조기 은퇴(FIRE)에 필요한 목표 자산 산출." }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add koSlug, nameKo, descKo, categoryKo to ToolSlugMapping interface
content = content.replace(
  "  jaSlug: string;\n",
  "  jaSlug: string;\n  koSlug: string;\n"
);
content = content.replace(
  "  nameJa: string;\n",
  "  nameJa: string;\n  nameKo: string;\n"
);
content = content.replace(
  "  descJa: string;\n",
  "  descJa: string;\n  descKo: string;\n"
);
content = content.replace(
  '  categoryJa: "計算ツール" | "市場指標" | "換算ツール" | "テクニカル";\n',
  '  categoryJa: "計算ツール" | "市場指標" | "換算ツール" | "テクニカル";\n  categoryKo: "계산기" | "시장 & 시세" | "단위 변환" | "기술 분석";\n'
);

// 2. Add ko fields to each item in SLUG_MAP
const catKoMap = {
  calculators: "계산기",
  market: "시장 & 시세",
  converters: "단위 변환",
  technical: "기술 분석"
};

for (const [enSlug, data] of Object.entries(koData)) {
  const marker = `enSlug: "${enSlug}",`;
  const idx = content.indexOf(marker);
  if (idx === -1) {
    console.error(`Marker not found for ${enSlug}`);
    continue;
  }

  // Find closing of this object
  const nextObjIdx = content.indexOf("  },", idx);
  if (nextObjIdx === -1) {
    console.error(`Closing not found for ${enSlug}`);
    continue;
  }

  const piece = content.substring(idx, nextObjIdx);
  if (piece.includes("koSlug:")) continue;

  // Determine category
  const catMatch = piece.match(/category:\s*"([^"]+)"/);
  const cat = catMatch ? catMatch[1] : "calculators";
  const catKo = catKoMap[cat] || "계산기";

  const addition = `    koSlug: "${data.koSlug}",\n    nameKo: "${data.nameKo}",\n    descKo: "${data.descKo}",\n    categoryKo: "${catKo}",\n`;
  content = content.substring(0, nextObjIdx) + addition + content.substring(nextObjIdx);
}

// 3. Add getMappingByKoSlug
const getMappingByKo = `
export function getMappingByKoSlug(koSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.koSlug === koSlug);
}
`;

if (!content.includes("getMappingByKoSlug")) {
  content = content.replace(
    "export function getMappingByJaSlug",
    getMappingByKo + "\nexport function getMappingByJaSlug"
  );
}

// 4. Add all 17-way bidirectional URL helpers for Korean
const existingLangs = [
  { code: "en", prefix: "/tools/", getSlug: "enSlug", cap: "En" },
  { code: "es", prefix: "/es/herramientas/", getSlug: "esSlug", cap: "Es" },
  { code: "de", prefix: "/de/werkzeuge/", getSlug: "deSlug", cap: "De" },
  { code: "fr", prefix: "/fr/outils/", getSlug: "frSlug", cap: "Fr" },
  { code: "pt", prefix: "/pt/ferramentas/", getSlug: "ptSlug", cap: "Pt" },
  { code: "it", prefix: "/it/strumenti/", getSlug: "itSlug", cap: "It" },
  { code: "nl", prefix: "/nl/tools/", getSlug: "nlSlug", cap: "Nl" },
  { code: "pl", prefix: "/pl/narzedzia/", getSlug: "plSlug", cap: "Pl" },
  { code: "tr", prefix: "/tr/araclar/", getSlug: "trSlug", cap: "Tr" },
  { code: "sv", prefix: "/sv/verktyg/", getSlug: "svSlug", cap: "Sv" },
  { code: "ro", prefix: "/ro/instrumente/", getSlug: "roSlug", cap: "Ro" },
  { code: "id", prefix: "/id/alat/", getSlug: "idSlug", cap: "Id" },
  { code: "ru", prefix: "/ru/instrumenty/", getSlug: "ruSlug", cap: "Ru" },
  { code: "uk", prefix: "/uk/instrumenty/", getSlug: "ukSlug", cap: "Uk" },
  { code: "vi", prefix: "/vi/cong-cu/", getSlug: "viSlug", cap: "Vi" },
  { code: "ja", prefix: "/ja/tsuru/", getSlug: "jaSlug", cap: "Ja" },
];

let helperFns = "\n// --- Korean (ko) 17-Way Bidirectional URL Helpers ---\n";

for (const other of existingLangs) {
  // getKoUrlFor<Other>Slug
  helperFns += `export function getKoUrlFor${other.cap}Slug(${other.code}Slug: string): string {
  const m = SLUG_MAP.find((item) => item.${other.getSlug} === ${other.code}Slug);
  return m ? \`/ko/dogu/\${m.koSlug}\` : "/ko/dogu";
}\n\n`;

  // get<Other>UrlForKoSlug
  helperFns += `export function get${other.cap}UrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? \`\${"${other.prefix}"}\${m.${other.getSlug}}\` : "${other.prefix.replace(/\/$/, "")}";
}\n\n`;
}

if (!content.includes("getKoUrlForEnSlug")) {
  content += helperFns;
}

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated src/lib/slug-map.ts with Korean metadata and 17-way bidirectional helpers!");
