const fs = require("fs");

const nlData = {
  "bitcoin-profit-calculator": { nlSlug: "bitcoin-winst-calculator", nameNl: "Bitcoin Winst Calculator", descNl: "Bereken direct je nettowinst of verlies op Bitcoin met aftrek van handelskosten en beurscommissies." },
  "bitcoin-dca-calculator": { nlSlug: "bitcoin-dca-calculator", nameNl: "Bitcoin DCA Calculator", descNl: "Simuleer periodieke Bitcoin-aankopen (Dollar Cost Averaging) met officiële historische koersdata." },
  "satoshi-converter": { nlSlug: "satoshi-naar-euro-converter", nameNl: "Satoshi naar Euro Converter", descNl: "Reken direct Satoshi om naar Euro (EUR), Dollar (USD) en Bitcoin (BTC) met actuele live wisselkoersen." },
  "fear-greed-index": { nlSlug: "bitcoin-fear-greed-index", nameNl: "Bitcoin Fear & Greed Index", descNl: "Bekijk het huidige marktsentiment voor Bitcoin met 30-daagse historische grafiek en koopzones." },
  "bitcoin-halving-countdown": { nlSlug: "bitcoin-halving-countdown", nameNl: "Bitcoin Halving Countdown", descNl: "Live aftelklok naar de 5e Bitcoin halving in 2028 met historische blokbeloningen en cyclusstatistieken." },
  "mining-profitability-calculator": { nlSlug: "bitcoin-mining-calculator", nameNl: "Bitcoin Mining Winstgevendheid", descNl: "Bereken je mining-opbrengsten op basis van hashrate, stroomkosten per kWh en ASIC-hardware." },
  "crypto-roi-calculator": { nlSlug: "crypto-roi-calculator", nameNl: "Crypto ROI Calculator", descNl: "Bereken je Return on Investment (ROI), winstmultiplier (bijv. 5x, 10x) en nettorendement op crypto." },
  "crypto-tax-estimator": { nlSlug: "crypto-belasting-calculator-nederland", nameNl: "Crypto Belasting Calculator (Box 3)", descNl: "Schat je crypto vermogensrendementsheffing in Nederland (Box 3 heffingvrij vermogen en peildatum 1 januari)." },
  "what-if-i-bought-bitcoin": { nlSlug: "wat-als-ik-bitcoin-had-gekocht", nameNl: "Wat Als Ik Eerder Bitcoin Had Gekocht?", descNl: "Ontdek wat een investering van €100 of €1.000 in Bitcoin tussen 2011 en 2024 vandaag waard zou zijn." },
  "crypto-liquidation-calculator": { nlSlug: "crypto-liquidatie-calculator", nameNl: "Crypto Liquidatie Calculator", descNl: "Bereken je exacte liquidatieprijs voor hefboomposities (Long en Short) op Binance, Bybit en Bitvavo." },
  "crypto-staking-calculator": { nlSlug: "crypto-staking-calculator", nameNl: "Crypto Staking Calculator", descNl: "Bereken passieve inkomsten uit staking voor Ethereum, Solana en Cardano met samengesteld rendement (APY)." },
  "bitcoin-cagr-calculator": { nlSlug: "bitcoin-cagr-calculator", nameNl: "Bitcoin CAGR Calculator", descNl: "Bereken het samengestelde jaarlijkse groeipercentage (CAGR) van Bitcoin over elke periode en vergelijk met de AEX en S&P 500." },
  "crypto-position-size-calculator": { nlSlug: "crypto-positiegrootte-calculator", nameNl: "Crypto Positiegrootte Calculator", descNl: "Bepaal je ideale ordergrootte op basis van accountgrootte, maximaal risico (1-2%) en stop loss." },
  "bitcoin-future-value-calculator": { nlSlug: "bitcoin-toekomstige-waarde-calculator", nameNl: "Bitcoin Toekomstige Waarde Calculator", descNl: "Projecteer je toekomstige Bitcoin-vermogen bij koersscenario's van €150k, €500k of €1 miljoen." },
  "crypto-portfolio-calculator": { nlSlug: "crypto-portfolio-tracker-calculator", nameNl: "Crypto Portfolio Calculator", descNl: "Volg je totale portfoliowaarde, allocatiepercentages en niet-gerealiseerde winst/verlies zonder wallet te koppelen." },
  "bitcoin-currency-converter": { nlSlug: "bitcoin-naar-euro-converter", nameNl: "Bitcoin naar Euro Converter", descNl: "Reken Bitcoin direct om naar Euro (EUR), Dollar (USD), Britse Pond (GBP) en wereldvaluta's." },
  "crypto-unit-converter": { nlSlug: "crypto-eenheden-converter", nameNl: "Bitcoin Eenheden Converter", descNl: "Synchroniseer alle Bitcoin-denominaties: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi." },
  "hash-rate-converter": { nlSlug: "hashrate-converter", nameNl: "Bitcoin Hashrate Converter", descNl: "Reken rekenkracht voor mining eenvoudig om tussen H/s, MH/s, GH/s, TH/s en EH/s." },
  "bitcoin-fee-estimator": { nlSlug: "bitcoin-transactiekosten-estimator", nameNl: "Bitcoin Transactiekosten Estimator", descNl: "Actuele mempool-aanbevelingen voor netwerkkosten (sat/vB) voor snelle of goedkope transacties." },
  "bitcoin-address-validator": { nlSlug: "bitcoin-adres-validator", nameNl: "Bitcoin Adres Validator", descNl: "Controleer de geldigheid van elk Bitcoin-adres (Legacy 1..., SegWit 3..., Bech32 bc1q... of Taproot bc1p...)." },
  "bitcoin-rainbow-chart": { nlSlug: "bitcoin-regenboog-grafiek", nameNl: "Bitcoin Regenboog Grafiek (Rainbow Chart)", descNl: "De beroemde logaritmische regenbooggrafiek van Bitcoin om accumulatie- en bubbelfasen te herkennen." },
  "bitcoin-ath-calculator": { nlSlug: "bitcoin-all-time-high-calculator", nameNl: "Bitcoin All-Time High (ATH) Calculator", descNl: "Meet de procentuele afstand tot het hoogste Bitcoin-record ooit en de benodigde stijging voor een nieuw record." },
  "bitcoin-inflation-calculator": { nlSlug: "bitcoin-inflatie-calculator", nameNl: "Bitcoin Inflatie Calculator", descNl: "Vergelijk de wiskundig dalende uitgifte van Bitcoin met de koopkrachtdaling van de Euro en Dollar." },
  "bitcoin-millionaire-calculator": { nlSlug: "bitcoin-miljonair-calculator", nameNl: "Bitcoin Miljonair Calculator", descNl: "Ontdek hoeveel Bitcoin of Satoshi je moet bezitten om bij toekomstige koersen €1 miljoen waard te zijn." },
  "bitcoin-sats-goal-calculator": { nlSlug: "satoshi-spaarplan-calculator", nameNl: "Satoshi Doel Calculator", descNl: "Plan je spaardoelen om 1 miljoen, 10 miljoen of 21 miljoen Satoshis te verzamelen." },
  "bitcoin-halving-price-calculator": { nlSlug: "bitcoin-halving-prijs-calculator", nameNl: "Bitcoin Prijs Post-Halving Calculator", descNl: "Projecteer potentiële Bitcoin-piekprijzen op basis van historische multipliers uit eerdere halving-cycli." },
  "crypto-leverage-pnl-calculator": { nlSlug: "crypto-hefboom-pnl-calculator", nameNl: "Crypto Hefboom PnL Calculator", descNl: "Simuleer hefboomposities van 2x tot 100x op crypto futures, inclusief funding fees en rendement op eigen vermogen (ROE)." },
  "bitcoin-atm-fee-calculator": { nlSlug: "bitcoin-automaat-kosten-calculator", nameNl: "Bitcoin Geldautomaat Kosten Calculator", descNl: "Bereken de verborgen opslagen en transactiekosten van fysieke Bitcoin-automaten (BTM) vergeleken met exchanges." },
  "bitcoin-wealth-percentile": { nlSlug: "bitcoin-rijkdom-percentiel-calculator", nameNl: "Bitcoin Rijkdom Percentiel Calculator", descNl: "Ontdek in welk wereldwijd percentiel van Bitcoin-houders jouw walletbalans zich bevindt." },
  "crypto-average-down-calculator": { nlSlug: "crypto-gemiddelde-aankoopprijs-calculator", nameNl: "Crypto Gemiddelde Aankoopprijs (Break-Even)", descNl: "Bereken je nieuwe gemiddelde aankoopprijs na bijkopen op lagere niveaus en ontdek je break-even punt." },
  "bitcoin-bear-market-calculator": { nlSlug: "bitcoin-bear-market-bodem-calculator", nameNl: "Bitcoin Bear Market Bodem Calculator", descNl: "Modelleer de procentuele dalingen van eerdere crypto winters (-84% / -77%) en identificeer accumulatiezones." },
  "crypto-exchange-fee-calculator": { nlSlug: "crypto-exchange-kosten-vergelijker", nameNl: "Crypto Exchange Kosten Vergelijker", descNl: "Vergelijk spot-, maker- en taker-kosten tussen Bitvavo, Binance, Coinbase, Bybit en Kraken." },
  "bitcoin-stock-to-flow": { nlSlug: "bitcoin-stock-to-flow-model", nameNl: "Bitcoin Stock-to-Flow Model (S2F)", descNl: "Interactieve grafiek van PlanB's Stock-to-Flow model en theoretische prijsbepaling op basis van schaarste." },
  "bitcoin-retirement-calculator": { nlSlug: "bitcoin-pensioen-fire-calculator", nameNl: "Bitcoin Pensioen & FIRE Calculator", descNl: "Plan je financiële onafhankelijkheid en vervroegd pensioen (FIRE) met Bitcoin en veilige opnamepercentages." },
  "crypto-profit-target-calculator": { nlSlug: "crypto-winstdoel-calculator", nameNl: "Crypto Winstdoel (Take Profit) Calculator", descNl: "Stel getrapte winstdoelen in (Scale-Out Take Profit) en bereken je risico-rendementsverhouding vooraf." }
};

