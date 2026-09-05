const fs = require("fs");

const plData = {
  "bitcoin-profit-calculator": { plSlug: "kalkulator-zysku-bitcoin", namePl: "Kalkulator Zysku Bitcoin", descPl: "Oblicz natychmiast swój zysk lub stratę netto na Bitcoinie z dokładnym potrąceniem prowizji giełdowych." },
  "bitcoin-dca-calculator": { plSlug: "kalkulator-dca-bitcoin", namePl: "Kalkulator DCA Bitcoin", descPl: "Symuluj regularne zakupy Bitcoina (Dollar Cost Averaging) z oficjalnymi danymi historycznymi Binance." },
  "satoshi-converter": { plSlug: "przelicznik-satoshi-na-pln", namePl: "Przelicznik Satoshi na PLN i USD", descPl: "Przeliczaj Satoshi na Złote (PLN), Dolary (USD) i Bitcoin (BTC) po kursach rynkowych w czasie rzeczywistym." },
  "fear-greed-index": { plSlug: "indeks-strachu-i-chciwosci-bitcoin", namePl: "Indeks Strachu i Chciwości Bitcoin", descPl: "Sprawdź aktualny sentyment rynku Bitcoina z 30-dniowym wykresem historycznym i strefami akumulacji." },
  "bitcoin-halving-countdown": { plSlug: "odliczanie-do-halvingu-bitcoin", namePl: "Odliczanie do Halvingu Bitcoin", descPl: "Zegar na żywo odliczający czas do 5. halvingu Bitcoina w 2028 roku ze statystykami bloków." },
  "mining-profitability-calculator": { plSlug: "kalkulator-oplacalnosci-kopania-bitcoin", namePl: "Kalkulator Kopania Bitcoin (Mining)", descPl: "Oblicz opłacalność wydobycia Bitcoina na podstawie hashrate'u, ceny prądu w kWh i sprzętu ASIC." },
  "crypto-roi-calculator": { plSlug: "kalkulator-roi-kryptowaluty", namePl: "Kalkulator ROI Kryptowalut", descPl: "Oblicz procentowy zwrot z inwestycji (ROI), mnożnik zysku (np. 5x, 10x) oraz zysk netto z tradingu." },
  "crypto-tax-estimator": { plSlug: "kalkulator-podatku-od-kryptowalut-polska", namePl: "Kalkulator Podatku od Kryptowalut (PIT-38)", descPl: "Oszacuj podatek dochodowy od zysków kapitałowych z kryptowalut w Polsce (stawka 19% PIT-38 i koszty uzyskania przychodu)." },
  "what-if-i-bought-bitcoin": { plSlug: "co-gdybym-kupil-bitcoin", namePl: "Co Gdybym Kupił Bitcoin Wcześniej?", descPl: "Sprawdź, ile warta byłaby dziś inwestycja 500 zł lub 1000 zł w Bitcoin dokonana w latach 2011–2024." },
  "crypto-liquidation-calculator": { plSlug: "kalkulator-likwidacji-krypto", namePl: "Kalkulator Ceny Likwidacji Crypto", descPl: "Oblicz dokładną cenę likwidacji dla pozycji z dźwignią Long i Short na Binance, Bybit i Bitget." },
  "crypto-staking-calculator": { plSlug: "kalkulator-stakingu-kryptowalut", namePl: "Kalkulator Stakingu Kryptowalut", descPl: "Oblicz pasywny dochód ze stakingu Ethereum, Solany i Cardano z uwzględnieniem procentu składanego (APY)." },
  "bitcoin-cagr-calculator": { plSlug: "kalkulator-cagr-bitcoin", namePl: "Kalkulator CAGR Bitcoin", descPl: "Oblicz średnioroczną złożoną stopę wzrostu (CAGR) Bitcoina i porównaj z indeksem WIG20, S&P 500 i złotem." },
  "crypto-position-size-calculator": { plSlug: "kalkulator-wielkosci-pozycji-krypto", namePl: "Kalkulator Wielkości Pozycji Crypto", descPl: "Wyznacz optymalny wolumen zlecenia na podstawie kapitału konta, ryzyka 1-2% i poziomu stop loss." },
  "bitcoin-future-value-calculator": { plSlug: "kalkulator-przyszlej-wartosci-bitcoin", namePl: "Kalkulator Przyszłej Wartości Bitcoin", descPl: "Prognozuj wartość swojego portfela Bitcoin przy założonych cenach 200 tys., 500 tys. lub 1 mln USD." },
  "crypto-portfolio-calculator": { plSlug: "kalkulator-portfela-kryptowalut", namePl: "Kalkulator Portfela Kryptowalut", descPl: "Śledź łączną wartość portfela, udziały procentowe kryptowalut i niezrealizowany PnL bez łączenia portfela." },
  "bitcoin-currency-converter": { plSlug: "przelicznik-bitcoin-na-pln", namePl: "Przelicznik Bitcoin na PLN i Waluty", descPl: "Przeliczaj Bitcoin na Złote (PLN), Dolary (USD), Euro (EUR) i waluty światowe z kursami odświeżanymi co minutę." },
  "crypto-unit-converter": { plSlug: "konwerter-jednostek-bitcoin", namePl: "Konwerter Jednostek Bitcoin", descPl: "Błyskawicznie przeliczaj wszystkie nominały: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi." },
  "hash-rate-converter": { plSlug: "konwerter-hashrate-bitcoin", namePl: "Konwerter Hashrate Bitcoin", descPl: "Przeliczaj jednostki mocy obliczeniowej koparek między H/s, MH/s, GH/s, TH/s oraz EH/s." },
  "bitcoin-fee-estimator": { plSlug: "estymator-oplat-transakcyjnych-bitcoin", namePl: "Estymator Opłat Bitcoin (Mempool)", descPl: "Rekomendacje opłat transakcyjnych mempool (sat/vB) w czasie rzeczywistym dla szybkiego lub taniego transferu." },
  "bitcoin-address-validator": { plSlug: "walidator-adresu-bitcoin", namePl: "Walidator Adresu Bitcoin", descPl: "Sprawdź poprawność składniową adresu Bitcoin (Legacy 1..., SegWit 3..., Bech32 bc1q... lub Taproot bc1p...)." },
  "bitcoin-rainbow-chart": { plSlug: "teczowy-wykres-bitcoin", namePl: "Tęczowy Wykres Bitcoin (Rainbow Chart)", descPl: "Słynny logarytmiczny wykres tęczy Bitcoina ułatwiający rozpoznanie faz akumulacji i baniek spekulacyjnych." },
  "bitcoin-ath-calculator": { plSlug: "kalkulator-rekordu-ath-bitcoin", namePl: "Kalkulator Rekordu ATH Bitcoin", descPl: "Zmierz procentowy spadek od historycznego szczytu Bitcoina i oblicz wzrost potrzebny do pobicia rekordu." },
  "bitcoin-inflation-calculator": { plSlug: "kalkulator-inflacji-bitcoin", namePl: "Kalkulator Inflacji Bitcoin", descPl: "Porównaj matematycznie malejącą emisję Bitcoina ze spadkiem siły nabywczej Złotego i Dolara." },
  "bitcoin-millionaire-calculator": { plSlug: "kalkulator-milionera-bitcoin", namePl: "Kalkulator Milionera Bitcoin", descPl: "Dowiedz się, ile Bitcoinów lub Satoshi musisz posiadać, aby osiągnąć 1 milion złotych lub dolarów." },
  "bitcoin-sats-goal-calculator": { plSlug: "kalkulator-celu-satoshis", namePl: "Kalkulator Celu Satoshis", descPl: "Zaplanuj regularne odkładanie, aby dołączyć do Klubu 1 Miliona Satoshi (0,01 BTC) lub zebrać 21 mln sats." },
  "bitcoin-halving-price-calculator": { plSlug: "kalkulator-ceny-po-halvingu-bitcoin", namePl: "Kalkulator Ceny Po Halvingu Bitcoin", descPl: "Prognozuj potencjalne szczyty cenowe Bitcoina po halvingu w oparciu o mnożniki z cykli 2012, 2016, 2020 i 2024." },
  "crypto-leverage-pnl-calculator": { plSlug: "kalkulator-dzwigni-finansowej-krypto", namePl: "Kalkulator Dźwigni Finansowej Krypto", descPl: "Symuluj pozycje z dźwignią od 2x do 100x na kontraktach futures, uwzględniając koszty finansowania i stopę ROE." },
  "bitcoin-atm-fee-calculator": { plSlug: "kalkulator-prowizji-bitomatow", namePl: "Kalkulator Prowizji Bitomatów (ATM)", descPl: "Oblicz realne prowizje i ukryte spready fizycznych bitomatów w Polsce w porównaniu z giełdami krypto." },
  "bitcoin-wealth-percentile": { plSlug: "kalkulator-percentyla-bogactwa-bitcoin", namePl: "Kalkulator Percentyla Bogactwa Bitcoin", descPl: "Sprawdź, w którym globalnym percentylu posiadaczy Bitcoina znajduje się saldo Twojego portfela on-chain." },
  "crypto-average-down-calculator": { plSlug: "kalkulator-usredniania-ceny-krypto", namePl: "Kalkulator Uśredniania Ceny (Break-Even)", descPl: "Oblicz nową średnią cenę zakupu po dokupieniu na spadkach (Average Down) i wyznacz poziom wyjścia na zero." },
  "bitcoin-bear-market-calculator": { plSlug: "kalkulator-dna-bessy-bitcoin", namePl: "Kalkulator Dołka Bessy Bitcoin", descPl: "Modeluj procentowe spadki z poprzednich rynków niedźwiedzia (-84% / -77%) i wyznaczaj strefy akumulacji." },
  "crypto-exchange-fee-calculator": { plSlug: "porownywarka-prowizji-gield-krypto", namePl: "Porównywarka Prowizji Giełd Krypto", descPl: "Porównaj opłaty spot, zlecenia maker i taker na Binance, Zonda (BitBay), Kraken, Coinbase i Bybit." },
  "bitcoin-stock-to-flow": { plSlug: "model-stock-to-flow-bitcoin", namePl: "Model Stock-to-Flow Bitcoin (S2F)", descPl: "Interaktywny wykres modelu S2F PlanB i teoretyczna wycena ceny Bitcoina w oparciu o wskaźnik rzadkości." },
  "bitcoin-retirement-calculator": { plSlug: "kalkulator-emerytury-fire-bitcoin", namePl: "Kalkulator Emerytury i FIRE z Bitcoinem", descPl: "Zaplanuj niezależność finansową i wcześniejszą emeryturę (ruch FIRE) z Bitcoinem przy bezpiecznej stopie wypłat." },
  "crypto-profit-target-calculator": { plSlug: "kalkulator-take-profit-krypto", namePl: "Kalkulator Celu Zysku (Take Profit)", descPl: "Ustalaj schodkowe zlecenia realizacji zysków (Scale-Out Take Profit) i obliczaj stosunek zysku do ryzyka." }
};

