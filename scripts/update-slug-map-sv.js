const fs = require("fs");

const svData = {
  "bitcoin-profit-calculator": { svSlug: "bitcoin-vinst-kalkylator", nameSv: "Bitcoin Vinst Kalkylator", descSv: "Beräkna din nettovinst eller förlust (PnL) på Bitcoin med fullt avdrag för handels- och växlingsavgifter." },
  "bitcoin-dca-calculator": { svSlug: "bitcoin-dca-kalkylator", nameSv: "Bitcoin DCA Kalkylator", descSv: "Simulera en regelbunden sparstrategi (Dollar Cost Averaging - DCA) i Bitcoin med historisk kursdata." },
  "satoshi-converter": { svSlug: "satoshi-sek-omvandlare", nameSv: "Satoshi till SEK Omvandlare", descSv: "Omvandla Satoshi till Svenska kronor (SEK), USD och Bitcoin (BTC) med realtidskurser och enhetstabell." },
  "fear-greed-index": { svSlug: "bitcoin-fear-greed-index", nameSv: "Bitcoin Fear & Greed Index", descSv: "Följ kryptomarknadens psykologi och sentiment med ett uppdaterat 30-dagars historiskt diagram och köpnivåer." },
  "bitcoin-halving-countdown": { svSlug: "bitcoin-halvering-nedrakning", nameSv: "Bitcoin Halvering Nedräkning", descSv: "Följ nedräkningen till Bitcoins 5:e blockhalvering 2028 i realtid via live blockchain-data." },
  "mining-profitability-calculator": { svSlug: "bitcoin-mining-lonsamhet-kalkylator", nameSv: "Bitcoin Mining Lönsamhet Kalkylator", descSv: "Beräkna daglig och månatlig nettovinst från ASIC-mining baserat på hashrate och elkostnad (kr/kWh)." },
  "crypto-roi-calculator": { svSlug: "krypto-roi-kalkylator", nameSv: "Krypto ROI Kalkylator", descSv: "Beräkna din avkastning på investeringen (ROI), vinstmultipel (t.ex. 2x, 5x, 10x) och nettovinst efter avgifter." },
  "crypto-tax-estimator": { svSlug: "krypto-skatt-kalkylator-sverige", nameSv: "Krypto Skatt Kalkylator (Sverige)", descSv: "Uppskatta din kapitalvinstskatt för kryptovalutor enligt Skatteverkets 30 % schablonregler." },
  "what-if-i-bought-bitcoin": { svSlug: "om-jag-hade-kopt-bitcoin", nameSv: "Om Jag Hade Köpt Bitcoin Då?", descSv: "Se hur mycket 1 000 kr eller 10 000 kr investerat i Bitcoin mellan 2011 och 2024 skulle vara värt idag." },
  "crypto-liquidation-calculator": { svSlug: "krypto-likvidering-kalkylator", nameSv: "Krypto Likvideringspris Kalkylator", descSv: "Hitta ditt exakta likvideringspris för hävstångspositioner (Long och Short) på Binance, Bybit och derivatbörser." },
  "crypto-staking-calculator": { svSlug: "krypto-staking-avkastning-kalkylator", nameSv: "Krypto Staking Kalkylator", descSv: "Beräkna passiv inkomst och sammansatt ränta (APY) för staking av Ethereum, Solana och andra kryptovalutor." },
  "bitcoin-cagr-calculator": { svSlug: "bitcoin-cagr-kalkylator", nameSv: "Bitcoin CAGR Kalkylator", descSv: "Mät Bitcoins historiska årliga sammansatta tillväxttakt (CAGR) och jämför med OMXS30, S&P 500 och guld." },
  "crypto-position-size-calculator": { svSlug: "krypto-positionsstorlek-kalkylator", nameSv: "Krypto Positionsstorlek Kalkylator", descSv: "Beräkna optimal positionsstorlek baserat på ditt kontosaldo, 1-2 % riskhantering och stop-loss-avstånd." },
  "bitcoin-future-value-calculator": { svSlug: "bitcoin-framtida-varde-kalkylator", nameSv: "Bitcoin Framtida Värde Kalkylator", descSv: "Projicera ditt framtida portföljvärde om Bitcoin når 200 000 $, 500 000 $ eller 1 miljon dollar." },
  "crypto-portfolio-calculator": { svSlug: "krypto-portfolj-kalkylator", nameSv: "Krypto Portfölj Kalkylator", descSv: "Spåra din tillgångsfördelning, totala portföljvärde och orealiserade vinst/förlust utan att koppla någon plånbok." },
  "bitcoin-currency-converter": { svSlug: "bitcoin-sek-valutaomvandlare", nameSv: "Bitcoin SEK Valutaomvandlare", descSv: "Växla Bitcoin till Svenska kronor (SEK), USD och EUR med realtidskurser direkt från kryptomarknaden." },
  "crypto-unit-converter": { svSlug: "bitcoin-enhetsomvandlare", nameSv: "Bitcoin Enhetsomvandlare", descSv: "Omvandla snabbt mellan alla Bitcoin-enheter: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi." },
  "hash-rate-converter": { svSlug: "hashrate-omvandlare", nameSv: "Hashrate Omvandlare", descSv: "Konvertera beräkningskraft för mining mellan H/s, KH/s, MH/s, GH/s, TH/s och EH/s." },
  "bitcoin-fee-estimator": { svSlug: "bitcoin-transaktionsavgift-kalkylator", nameSv: "Bitcoin Transaktionsavgift (Mempool) Kalkylator", descSv: "Se rekommenderade nätverksavgifter i sat/vB från mempoolen för snabba eller billiga transaktioner." },
  "bitcoin-address-validator": { svSlug: "bitcoin-adress-validerare", nameSv: "Bitcoin Adress Validerare", descSv: "Validera syntax och format för Bitcoin-adresser (Legacy, SegWit, Bech32 och Taproot) innan du skickar." },
  "bitcoin-rainbow-chart": { svSlug: "bitcoin-regnbagsdiagram", nameSv: "Bitcoin Regnbågsdiagram (Rainbow Chart)", descSv: "Analysera Bitcoins långsiktiga marknadscykler och ackumuleringszoner med logaritmiska färgband." },
  "bitcoin-ath-calculator": { svSlug: "bitcoin-ath-rekord-kalkylator", nameSv: "Bitcoin ATH Rekord Kalkylator", descSv: "Beräkna nedgången från all-time-high (ATH) och nödvändig procentuell uppgång för ett nytt kursrekord." },
  "bitcoin-inflation-calculator": { svSlug: "bitcoin-inflation-kalkylator", nameSv: "Bitcoin Inflation Kalkylator", descSv: "Jämför Bitcoins matematiskt avtagande utbudsinflation med traditionella fiatvalutors köpkraftsförlust." },
  "bitcoin-millionaire-calculator": { svSlug: "bitcoin-miljonar-kalkylator", nameSv: "Bitcoin Miljonär Kalkylator", descSv: "Räkna ut hur många Bitcoin du behöver ackumulera för att nå 1 miljon kronor eller 1 miljon dollar." },
  "bitcoin-sats-goal-calculator": { svSlug: "satoshi-sparmal-kalkylator", nameSv: "Satoshi Sparmål Kalkylator", descSv: "Skapa en sparplan för att nå 1 miljon Satoshi (0,01 BTC) eller fullfölja målet om 21 miljoner satoshis." },
  "bitcoin-halving-price-calculator": { svSlug: "bitcoin-halvering-pris-kalkylator", nameSv: "Bitcoin Halvering Pris Kalkylator", descSv: "Modellera potentiella cykeltoppar baserat på historiska prismultiplar från halveringarna 2012–2024." },
  "crypto-leverage-pnl-calculator": { svSlug: "krypto-havstang-pnl-kalkylator", nameSv: "Krypto Hävstång & PnL Kalkylator", descSv: "Simulera hävstångshandel från 2x till 100x med marginalkrav, ROE-procent och finansieringsräntor." },
  "bitcoin-atm-fee-calculator": { svSlug: "bitcoin-bankomat-avgift-kalkylator", nameSv: "Bitcoin Bankomat Avgift Kalkylator", descSv: "Beräkna verkliga avgifter och spread vid köp av Bitcoin via fysiska krypto-bankomater (BTM)." },
  "bitcoin-wealth-percentile": { svSlug: "bitcoin-formogenhet-percentil-kalkylator", nameSv: "Bitcoin Förmögenhet Percentil Kalkylator", descSv: "Se vilken global förmögenhetspercentil din plånbok tillhör baserat på on-chain data." },
  "crypto-average-down-calculator": { svSlug: "krypto-snitta-ner-kalkylator", nameSv: "Krypto Snitta Ner (Average Down) Kalkylator", descSv: "Beräkna ditt nya genomsnittliga inköpspris och break-even-kurs när du köper mer i nedgångar." },
  "bitcoin-bear-market-calculator": { svSlug: "bitcoin-bjornmarknad-botten-kalkylator", nameSv: "Bitcoin Björnmarknad Botten Kalkylator", descSv: "Analysera historiska korrektioner på -84 % och -77 % för att identifiera potentiella bottennivåer." },
  "crypto-exchange-fee-calculator": { svSlug: "krypto-bors-avgift-jamforelse", nameSv: "Krypto Börs Avgift Jämförelse", descSv: "Jämför maker- och taker-avgifter mellan ledande svenska och internationella kryptobörser." },
  "bitcoin-stock-to-flow": { svSlug: "bitcoin-stock-to-flow-modell", nameSv: "Bitcoin Stock-to-Flow Modell (S2F)", descSv: "Jämför Bitcoins teoretiska värde baserat på PlanB:s berömda S2F-bristmodell med spotpriset." },
  "bitcoin-retirement-calculator": { svSlug: "bitcoin-pension-fire-kalkylator", nameSv: "Bitcoin Pension & FIRE Kalkylator", descSv: "Planera din ekonomiska frihet och tidiga pensionering (FIRE) med Bitcoin och säker uttagsränta (SWR)." },
  "crypto-profit-target-calculator": { svSlug: "krypto-vinstmal-take-profit-kalkylator", nameSv: "Krypto Vinstmål (Take Profit) Kalkylator", descSv: "Planera stegvisa vinsthemtagningar (Scale-Out Take Profit) och risk/reward-förhållande inför varje trade." }
};

