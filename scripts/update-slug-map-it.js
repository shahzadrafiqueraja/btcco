const fs = require("fs");

const itData = {
  "bitcoin-profit-calculator": { itSlug: "calcolatore-guadagno-bitcoin", nameIt: "Calcolatore Guadagno Bitcoin", descIt: "Calcola i tuoi profitti o perdite nette con Bitcoin deducendo istantaneamente le commissioni di trading." },
  "bitcoin-dca-calculator": { itSlug: "simulatore-dca-bitcoin", nameIt: "Simulatore DCA Bitcoin", descIt: "Simula i rendimenti del piano di accumulo del capitale (PAC/DCA) in Bitcoin con dati storici ufficiali Binance." },
  "satoshi-converter": { itSlug: "convertitore-satoshi-euro", nameIt: "Convertitore Satoshi in Euro e Dollari", descIt: "Converti Satoshi in Euro (EUR), Dollari (USD) e Bitcoin (BTC) con quotazioni di mercato in tempo reale." },
  "fear-greed-index": { itSlug: "indice-paura-avidita-bitcoin", nameIt: "Indice Paura e Avidità Bitcoin", descIt: "Misuratore in tempo reale del sentiment di mercato crypto con grafico storico completo a 30 giorni." },
  "bitcoin-halving-countdown": { itSlug: "conto-alla-rovescia-halving-bitcoin", nameIt: "Conto alla Rovescia Halving Bitcoin", descIt: "Conto alla rovescia in diretta per il 5º halving di Bitcoin del 2028 con statistiche di ciclo." },
  "mining-profitability-calculator": { itSlug: "calcolatore-redditivita-mining-bitcoin", nameIt: "Calcolatore Mining Bitcoin", descIt: "Stima i tuoi guadagni dal mining di Bitcoin in base all'hashrate, al costo elettrico in kWh e all'hardware ASIC." },
  "crypto-roi-calculator": { itSlug: "calcolatore-roi-criptovalute", nameIt: "Calcolatore ROI Criptovalute", descIt: "Calcola il ritorno sull'investimento (ROI), il moltiplicatore di profitto (es. 5x, 10x) e il rendimento netto." },
  "crypto-tax-estimator": { itSlug: "calcolatore-tasse-criptovalute-italia", nameIt: "Calcolatore Tasse Criptovalute (Italia)", descIt: "Stima l'imposta sulle plusvalenze da criptovalute in Italia (imposta sostitutiva 26% e franchigia 2.000€)." },
  "what-if-i-bought-bitcoin": { itSlug: "e-se-avessi-comprato-bitcoin", nameIt: "E Se Avessi Comprato Bitcoin?", descIt: "Scopri quanto varrebbe oggi un investimento passato in Bitcoin tra il 2011 e il 2024 con dati storici reali." },
  "crypto-liquidation-calculator": { itSlug: "calcolatore-liquidazione-crypto", nameIt: "Calcolatore di Liquidazione Crypto", descIt: "Calcola il prezzo esatto di liquidazione per posizioni a leva Long e Short sui contratti futures crypto." },
  "crypto-staking-calculator": { itSlug: "calcolatore-staking-criptovalute", nameIt: "Calcolatore Staking Crypto", descIt: "Calcola i tuoi rendimenti da staking su ETH, SOL, ADA e stablecoin con interesse composto annuale (APY)." },
  "bitcoin-cagr-calculator": { itSlug: "calcolatore-cagr-bitcoin", nameIt: "Calcolatore CAGR Bitcoin", descIt: "Calcola il tasso di crescita annuo composto (CAGR) di Bitcoin su qualsiasi periodo storico." },
  "crypto-position-size-calculator": { itSlug: "calcolatore-dimensione-posizione-crypto", nameIt: "Calcolatore Dimensione Posizione Crypto", descIt: "Determina la grandezza ideale dell'ordine in base al capitale disponibile, rischio massimo dell'1-2% e stop loss." },
  "bitcoin-future-value-calculator": { itSlug: "calcolatore-valore-futuro-bitcoin", nameIt: "Calcolatore Valore Futuro Bitcoin", descIt: "Proietta il tuo patrimonio futuro in Bitcoin ipotizzando scenari di prezzo a 150k, 500k o 1 milione di dollari." },
  "crypto-portfolio-calculator": { itSlug: "calcolatore-portafoglio-criptovalute", nameIt: "Calcolatore Portafoglio Crypto", descIt: "Monitora il saldo complessivo, le percentuali di allocazione e il PnL non realizzato del tuo portafoglio." },
  "bitcoin-currency-converter": { itSlug: "convertitore-bitcoin-euro", nameIt: "Convertitore Bitcoin in Euro e Dollari", descIt: "Converti Bitcoin in Euro (EUR), Dollari (USD), Sterline (GBP) e valute globali con quotazioni aggiornate al minuto." },
  "crypto-unit-converter": { itSlug: "convertitore-unita-bitcoin", nameIt: "Convertitore di Unità Bitcoin", descIt: "Sincronizza istantaneamente tutte le denominazioni di Bitcoin: BTC, mBTC, µBTC (Bits) e Satoshi." },
  "hash-rate-converter": { itSlug: "convertitore-hashrate-bitcoin", nameIt: "Convertitore Hashrate Bitcoin", descIt: "Converti unità di potenza computazionale per il mining tra H/s, MH/s, GH/s, TH/s ed EH/s." },
  "bitcoin-fee-estimator": { itSlug: "stimatore-commissioni-bitcoin", nameIt: "Stimatore Commissioni Rete Bitcoin (Mempool)", descIt: "Raccomandazioni in tempo reale sulle commissioni di rete mempool (sat/vB) per conferme rapide o economiche." },
  "bitcoin-address-validator": { itSlug: "validatore-indirizzo-bitcoin", nameIt: "Validatore Indirizzo Bitcoin", descIt: "Verifica la correttezza formale di qualsiasi indirizzo Bitcoin (Legacy 1..., SegWit 3..., Bech32 bc1q... o Taproot bc1p...)." },
  "bitcoin-rainbow-chart": { itSlug: "grafico-arcobaleno-bitcoin", nameIt: "Grafico Arcobaleno Bitcoin", descIt: "Il celebre grafico logaritmico Rainbow Price Chart di Bitcoin per identificare le fasi cicliche di accumulo o bolla." },
  "bitcoin-ath-calculator": { itSlug: "calcolatore-massimo-storico-bitcoin", nameIt: "Calcolatore Massimo Storico (ATH) Bitcoin", descIt: "Misura la distanza dal record storico di Bitcoin e calcola la percentuale di rialzo necessaria per recuperarlo." },
  "bitcoin-inflation-calculator": { itSlug: "calcolatore-inflazione-bitcoin", nameIt: "Calcolatore Inflazione Bitcoin", descIt: "Confronta l'emissione matematicamente decrescente di Bitcoin con la perdita di potere d'acquisto di Euro e Dollaro." },
  "bitcoin-millionaire-calculator": { itSlug: "calcolatore-milionario-bitcoin", nameIt: "Calcolatore Milionario con Bitcoin", descIt: "Scopri quante frazioni di Bitcoin o Satoshi devi possedere per raggiungere 1 milione di euro o di dollari." },
  "bitcoin-sats-goal-calculator": { itSlug: "calcolatore-obiettivo-satoshis", nameIt: "Calcolatore Obiettivo Satoshis", descIt: "Pianifica i tuoi acquisti periodici per accumulare 1 milione, 10 milioni o 21 milioni di satoshis." },
  "bitcoin-halving-price-calculator": { itSlug: "calcolatore-prezzo-post-halving-bitcoin", nameIt: "Calcolatore Prezzo Post-Halving Bitcoin", descIt: "Proietta i prezzi potenziali di Bitcoin post-halving sulla base dei moltiplicatori registrati nei cicli precedenti." },
  "crypto-leverage-pnl-calculator": { itSlug: "calcolatore-leva-finanziaria-crypto", nameIt: "Calcolatore Leva Finanziaria Crypto", descIt: "Simula operazioni a leva su futures crypto, calcola i costi di funding e il ritorno sul capitale (ROE)." },
  "bitcoin-atm-fee-calculator": { itSlug: "calcolatore-commissioni-bancomat-bitcoin", nameIt: "Calcolatore Commissioni Bancomat Bitcoin (ATM)", descIt: "Confronta i costi reali e gli spread occulti dei bancomat fisici di Bitcoin rispetto all'acquisto su exchange." },
  "bitcoin-wealth-percentile": { itSlug: "calcolatore-percentile-ricchezza-bitcoin", nameIt: "Calcolatore Percentile di Ricchezza Bitcoin", descIt: "Scopri in quale percentile mondiale di possessori di Bitcoin si colloca il saldo del tuo wallet on-chain." },
  "crypto-average-down-calculator": { itSlug: "calcolatore-prezzo-medio-crypto", nameIt: "Calcolatore Prezzo Medio di Carico (PMC Crypto)", descIt: "Calcola il tuo nuovo prezzo medio ponderato dopo acquisti al ribasso e scopri il livello di pareggio (Break-Even)." },
  "bitcoin-bear-market-calculator": { itSlug: "calcolatore-mercato-ribassista-bitcoin", nameIt: "Calcolatore Minimo del Bear Market Bitcoin", descIt: "Analizza i crolli percentuali dei precedenti inverni crypto e modella le zone storiche ideali di accumulazione." },
  "crypto-exchange-fee-calculator": { itSlug: "confronto-commissioni-exchange-crypto", nameIt: "Confronto Commissioni Exchange Crypto", descIt: "Confronta le commissioni spot, maker e taker tra Binance, Young Platform, Coinbase, Bybit e Kraken." },
  "bitcoin-stock-to-flow": { itSlug: "modello-stock-to-flow-bitcoin", nameIt: "Modello Stock-to-Flow Bitcoin (S2F)", descIt: "Grafico interattivo del modello S2F di PlanB e valutazione teorica del prezzo basata sulla scarsità quantitativa." },
  "bitcoin-retirement-calculator": { itSlug: "calcolatore-pensione-bitcoin", nameIt: "Calcolatore Pensione e Libertà Finanziaria Bitcoin", descIt: "Pianifica la tua indipendenza finanziaria e il pensionamento anticipato (FIRE) vivendo di Bitcoin con tassi di prelievo sicuri." },
  "crypto-profit-target-calculator": { itSlug: "calcolatore-target-profitto-crypto", nameIt: "Calcolatore Target di Profitto (Take Profit)", descIt: "Imposta ordini frazionati di presa di profitto (Scale-Out Take Profit) e calcola il rapporto rischio/rendimento." }
};

