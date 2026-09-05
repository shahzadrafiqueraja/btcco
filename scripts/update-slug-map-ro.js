const fs = require("fs");

const roData = {
  "bitcoin-profit-calculator": { roSlug: "calculator-profit-bitcoin", nameRo: "Calculator Profit Bitcoin", descRo: "Calculează profitul sau pierderea netă (PnL) pentru Bitcoin cu deducerea completă a comisioanelor de schimb." },
  "bitcoin-dca-calculator": { roSlug: "calculator-dca-bitcoin", nameRo: "Calculator DCA Bitcoin", descRo: "Simulează o strategie de acumulare recurentă (Dollar Cost Averaging - DCA) în Bitcoin folosind date istorice reale." },
  "satoshi-converter": { roSlug: "convertor-satoshi-ron", nameRo: "Convertor Satoshi în RON", descRo: "Convertește instantaneu Satoshi în Lei românești (RON), USD și Bitcoin (BTC) cu rate de schimb în timp real." },
  "fear-greed-index": { roSlug: "indice-frica-lacomie-bitcoin", nameRo: "Indice Frică și Lăcomie Bitcoin", descRo: "Urmărește psihologia pieței crypto cu date istorice pe 30 de zile și niveluri optime de cumpărare." },
  "bitcoin-halving-countdown": { roSlug: "numaratoare-inversa-halving-bitcoin", nameRo: "Numărătoare Inversă Halving Bitcoin", descRo: "Urmărește în direct numărătoarea inversă până la a 5-a înjumătățire a recompenselor Bitcoin din 2028." },
  "mining-profitability-calculator": { roSlug: "calculator-profitabilitate-mining-bitcoin", nameRo: "Calculator Profitabilitate Mining Bitcoin", descRo: "Calculează veniturile și profitul net din mineritul ASIC în funcție de hashrate și costul energiei electrice (RON/kWh)." },
  "crypto-roi-calculator": { roSlug: "calculator-roi-crypto", nameRo: "Calculator ROI Crypto", descRo: "Calculează randamentul investiției (ROI), profitul net și multiplicatorul de capital pentru tranzacțiile tale crypto." },
  "crypto-tax-estimator": { roSlug: "calculator-impozit-crypto-romania", nameRo: "Calculator Impozit Crypto România", descRo: "Estimează impozitul pe venit (10%) și contribuția CASS pentru câștigurile din criptomonede conform Codului Fiscal." },
  "crypto-liquidation-calculator": { roSlug: "calculator-lichidare-crypto", nameRo: "Calculator Preț Lichidare Crypto", descRo: "Află prețul exact de lichidare și distanța de siguranță pentru pozițiile tale de tranzacționare în levier (long/short)." },
  "what-if-i-bought-bitcoin": { roSlug: "daca-as-fi-cumparat-bitcoin", nameRo: "Dacă aș fi Cumpărat Bitcoin", descRo: "Vezi ce valoare ar avea astăzi o investiție istorică de 100 $ sau 1.000 $ în Bitcoin din 2010 până în prezent." },
  "crypto-leverage-pnl-calculator": { roSlug: "calculator-levier-pnl-crypto", nameRo: "Calculator Levier & PnL Crypto", descRo: "Calculează profitul potențial, pierderea maximă și marja necesară pentru tranzacțiile futures cu efect de levier." },
  "bitcoin-cagr-calculator": { roSlug: "calculator-cagr-bitcoin", nameRo: "Calculator CAGR Bitcoin", descRo: "Măsoară rata anuală compusă de creștere (CAGR) a Bitcoinului și compară performanța sa cu aurul și S&P 500." },
  "bitcoin-future-value-calculator": { roSlug: "calculator-valoare-viitoare-bitcoin", nameRo: "Calculator Valoare Viitoare Bitcoin", descRo: "Estimează valoarea viitoare a portofoliului tău dacă Bitcoin atinge 200.000 $, 500.000 $ sau 1 milion USD." },
  "crypto-portfolio-calculator": { roSlug: "calculator-portofoliu-crypto", nameRo: "Calculator Portofoliu Crypto", descRo: "Monitorizează distribuția activelor, valoarea totală a portofoliului și PnL-ul nerealizat fără a conecta portofelul." },
  "bitcoin-currency-converter": { roSlug: "convertor-valutar-bitcoin-ron", nameRo: "Convertor Valutar Bitcoin RON", descRo: "Convertește Bitcoin în Lei românești (RON), Euro și USD cu cele mai recente cotații de piață în direct." },
  "crypto-unit-converter": { roSlug: "convertor-unitati-bitcoin", nameRo: "Convertor Unități Bitcoin", descRo: "Convertește rapid între toate unitățile Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi." },
  "hash-rate-converter": { roSlug: "convertor-hashrate-bitcoin", nameRo: "Convertor Hashrate Bitcoin", descRo: "Convertește puterea de calcul pentru minerit între H/s, KH/s, MH/s, GH/s, TH/s, PH/s și EH/s." },
  "bitcoin-fee-estimator": { roSlug: "calculator-taxe-tranzactie-bitcoin", nameRo: "Calculator Taxe Tranzacție Bitcoin (Mempool)", descRo: "Află taxele de rețea recomandate în sat/vB din mempool pentru confirmări rapide sau economice." },
  "bitcoin-address-validator": { roSlug: "validator-adrese-bitcoin", nameRo: "Validator Adrese Bitcoin", descRo: "Verifică validitatea și formatul adreselor Bitcoin (Legacy, SegWit, Native SegWit Bech32 și Taproot)." },
  "bitcoin-rainbow-chart": { roSlug: "grafic-curcubeu-bitcoin", nameRo: "Grafic Curcubeu Bitcoin (Rainbow Chart)", descRo: "Analizează ciclurile de piață pe termen lung și zonele strategice de acumulare prin benzi colorate logaritmice." },
  "bitcoin-ath-calculator": { roSlug: "calculator-maxim-istoric-ath-bitcoin", nameRo: "Calculator ATH (Maxim Istoric) Bitcoin", descRo: "Calculează declinul de la maximul istoric (ATH) și creșterea procentuală necesară pentru atingerea unui nou vârf." },
  "bitcoin-inflation-calculator": { roSlug: "calculator-inflatie-bitcoin", nameRo: "Calculator Inflație Bitcoin", descRo: "Compară rata de emisiune matematic descrescătoare a Bitcoinului cu deprecierea puterii de cumpărare a monedelor fiat." },
  "bitcoin-millionaire-calculator": { roSlug: "calculator-milionar-bitcoin", nameRo: "Calculator Milionar Bitcoin", descRo: "Calculează exact cât Bitcoin trebuie să acumulezi pentru a deveni milionar în Lei (RON) sau Dolari (USD)." },
  "bitcoin-sats-goal-calculator": { roSlug: "calculator-obiectiv-satoshi", nameRo: "Calculator Obiectiv Acumulare Satoshi", descRo: "Planifică-ți economiile zilnice pentru a atinge pragul de 1 milion sau 10 milioane de Satoshis." },
  "crypto-average-down-calculator": { roSlug: "calculator-scadere-pret-mediu-crypto", nameRo: "Calculator Scădere Preț Mediu Crypto", descRo: "Află noul preț mediu de intrare când cumperi în scădere (dollar-cost averaging pe pierdere)." },
  "crypto-position-size-calculator": { roSlug: "calculator-marime-pozitie-crypto", nameRo: "Calculator Mărime Poziție & Risc Crypto", descRo: "Calculează mărimea optimă a poziției și riscul maxim pe tranzacție pe baza nivelului de stop-loss." },
  "crypto-profit-target-calculator": { roSlug: "calculator-tinta-profit-take-profit", nameRo: "Calculator Țintă Profit & Take-Profit Crypto", descRo: "Stabilește niveluri etapizate de ieșire (TP) și calculează profitul total acumulat la fiecare prag." },
  "crypto-exchange-fee-calculator": { roSlug: "calculator-comisioane-burse-crypto", nameRo: "Calculator Comisioane Burse Crypto", descRo: "Compară comisioanele maker/taker de tranzacționare pe Binance, Bybit, Kraken, Coinbase și OKX." },
  "bitcoin-stock-to-flow": { roSlug: "model-stock-to-flow-bitcoin", nameRo: "Model Stock-to-Flow (S2F) Bitcoin", descRo: "Evaluează modelul clasic Stock-to-Flow al lui PlanB și proiecțiile de preț bazate pe raritatea Bitcoin." },
  "crypto-staking-calculator": { roSlug: "calculator-randament-staking-crypto", nameRo: "Calculator Randament Staking Crypto", descRo: "Calculează dobânda compusă din staking pentru Ethereum, Solana, Cardano și alte protocoale Proof-of-Stake." },
  "bitcoin-atm-fee-calculator": { roSlug: "calculator-comisioane-bancomat-bitcoin", nameRo: "Calculator Comisioane Bancomat (ATM) Bitcoin", descRo: "Calculează comisioanele reale și marja de curs percepute de bancomatele Bitcoin (BTM) fizice." },
  "bitcoin-bear-market-calculator": { roSlug: "calculator-piata-bear-minim-bitcoin", nameRo: "Calculator Minim Piață Bear Bitcoin", descRo: "Analizează corecțiile istorice ale pieței bear (-85%, -77%) pentru a estima potențialul minim de ciclu." },
  "bitcoin-halving-price-calculator": { roSlug: "calculator-pret-post-halving-bitcoin", nameRo: "Calculator Preț Post-Halving Bitcoin", descRo: "Estimează multiplicatorii de preț la 6, 12 și 18 luni după fiecare ciclu de înjumătățire Bitcoin." },
  "bitcoin-wealth-percentile": { roSlug: "calculator-percentila-bogatie-bitcoin", nameRo: "Calculator Percentilă Avuție Bitcoin", descRo: "Află în ce percentilă globală te situezi în rândul deținătorilor de Bitcoin în funcție de cantitatea deținută." },
  "bitcoin-retirement-calculator": { roSlug: "calculator-pensie-fire-bitcoin", nameRo: "Calculator Pensie & FIRE Bitcoin", descRo: "Calculează de câți Bitcoin ai nevoie pentru a te pensiona anticipat (FIRE) pe baza unei rate sigure de retragere." }
};

