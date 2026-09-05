const fs = require("fs");

const ptData = {
  "bitcoin-profit-calculator": { ptSlug: "calculadora-lucro-bitcoin", namePt: "Calculadora de Lucro Bitcoin", descPt: "Calcule seus lucros ou perdas com Bitcoin com dedução de taxas instantaneamente." },
  "bitcoin-dca-calculator": { ptSlug: "simulador-dca-bitcoin", namePt: "Simulador DCA Bitcoin", descPt: "Simule os retornos da sua estratégia DCA usando cotações históricas oficiais da Binance." },
  "satoshi-converter": { ptSlug: "conversor-satoshi-real", namePt: "Conversor Satoshi em Real e Dólar", descPt: "Converta Satoshis em Real (BRL), Dólar (USD), Euro (EUR) e BTC em tempo real." },
  "fear-greed-index": { ptSlug: "indice-medo-ganancia-bitcoin", namePt: "Índice de Medo e Ganância Bitcoin", descPt: "Medidor em tempo real do sentimento de mercado com histórico completo de 30 dias." },
  "bitcoin-halving-countdown": { ptSlug: "contagem-regressiva-halving-bitcoin", namePt: "Contagem Regressiva Halving Bitcoin", descPt: "Contagem regressiva ao vivo para o 5º halving do Bitcoin em 2028 com estatísticas de ciclos." },
  "mining-profitability-calculator": { ptSlug: "calculadora-rentabilidade-mineracao-bitcoin", namePt: "Calculadora de Mineração Bitcoin", descPt: "Estime seus lucros de mineração de Bitcoin com hashrate, consumo elétrico e hardware ASIC." },
  "crypto-roi-calculator": { ptSlug: "calculadora-roi-criptomoedas", namePt: "Calculadora ROI Criptomoedas", descPt: "Calcule seu retorno sobre investimento (ROI) e múltiplo de lucro para qualquer trade cripto." },
  "crypto-tax-estimator": { ptSlug: "calculadora-imposto-criptomoedas-brasil", namePt: "Calculadora de Imposto Cripto (IRRF)", descPt: "Estime o imposto de renda sobre ganhos de capital em criptomoedas no Brasil (isenção R$ 35k e alíquotas)." },
  "what-if-i-bought-bitcoin": { ptSlug: "e-se-eu-tivesse-comprado-bitcoin", namePt: "E Se Eu Tivesse Comprado Bitcoin?", descPt: "Descubra quanto valeria hoje um investimento no passado em Bitcoin." },
  "crypto-liquidation-calculator": { ptSlug: "calculadora-liquidacao-cripto", namePt: "Calculadora de Liquidação Cripto", descPt: "Determine o preço exato de liquidação de posições alavancadas em Long e Short." },
  "crypto-staking-calculator": { ptSlug: "calculadora-staking-criptomoedas", namePt: "Calculadora de Staking Cripto", descPt: "Calcule seus rendimentos anuais e mensais com juros compostos em staking de criptoativos." },
  "bitcoin-cagr-calculator": { ptSlug: "calculadora-cagr-bitcoin", namePt: "Calculadora CAGR Bitcoin", descPt: "Calcule a taxa de crescimento anual composta (CAGR) do Bitcoin em qualquer período histórico." },
  "crypto-position-size-calculator": { ptSlug: "calculadora-tamanho-posicao-cripto", namePt: "Calculadora de Tamanho de Posição Cripto", descPt: "Calcule o tamanho de posição ideal com base no risco da sua conta e distância do stop loss." },
  "bitcoin-future-value-calculator": { ptSlug: "calculadora-valor-futuro-bitcoin", namePt: "Calculadora de Valor Futuro do Bitcoin", descPt: "Projete o patrimônio futuro com Bitcoin atingindo metas de US$ 150k, 500k ou 1 milhão." },
  "crypto-portfolio-calculator": { ptSlug: "calculadora-carteira-criptomoedas", namePt: "Calculadora de Carteira Cripto", descPt: "Acompanhe o valor consolidado, percentual de alocação e lucros não realizados da sua carteira." },
  "bitcoin-currency-converter": { ptSlug: "conversor-bitcoin-real", namePt: "Conversor Bitcoin em Real e Dólar", descPt: "Converta Bitcoin em Real brasileiro (BRL), Dólar (USD), Euro (EUR) e moedas globais." },
  "crypto-unit-converter": { ptSlug: "conversor-unidades-bitcoin", namePt: "Conversor de Unidades Bitcoin", descPt: "Converta instantaneamente entre BTC, mBTC, µBTC (Bits) e Satoshis em tempo real." },
  "hash-rate-converter": { ptSlug: "conversor-hashrate-bitcoin", namePt: "Conversor de Hashrate Bitcoin", descPt: "Converta unidades de potência computacional de mineração entre H/s, MH/s, GH/s, TH/s e EH/s." },
  "bitcoin-fee-estimator": { ptSlug: "estimador-taxas-bitcoin", namePt: "Estimador de Taxas de Rede Bitcoin (Mempool)", descPt: "Recomendações em tempo real de taxas da mempool (sat/vB) para confirmação rápida ou econômica." },
  "bitcoin-address-validator": { ptSlug: "validador-endereco-bitcoin", namePt: "Validador de Endereço Bitcoin", descPt: "Valide o formato sintático de qualquer endereço Bitcoin (Legacy, SegWit, Bech32 e Taproot)." },
  "bitcoin-rainbow-chart": { ptSlug: "grafico-arco-iris-bitcoin", namePt: "Gráfico Arco-Íris do Bitcoin", descPt: "Curvas de regressão logarítmica arco-íris para avaliação do valuation histórico do Bitcoin." },
  "bitcoin-ath-calculator": { ptSlug: "calculadora-maxima-historica-bitcoin", namePt: "Calculadora Máxima Histórica (ATH) Bitcoin", descPt: "Calcule a distância até o recorde histórico do Bitcoin e a alta percentual necessária." },
  "bitcoin-inflation-calculator": { ptSlug: "calculadora-inflacao-bitcoin", namePt: "Calculadora de Inflação do Bitcoin", descPt: "Compare a emissão matematicamente decrescente do Bitcoin com a perda de poder de compra fiat." },
  "bitcoin-millionaire-calculator": { ptSlug: "calculadora-milionario-bitcoin", namePt: "Calculadora Milionário com Bitcoin", descPt: "Descubra quantos Bitcoins ou Satoshis você precisa acumular para atingir R$ 1 milhão ou US$ 1 milhão." },
  "bitcoin-sats-goal-calculator": { ptSlug: "calculadora-meta-satoshis", namePt: "Calculadora de Meta de Satoshis", descPt: "Planeje sua poupança para acumular 1 milhão, 10 milhões ou 21 milhões de satoshis." },
  "bitcoin-halving-price-calculator": { ptSlug: "calculadora-preco-pos-halving-bitcoin", namePt: "Calculadora Preço Pós-Halving Bitcoin", descPt: "Projete cotações potenciais pós-halving com base nos múltiplos dos ciclos anteriores de 4 anos." },
  "crypto-leverage-pnl-calculator": { ptSlug: "calculadora-alavancagem-cripto", namePt: "Calculadora de Alavancagem e Lucro Cripto", descPt: "Simule operações alavancadas em futuros, taxas de funding e risco de liquidação." },
  "bitcoin-atm-fee-calculator": { ptSlug: "calculadora-taxas-caixa-eletronico-bitcoin", namePt: "Calculadora Taxas Caixa Eletrônico Bitcoin (ATM)", descPt: "Compare os custos reais e spreads ocultos de caixas eletrônicos de Bitcoin versus corretoras." },
  "bitcoin-wealth-percentile": { ptSlug: "calculadora-percentil-riqueza-bitcoin", namePt: "Calculadora de Percentil de Riqueza Bitcoin", descPt: "Veja em qual percentil global de detentores de Bitcoin sua carteira se posiciona on-chain." },
  "crypto-average-down-calculator": { ptSlug: "calculadora-preco-medio-cripto", namePt: "Calculadora de Preço Médio (DCA em Queda)", descPt: "Calcule seu novo preço médio ponderado (preço de equilíbrio) após recompras na queda." },
  "bitcoin-bear-market-calculator": { ptSlug: "calculadora-mercado-baixa-bitcoin", namePt: "Calculadora de Fundo do Bear Market Bitcoin", descPt: "Analise quedas históricas e identifique as zonas cíclicas ideais de acumulação em mercados de baixa." },
  "crypto-exchange-fee-calculator": { ptSlug: "comparador-taxas-corretoras-cripto", namePt: "Comparador de Taxas Corretoras Cripto", descPt: "Compare taxas spot, maker e taker entre Binance, Mercado Bitcoin, Coinbase e Kraken." },
  "bitcoin-stock-to-flow": { ptSlug: "modelo-stock-to-flow-bitcoin", namePt: "Modelo Stock-to-Flow Bitcoin (S2F)", descPt: "Gráfico interativo do modelo S2F de PlanB e valorização teórica baseada em escassez." },
  "bitcoin-retirement-calculator": { ptSlug: "calculadora-aposentadoria-bitcoin", namePt: "Calculadora de Aposentadoria com Bitcoin (FIRE)", descPt: "Planeje sua independência financeira e aposentadoria vivendo de Bitcoin com taxas de saque seguras." },
  "crypto-profit-target-calculator": { ptSlug: "calculadora-alvo-lucro-cripto", namePt: "Calculadora de Alvo de Lucro (Take Profit)", descPt: "Defina ordens escalonadas de realização de lucros e calcule sua relação risco/retorno." }
};