const catMap = {
  calculators: "Calcolatori",
  market: "Mercato",
  converters: "Convertitori",
  technical: "Tecnico"
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Update interface
content = content.replace(
  "  ptSlug: string;\n  nameEn: string;",
  "  ptSlug: string;\n  itSlug: string;\n  nameEn: string;"
);
content = content.replace(
  "  namePt: string;\n  descEn: string;",
  "  namePt: string;\n  nameIt: string;\n  descEn: string;"
);
content = content.replace(
  "  descPt: string;\n  icon: string;",
  "  descPt: string;\n  descIt: string;\n  icon: string;"
);
content = content.replace(
  '  categoryPt: "Calculadoras" | "Mercado" | "Conversores" | "Técnico";',
  '  categoryPt: "Calculadoras" | "Mercado" | "Conversores" | "Técnico";\n  categoryIt: "Calcolatori" | "Mercato" | "Convertitori" | "Tecnico";'
);

// 2. Add Italian data to each entry in SLUG_MAP
for (const [enSlug, data] of Object.entries(itData)) {
  const targetPattern = new RegExp(`enSlug:\\s*"${enSlug}",[\\s\\S]*?categoryPt:\\s*"[^"]+",`);
  const match = content.match(targetPattern);
  if (match) {
    let block = match[0];
    block = block.replace(
      /ptSlug:\s*"([^"]+)",/,
      `ptSlug: "$1",\n    itSlug: "${data.itSlug}",`
    );
    block = block.replace(
      /namePt:\s*"([^"]+)",/,
      `namePt: "$1",\n    nameIt: "${data.nameIt}",`
    );
    block = block.replace(
      /descPt:\s*"([^"]+)",/,
      `descPt: "$1",\n    descIt: "${data.descIt}",`
    );
    const catMatch = block.match(/category:\s*"([^"]+)",/);
    const cat = catMatch ? catMatch[1] : "calculators";
    const catIt = catMap[cat] || "Calcolatori";
    block = block.replace(
      /categoryPt:\s*"([^"]+)",/,
      `categoryPt: "$1",\n    categoryIt: "${catIt}",`
    );
    content = content.replace(match[0], block);
  }
}

// 3. Add Italian helper functions at bottom
const helperFunctions = `
export function getMappingByItSlug(itSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.itSlug === itSlug);
}

export function getItUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getItUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getItUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getItUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getItUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getEnUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}
`;

content += helperFunctions;
fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Updated src/lib/slug-map.ts with Italian 6-way mappings!");