const catMap = {
  calculators: "Kalkylatorer",
  market: "Marknad",
  converters: "Omvandlare",
  technical: "Teknisk"
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Update interface
content = content.replace(
  "  trSlug: string;\n  nameEn: string;",
  "  trSlug: string;\n  svSlug: string;\n  nameEn: string;"
);
content = content.replace(
  "  nameTr: string;\n  descEn: string;",
  "  nameTr: string;\n  nameSv: string;\n  descEn: string;"
);
content = content.replace(
  "  descTr: string;\n  icon: string;",
  "  descTr: string;\n  descSv: string;\n  icon: string;"
);
content = content.replace(
  '  categoryTr: "Hesaplayıcılar" | "Piyasa" | "Dönüştürücüler" | "Teknik";',
  '  categoryTr: "Hesaplayıcılar" | "Piyasa" | "Dönüştürücüler" | "Teknik";\n  categorySv: "Kalkylatorer" | "Marknad" | "Omvandlare" | "Teknisk";'
);

// 2. Add Swedish data to each entry in SLUG_MAP
for (const [enSlug, data] of Object.entries(svData)) {
  const targetPattern = new RegExp(`enSlug:\\s*"${enSlug}",[\\s\\S]*?categoryTr:\\s*"[^"]+",`);
  const match = content.match(targetPattern);
  if (match) {
    let block = match[0];
    block = block.replace(
      /trSlug:\s*"([^"]+)",/,
      `trSlug: "$1",\n    svSlug: "${data.svSlug}",`
    );
    block = block.replace(
      /nameTr:\s*"([^"]+)",/,
      `nameTr: "$1",\n    nameSv: "${data.nameSv}",`
    );
    block = block.replace(
      /descTr:\s*"([^"]+)",/,
      `descTr: "$1",\n    descSv: "${data.descSv}",`
    );
    const catMatch = block.match(/category:\s*"([^"]+)",/);
    const cat = catMatch ? catMatch[1] : "calculators";
    const catSv = catMap[cat] || "Kalkylatorer";
    block = block.replace(
      /categoryTr:\s*"([^"]+)",/,
      `categoryTr: "$1",\n    categorySv: "${catSv}",`
    );
    content = content.replace(match[0], block);
  }
}

// 3. Add Swedish helper functions at bottom
const helperFunctions = `
export function getMappingBySvSlug(svSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.svSlug === svSlug);
}

export function getSvUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getSvUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getEnUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getItUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getNlUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getPlUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getTrUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}
`;

content += helperFunctions;
fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Updated src/lib/slug-map.ts with Swedish 10-way mappings!");