const catMap = {
  calculators: "Calculadoras",
  market: "Mercado",
  converters: "Conversores",
  technical: "Técnico"
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Update interface
content = content.replace(
  "  frSlug: string;\n  nameEn: string;",
  "  frSlug: string;\n  ptSlug: string;\n  nameEn: string;"
);
content = content.replace(
  "  nameFr: string;\n  descEn: string;",
  "  nameFr: string;\n  namePt: string;\n  descEn: string;"
);
content = content.replace(
  "  descFr: string;\n  icon: string;",
  "  descFr: string;\n  descPt: string;\n  icon: string;"
);
content = content.replace(
  '  categoryFr: "Calculateurs" | "Marché" | "Convertisseurs" | "Technique";',
  '  categoryFr: "Calculateurs" | "Marché" | "Convertisseurs" | "Technique";\n  categoryPt: "Calculadoras" | "Mercado" | "Conversores" | "Técnico";'
);

// 2. Add Portuguese data to each object in SLUG_MAP
for (const [enSlug, data] of Object.entries(ptData)) {
  const targetPattern = new RegExp(`enSlug:\\s*"${enSlug}",[\\s\\S]*?categoryFr:\\s*"[^"]+",`);
  const match = content.match(targetPattern);
  if (match) {
    let block = match[0];
    block = block.replace(
      /frSlug:\s*"([^"]+)",/,
      `frSlug: "$1",\n    ptSlug: "${data.ptSlug}",`
    );
    block = block.replace(
      /nameFr:\s*"([^"]+)",/,
      `nameFr: "$1",\n    namePt: "${data.namePt}",`
    );
    block = block.replace(
      /descFr:\s*"([^"]+)",/,
      `descFr: "$1",\n    descPt: "${data.descPt}",`
    );
    const catMatch = block.match(/category:\s*"([^"]+)",/);
    const cat = catMatch ? catMatch[1] : "calculators";
    const catPt = catMap[cat] || "Calculadoras";
    block = block.replace(
      /categoryFr:\s*"([^"]+)",/,
      `categoryFr: "$1",\n    categoryPt: "${catPt}",`
    );
    content = content.replace(match[0], block);
  }
}

// 3. Add Portuguese helper functions at bottom
const helperFunctions = `
export function getMappingByPtSlug(ptSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.ptSlug === ptSlug);
}

export function getPtUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getPtUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getPtUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getPtUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getEnUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}
`;

content += helperFunctions;
fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Updated src/lib/slug-map.ts with full Portuguese 5-way mappings!");