const catMap = {
  calculators: "Calculators",
  market: "Markt",
  converters: "Converters",
  technical: "Technisch"
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Update interface
content = content.replace(
  "  itSlug: string;\n  nameEn: string;",
  "  itSlug: string;\n  nlSlug: string;\n  nameEn: string;"
);
content = content.replace(
  "  nameIt: string;\n  descEn: string;",
  "  nameIt: string;\n  nameNl: string;\n  descEn: string;"
);
content = content.replace(
  "  descIt: string;\n  icon: string;",
  "  descIt: string;\n  descNl: string;\n  icon: string;"
);
content = content.replace(
  '  categoryIt: "Calcolatori" | "Mercato" | "Convertitori" | "Tecnico";',
  '  categoryIt: "Calcolatori" | "Mercato" | "Convertitori" | "Tecnico";\n  categoryNl: "Calculators" | "Markt" | "Converters" | "Technisch";'
);

// 2. Add Dutch data to each entry in SLUG_MAP
for (const [enSlug, data] of Object.entries(nlData)) {
  const targetPattern = new RegExp(`enSlug:\\s*"${enSlug}",[\\s\\S]*?categoryIt:\\s*"[^"]+",`);
  const match = content.match(targetPattern);
  if (match) {
    let block = match[0];
    block = block.replace(
      /itSlug:\s*"([^"]+)",/,
      `itSlug: "$1",\n    nlSlug: "${data.nlSlug}",`
    );
    block = block.replace(
      /nameIt:\s*"([^"]+)",/,
      `nameIt: "$1",\n    nameNl: "${data.nameNl}",`
    );
    block = block.replace(
      /descIt:\s*"([^"]+)",/,
      `descIt: "$1",\n    descNl: "${data.descNl}",`
    );
    const catMatch = block.match(/category:\s*"([^"]+)",/);
    const cat = catMatch ? catMatch[1] : "calculators";
    const catNl = catMap[cat] || "Calculators";
    block = block.replace(
      /categoryIt:\s*"([^"]+)",/,
      `categoryIt: "$1",\n    categoryNl: "${catNl}",`
    );
    content = content.replace(match[0], block);
  }
}

// 3. Add Dutch helper functions at bottom
const helperFunctions = `
export function getMappingByNlSlug(nlSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.nlSlug === nlSlug);
}

export function getNlUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getNlUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getNlUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getNlUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getNlUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getNlUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getEnUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getItUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}
`;

content += helperFunctions;
fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Updated src/lib/slug-map.ts with Dutch 7-way mappings!");