const fs = require("fs");

const frData = {
  "bitcoin-profit-calculator": { frSlug: "calculateur-gain-bitcoin", nameFr: "Calculateur de Gain Bitcoin", descFr: "Calculez vos gains ou pertes Bitcoin nets de frais instantanément." },
  "bitcoin-dca-calculator": { frSlug: "simulateur-dca-bitcoin", nameFr: "Simulateur DCA Bitcoin", descFr: "Simulez les rendements de votre stratégie DCA avec les cours historiques réels." },
  "satoshi-converter": { frSlug: "convertisseur-satoshi-euro", nameFr: "Convertisseur Satoshi en Euro", descFr: "Convertissez instantanément vos Satoshis en BTC, EUR, USD et devises mondiales." },
  "fear-greed-index": { frSlug: "indice-peur-avidite-bitcoin", nameFr: "Indice de Peur et Avidité Bitcoin", descFr: "Baromètre en direct du sentiment du marché Bitcoin avec historique sur 30 jours." },
  "bitcoin-halving-countdown": { frSlug: "compte-a-rebours-halving-bitcoin", nameFr: "Compte à Rebours Halving Bitcoin", descFr: "Compte à rebours en temps réel vers le 5ème halving Bitcoin avec statistiques de cycles." },
  "mining-profitability-calculator": { frSlug: "calculateur-rentabilite-minage-bitcoin", nameFr: "Calculateur de Rentabilité Minage Bitcoin", descFr: "Estimez vos gains de minage Bitcoin selon votre hashrate, électricité et matériel ASIC." },
  "crypto-roi-calculator": { frSlug: "calculateur-roi-crypto", nameFr: "Calculateur ROI Crypto", descFr: "Calculez votre retour sur investissement (ROI) et multiple sur n'importe quel trade." },
  "crypto-tax-estimator": { frSlug: "calculateur-impot-crypto", nameFr: "Calculateur Impôt Crypto (Flat Tax)", descFr: "Estimez vos impôts sur les plus-values crypto (Flat Tax 30%, court et long terme)." },
  "what-if-i-bought-bitcoin": { frSlug: "si-javais-achete-du-bitcoin", nameFr: "Et si j'avais acheté du Bitcoin ?", descFr: "Découvrez combien vaudrait aujourd'hui un achat historique de Bitcoin en euros." },
  "crypto-liquidation-calculator": { frSlug: "calculateur-liquidation-crypto", nameFr: "Calculateur de Liquidation Crypto", descFr: "Déterminez votre prix exact de liquidation pour vos positions à effet de levier." },
  "crypto-staking-calculator": { frSlug: "calculateur-staking-crypto", nameFr: "Calculateur de Staking Crypto", descFr: "Calculez vos rendements de staking annuels et composés sur vos actifs crypto." },
  "bitcoin-cagr-calculator": { frSlug: "calculateur-cagr-bitcoin", nameFr: "Calculateur CAGR Bitcoin", descFr: "Calculez le taux de croissance annuel composé (CAGR) historique de Bitcoin." },
  "crypto-position-size-calculator": { frSlug: "calculateur-taille-position-crypto", nameFr: "Calculateur de Taille de Position Crypto", descFr: "Calculez la taille optimale de vos positions selon votre capital et niveau de stop loss." },
  "bitcoin-future-value-calculator": { frSlug: "calculateur-valeur-future-bitcoin", nameFr: "Calculateur Valeur Future Bitcoin", descFr: "Projetez la valeur future de vos Bitcoins selon vos objectifs de prix et achats futurs." },
  "crypto-portfolio-calculator": { frSlug: "calculateur-portefeuille-crypto", nameFr: "Calculateur Portefeuille Crypto", descFr: "Suivez la valeur globale, la répartition d'actifs et les plus-values latentes de vos cryptos." },
  "bitcoin-currency-converter": { frSlug: "convertisseur-bitcoin-euro", nameFr: "Convertisseur Bitcoin en Euro", descFr: "Convertissez Bitcoin en EUR, USD, CAD, CHF, GBP et principales devises mondiales." },
  "crypto-unit-converter": { frSlug: "convertisseur-unites-bitcoin", nameFr: "Convertisseur d'Unités Bitcoin", descFr: "Convertissez facilement entre BTC, mBTC, µBTC (Bits) et Satoshis en temps réel." },
  "hash-rate-converter": { frSlug: "convertisseur-hashrate-bitcoin", nameFr: "Convertisseur de Hashrate Bitcoin", descFr: "Convertissez les unités de hashrate de minage entre H/s, KH/s, MH/s, GH/s, TH/s et EH/s." },
  "bitcoin-fee-estimator": { frSlug: "estimateur-frais-bitcoin", nameFr: "Estimateur de Frais Bitcoin (Mempool)", descFr: "Recommandations de frais mempool en direct (sat/vB) pour confirmation rapide ou économique." },
  "bitcoin-address-validator": { frSlug: "validateur-adresse-bitcoin", nameFr: "Validateur d'Adresse Bitcoin", descFr: "Validez le format d'adresse Bitcoin et identifiez les types Legacy, SegWit, Bech32 et Taproot." },
  "bitcoin-rainbow-chart": { frSlug: "graphique-arc-en-ciel-bitcoin", nameFr: "Graphique Arc-en-ciel Bitcoin", descFr: "Courbes de régression logarithmique arc-en-ciel pour l'évaluation à long terme de Bitcoin." },
  "bitcoin-ath-calculator": { frSlug: "calculateur-ath-bitcoin", nameFr: "Calculateur ATH Bitcoin", descFr: "Mesurez la distance au record historique (ATH) de Bitcoin et calculez le gain nécessaire." },
  "bitcoin-inflation-calculator": { frSlug: "calculateur-inflation-bitcoin", nameFr: "Calculateur d'Inflation Bitcoin", descFr: "Comparez le taux d'émission fixe de Bitcoin face à la perte de pouvoir d'achat des monnaies fiat." },
  "bitcoin-millionaire-calculator": { frSlug: "calculateur-millionnaire-bitcoin", nameFr: "Calculateur Millionnaire Bitcoin", descFr: "Découvrez combien de BTC vous devez accumuler pour devenir millionnaire aux prix futurs." },
  "bitcoin-sats-goal-calculator": { frSlug: "calculateur-objectif-satoshis", nameFr: "Calculateur d'Objectif de Satoshis", descFr: "Planifiez votre épargne pour intégrer le club des 1M, 10M ou 21 millions de satoshis." },
  "bitcoin-halving-price-calculator": { frSlug: "calculateur-prix-post-halving", nameFr: "Calculateur Prix Post-Halving", descFr: "Modélisez les projections de cours post-halving basées sur les cycles historiques de 4 ans." },
  "crypto-leverage-pnl-calculator": { frSlug: "calculateur-effet-levier-crypto", nameFr: "Calculateur Effet de Levier Crypto", descFr: "Simulez les gains avec effet de levier, frais de financement et risques de liquidation." },
  "bitcoin-atm-fee-calculator": { frSlug: "calculateur-frais-distributeur-bitcoin", nameFr: "Calculateur Frais Distributeur Bitcoin", descFr: "Comparez les coûts réels des distributeurs Bitcoin (ATM) face aux plateformes d'échange." },
  "bitcoin-wealth-percentile": { frSlug: "calculateur-percentile-richesse-bitcoin", nameFr: "Calculateur Percentile Richesse Bitcoin", descFr: "Situez votre portefeuille Bitcoin dans la distribution mondiale des détenteurs." },
  "crypto-average-down-calculator": { frSlug: "calculateur-moyenne-a-la-baisse-crypto", nameFr: "Calculateur Moyenne à la Baisse Crypto", descFr: "Calculez votre prix de revient moyen et seuil de rentabilité après rachats en baisse." },
  "bitcoin-bear-market-calculator": { frSlug: "calculateur-marche-baissier-bitcoin", nameFr: "Calculateur Marché Baissier Bitcoin", descFr: "Analysez les baisses historiques et identifiez les zones idéales d'accumulation en bear market." },
  "crypto-exchange-fee-calculator": { frSlug: "comparateur-frais-plateformes-crypto", nameFr: "Comparateur de Frais Plateformes Crypto", descFr: "Comparez les frais spot, maker et taker entre Binance, Coinbase, Kraken et Bitvavo." },
  "bitcoin-stock-to-flow": { frSlug: "modele-stock-to-flow-bitcoin", nameFr: "Modèle Stock-to-Flow Bitcoin", descFr: "Graphique interactif du modèle S2F et valorisation théorique basée sur la rareté." },
  "bitcoin-retirement-calculator": { frSlug: "calculateur-retraite-bitcoin", nameFr: "Calculateur Retraite avec Bitcoin", descFr: "Planifiez votre indépendance financière (FIRE) et retraite en vivant de vos Bitcoins." },
  "crypto-profit-target-calculator": { frSlug: "calculateur-objectif-gain-crypto", nameFr: "Calculateur d'Objectif de Gain Crypto", descFr: "Calculez vos objectifs échelonnés de prise de bénéfices (Take Profit) et ratio R/R." }
};