const categoryRoMap = {
  calculators: "Calculatoare",
  market: "Piață",
  converters: "Convertoare",
  technical: "Tehnic",
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add roSlug, nameRo, descRo, categoryRo to ToolSlugMapping interface
content = content.replace(
  "  svSlug: string;\n",
  "  svSlug: string;\n  roSlug: string;\n"
);
content = content.replace(
  "  nameSv: string;\n",
  "  nameSv: string;\n  nameRo: string;\n"
);
content = content.replace(
  "  descSv: string;\n",
  "  descSv: string;\n  descRo: string;\n"
);
content = content.replace(
  '  categorySv: "Kalkylatorer" | "Marknad" | "Omvandlare" | "Teknisk";\n',
  '  categorySv: "Kalkylatorer" | "Marknad" | "Omvandlare" | "Teknisk";\n  categoryRo: "Calculatoare" | "Piață" | "Convertoare" | "Tehnic";\n'
);

// 2. Add Romanian fields to each tool mapping object
for (const [enSlug, data] of Object.entries(roData)) {
  const targetRegex = new RegExp(`enSlug: "${enSlug}",[\\s\\S]*?categorySv: "[^"]+",`);
  content = content.replace(targetRegex, (match) => {
    // Find category to determine categoryRo
    let catRo = "Calculatoare";
    if (match.includes('category: "market"')) catRo = "Piață";
    else if (match.includes('category: "converters"')) catRo = "Convertoare";
    else if (match.includes('category: "technical"')) catRo = "Tehnic";

    return match
      .replace(/svSlug: "([^"]+)",/, `svSlug: "$1",\n    roSlug: "${data.roSlug}",`)
      .replace(/nameSv: "([^"]+)",/, `nameSv: "$1",\n    nameRo: "${data.nameRo}",`)
      .replace(/descSv: "([^"]+)",/, `descSv: "$1",\n    descRo: "${data.descRo}",`)
      .replace(/categorySv: "([^"]+)",/, `categorySv: "$1",\n    categoryRo: "${catRo}",`);
  });
}

// 3. Add helper functions for Romanian
const roHelpers = `
export function getMappingByRoSlug(roSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.roSlug === roSlug);
}

export function getRoUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getRoUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getEnUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getItUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getNlUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getPlUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getTrUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getSvUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}
`;

content += roHelpers;

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated slug-map.ts with Romanian mappings and 11-way helpers!");