const catMap = {
  calculators: "Kalkulatory",
  market: "Rynek",
  converters: "Konwertery",
  technical: "Techniczne"
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Update interface
content = content.replace(
  "  nlSlug: string;\n  nameEn: string;",
  "  nlSlug: string;\n  plSlug: string;\n  nameEn: string;"
);
content = content.replace(
  "  nameNl: string;\n  descEn: string;",
  "  nameNl: string;\n  namePl: string;\n  descEn: string;"
);
content = content.replace(
  "  descNl: string;\n  icon: string;",
  "  descNl: string;\n  descPl: string;\n  icon: string;"
);
content = content.replace(
  '  categoryNl: "Calculators" | "Markt" | "Converters" | "Technisch";',
  '  categoryNl: "Calculators" | "Markt" | "Converters" | "Technisch";\n  categoryPl: "Kalkulatory" | "Rynek" | "Konwertery" | "Techniczne";'
);

// 2. Add Polish data to each entry in SLUG_MAP
for (const [enSlug, data] of Object.entries(plData)) {
  const targetPattern = new RegExp(`enSlug:\\s*"${enSlug}",[\\s\\S]*?categoryNl:\\s*"[^"]+",`);
  const match = content.match(targetPattern);
  if (match) {
    let block = match[0];
    block = block.replace(
      /nlSlug:\s*"([^"]+)",/,
      `nlSlug: "$1",\n    plSlug: "${data.plSlug}",`
    );
    block = block.replace(
      /nameNl:\s*"([^"]+)",/,
      `nameNl: "$1",\n    namePl: "${data.namePl}",`
    );
    block = block.replace(
      /descNl:\s*"([^"]+)",/,
      `descNl: "$1",\n    descPl: "${data.descPl}",`
    );
    const catMatch = block.match(/category:\s*"([^"]+)",/);
    const cat = catMatch ? catMatch[1] : "calculators";
    const catPl = catMap[cat] || "Kalkulatory";
    block = block.replace(
      /categoryNl:\s*"([^"]+)",/,
      `categoryNl: "$1",\n    categoryPl: "${catPl}",`
    );
    content = content.replace(match[0], block);
  }
}

// 3. Add Polish helper functions at bottom
const helperFunctions = `
export function getMappingByPlSlug(plSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.plSlug === plSlug);
}

export function getPlUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getPlUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getPlUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getPlUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getPlUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getPlUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getPlUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getEnUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getItUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getNlUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}
`;

content += helperFunctions;
fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Updated src/lib/slug-map.ts with Polish 8-way mappings!");