const catMap = {
  calculators: "Calculateurs",
  market: "Marché",
  converters: "Convertisseurs",
  technical: "Technique"
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Update interface
content = content.replace(
  "  deSlug: string;\n  nameEn: string;",
  "  deSlug: string;\n  frSlug: string;\n  nameEn: string;"
);
content = content.replace(
  "  nameDe: string;\n  descEn: string;",
  "  nameDe: string;\n  nameFr: string;\n  descEn: string;"
);
content = content.replace(
  "  descDe: string;\n  icon: string;",
  "  descDe: string;\n  descFr: string;\n  icon: string;"
);
content = content.replace(
  '  categoryDe: "Rechner" | "Markt" | "Umrechner" | "Technisch";',
  '  categoryDe: "Rechner" | "Markt" | "Umrechner" | "Technisch";\n  categoryFr: "Calculateurs" | "Marché" | "Convertisseurs" | "Technique";'
);

// 2. Add French data to each object in SLUG_MAP
for (const [enSlug, data] of Object.entries(frData)) {
  const targetPattern = new RegExp(`enSlug:\\s*"${enSlug}",[\\s\\S]*?categoryDe:\\s*"[^"]+",`);
  const match = content.match(targetPattern);
  if (match) {
    let block = match[0];
    block = block.replace(
      /deSlug:\s*"([^"]+)",/,
      `deSlug: "$1",\n    frSlug: "${data.frSlug}",`
    );
    block = block.replace(
      /nameDe:\s*"([^"]+)",/,
      `nameDe: "$1",\n    nameFr: "${data.nameFr}",`
    );
    block = block.replace(
      /descDe:\s*"([^"]+)",/,
      `descDe: "$1",\n    descFr: "${data.descFr}",`
    );
    // get category
    const catMatch = block.match(/category:\s*"([^"]+)",/);
    const cat = catMatch ? catMatch[1] : "calculators";
    const catFr = catMap[cat] || "Calculateurs";
    block = block.replace(
      /categoryDe:\s*"([^"]+)",/,
      `categoryDe: "$1",\n    categoryFr: "${catFr}",`
    );
    content = content.replace(match[0], block);
  }
}

// 3. Add helper functions at bottom
const helperFunctions = `
export function getMappingByFrSlug(frSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.frSlug === frSlug);
}

export function getFrUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getFrUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getFrUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getEnUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}
`;

content += helperFunctions;
fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated src/lib/slug-map.ts with French mappings and helpers!");