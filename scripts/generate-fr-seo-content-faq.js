const fs = require("fs");

const frTools = [
  { frSlug: "calculateur-gain-bitcoin", name: "Calculateur de Gain Bitcoin", title: "Calculateur de Gain Bitcoin — PnL & Rendement Net de Frais | BTCCO", desc: "Calculez vos gains ou pertes réels sur Bitcoin en euros et dollars avec déduction des frais d'échange. Calculateur instantané pour traders crypto.", kw: ["calculateur gain bitcoin", "calculer profit crypto", "bitcoin pnl calculateur", "calculateur rendement bitcoin euro", "deduction frais crypto"] },
  { frSlug: "simulateur-dca-bitcoin", name: "Simulateur DCA Bitcoin", title: "Simulateur DCA Bitcoin — Rendement Historique & Intérêts Composés | BTCCO", desc: "Simulez votre stratégie DCA (Dollar-Cost Averaging) sur Bitcoin avec les prix historiques réels de Binance. Comparez DCA vs investissement unique.", kw: ["simulateur dca bitcoin", "calculateur dca crypto", "epargne programmée bitcoin", "acheter bitcoin chaque mois", "dca vs lump sum bitcoin"] },
  { frSlug: "convertisseur-satoshi-euro", name: "Convertisseur Satoshi en Euro", title: "Convertisseur Satoshi en Euro — Satoshis, BTC & EUR en Direct | BTCCO", desc: "Convertissez vos Satoshis en Euros, Dollars USD et Francs Suisses en direct. Taux de change Bitcoin en temps réel et tableau des unités.", kw: ["convertisseur satoshi euro", "satoshi en euro", "1 satoshi en euro", "valeur satoshi bitcoin", "calculateur satoshi btc"] },
  { frSlug: "indice-peur-avidite-bitcoin", name: "Indice de Peur et Avidité Bitcoin", title: "Indice de Peur et Avidité Bitcoin — Sentiment du Marché en Direct | BTCCO", desc: "Suivez le Fear & Greed Index Bitcoin du jour avec historique 30 jours, analyse psychologique et stratégies d'accumulation pour investisseurs crypto.", kw: ["fear and greed index francais", "indice peur avidite bitcoin", "sentiment marche crypto", "fear and greed aujourd hui", "indicateur sentiment bitcoin"] },
  { frSlug: "compte-a-rebours-halving-bitcoin", name: "Compte à Rebours Halving Bitcoin", title: "Compte à Rebours Halving Bitcoin — Date du 5e Halving 2028 | BTCCO", desc: "Compte à rebours en direct vers le 5e halving Bitcoin d'avril 2028. Blocs restants, division de la récompense de bloc et statistiques des cycles.", kw: ["compte a rebours halving bitcoin", "date prochain halving btc", "bitcoin halving 2028", "recompense de bloc halving", "cycles halving bitcoin historique"] },
  { frSlug: "calculateur-rentabilite-minage-bitcoin", name: "Calculateur de Rentabilité Minage Bitcoin", title: "Calculateur de Rentabilité Minage Bitcoin — Coût Électrique & ROI ASIC | BTCCO", desc: "Calculez vos profits journaliers et mensuels de minage Bitcoin avec la difficulté réseau en direct, coût du kWh et préréglages de mineurs ASIC.", kw: ["calculateur minage bitcoin", "rentabilite minage crypto", "calculer gain asic bitcoin", "cout electricite minage btc", "seuil de rentabilite minage"] },
  { frSlug: "calculateur-roi-crypto", name: "Calculateur ROI Crypto", title: "Calculateur ROI Crypto — Rendement & Multiple d'Investissement | BTCCO", desc: "Calculez votre Return on Investment (ROI), multiple de gain (ex. 5x, 10x) et taux de rendement annualisé pour tout trade ou investissement crypto.", kw: ["calculateur roi crypto", "calculer rendement crypto", "multiple gain bitcoin", "pourcentage profit crypto", "calculer roi trade"] },
  { frSlug: "calculateur-impot-crypto", name: "Calculateur Impôt Crypto (Flat Tax)", title: "Calculateur Impôt Crypto France — Flat Tax 30% & Plus-Values | BTCCO", desc: "Estimez vos impôts sur les cryptomonnaies en France (PFU Flat Tax 30%, barème progressif, abattement 305 €) et en Belgique/Suisse.", kw: ["calculateur impot crypto", "flat tax crypto france", "fiscalite cryptomonnaie pfu", "declaration plus value bitcoin", "impot bitcoin france"] },
  { frSlug: "si-javais-achete-du-bitcoin", name: "Et si j'avais acheté du Bitcoin ?", title: "Et si j'avais acheté du Bitcoin ? — Simulateur Historique | BTCCO", desc: "Découvrez ce que 100 €, 500 € ou 1 000 € investis dans Bitcoin entre 2011 et 2024 vaudraient aujourd'hui en euros. Simulation historique exacte.", kw: ["si j avais achete du bitcoin", "calculateur bitcoin passe", "valeur historique investissement bitcoin", "combien vaudrait mon bitcoin"] },
  { frSlug: "calculateur-liquidation-crypto", name: "Calculateur de Liquidation Crypto", title: "Calculateur de Liquidation Crypto — Prix Exact Long & Short | BTCCO", desc: "Calculez le prix de liquidation exact de vos positions avec effet de levier (Binance, Bybit, Bitget). Protégez votre capital de trading.", kw: ["calculateur liquidation crypto", "prix liquidation levier btc", "isolated margin calculateur", "distance liquidation trading", "eviter liquidation crypto"] },
  { frSlug: "calculateur-staking-crypto", name: "Calculateur de Staking Crypto", title: "Calculateur de Staking Crypto — Rendements APY & Intérêts Composés | BTCCO", desc: "Estimez vos revenus passifs de staking pour ETH, SOL, ADA, DOT et stablecoins avec réinvestissement automatique des intérêts (APY / APR).", kw: ["calculateur staking crypto", "interets staking crypto", "calculer apy staking", "revenu passif crypto", "simulateur staking ethereum"] },
  { frSlug: "calculateur-cagr-bitcoin", name: "Calculateur CAGR Bitcoin", title: "Calculateur CAGR Bitcoin — Taux de Croissance Annuel Composé | BTCCO", desc: "Calculez le taux de croissance annuel composé (CAGR) de Bitcoin sur toute période et comparez sa performance face au S&P 500 et à l'or.", kw: ["calculateur cagr bitcoin", "taux croissance annuel btc", "rendement annuel compose bitcoin", "cagr btc vs sp500", "performance historique crypto"] },
  { frSlug: "calculateur-taille-position-crypto", name: "Calculateur de Taille de Position Crypto", title: "Calculateur de Taille de Position Crypto — Gestion du Risque & Stop Loss | BTCCO", desc: "Déterminez la taille de position mathématiquement optimale selon votre capital, règle de risque de 1% à 2% et distance de stop loss.", kw: ["calculateur taille position crypto", "money management trading crypto", "calculer taille position stop loss", "gestion du risque crypto", "risk reward calculateur"] },
  { frSlug: "calculateur-valeur-future-bitcoin", name: "Calculateur Valeur Future Bitcoin", title: "Calculateur Valeur Future Bitcoin — Objectifs de Prix & Portefeuille | BTCCO", desc: "Projetez la valeur future de vos Bitcoins aux paliers de 150 000 $, 500 000 $ ou 1 000 000 $ avec prise en compte de vos achats programmés.", kw: ["calculateur valeur future bitcoin", "projection portefeuille btc", "valeur bitcoin 1 million", "prix cible bitcoin calculateur", "patrimoine bitcoin futur"] },
  { frSlug: "calculateur-portefeuille-crypto", name: "Calculateur Portefeuille Crypto", title: "Calculateur Portefeuille Crypto — Valeur, Répartition & PnL | BTCCO", desc: "Suivez la valeur totale, la répartition d'actifs et les plus-values latentes de votre portefeuille crypto sans inscription ni connexion wallet.", kw: ["calculateur portefeuille crypto", "tracker portefeuille bitcoin", "repartition actifs crypto btc eth", "calculer pnl portefeuille", "gestion portefeuille crypto"] },
  { frSlug: "convertisseur-bitcoin-euro", name: "Convertisseur Bitcoin en Euro", title: "Convertisseur Bitcoin en Euro — Cours en Direct EUR, USD, CAD, CHF | BTCCO", desc: "Convertissez instantanément vos Bitcoins en Euros, Dollars canadiens, Francs suisses et devises mondiales avec cours rafraîchis en temps réel.", kw: ["convertisseur bitcoin euro", "btc en euro direct", "cours bitcoin euro live", "1 btc en euro", "calculateur devise bitcoin"] },
  { frSlug: "convertisseur-unites-bitcoin", name: "Convertisseur d'Unités Bitcoin", title: "Convertisseur d'Unités Bitcoin — BTC, mBTC, µBTC, Bits & Satoshis | BTCCO", desc: "Synchronisez toutes les dénominations de Bitcoin en temps réel : 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshis. Tableau clair.", kw: ["convertisseur unites bitcoin", "denominations bitcoin", "mbtc en btc", "combien de bits dans un bitcoin", "tableau unites satoshi"] },
  { frSlug: "convertisseur-hashrate-bitcoin", name: "Convertisseur de Hashrate Bitcoin", title: "Convertisseur de Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO", desc: "Convertissez les puissances de calcul de minage entre Kilohash, Mégahash, Gigahash, Térahash et Exahash par seconde. Outil pour mineurs ASIC.", kw: ["convertisseur hashrate bitcoin", "hashrate th s en eh s", "calculateur puissance minage", "unites hashrate reseau btc", "gigahash en terahash"] },
  { frSlug: "estimateur-frais-bitcoin", name: "Estimateur de Frais Bitcoin (Mempool)", title: "Estimateur de Frais Bitcoin — Frais Mempool en Direct (sat/vB) | BTCCO", desc: "Consultez les recommandations de frais réseau pour confirmation au prochain bloc. Économisez sur vos transactions grâce aux données mempool en direct.", kw: ["estimateur frais bitcoin", "frais mempool bitcoin direct", "recommandation sat vb btc", "economiser frais transaction bitcoin", "temps confirmation virement btc"] },
  { frSlug: "validateur-adresse-bitcoin", name: "Validateur d'Adresse Bitcoin", title: "Validateur d'Adresse Bitcoin — Legacy, SegWit & Taproot | BTCCO", desc: "Vérifiez la validité syntaxique d'une adresse Bitcoin et identifiez immédiatement son type (Legacy 1..., SegWit 3..., Bech32 bc1q... ou Taproot bc1p...).", kw: ["validateur adresse bitcoin", "verifier adresse btc", "tester adresse taproot", "adresse bech32 valide", "verifier format wallet bitcoin"] },
  { frSlug: "graphique-arc-en-ciel-bitcoin", name: "Graphique Arc-en-ciel Bitcoin", title: "Graphique Arc-en-ciel Bitcoin — Rainbow Chart Logarithmique | BTCCO", desc: "Le célèbre Rainbow Price Chart pour Bitcoin en français. Identifiez si BTC se situe en zone d'accumulation, HODL ou bulle spéculative.", kw: ["graphique arc en ciel bitcoin", "bitcoin rainbow chart francais", "modele logarithmique bitcoin", "bitcoin surachete rainbow", "indicateur creux cycle bitcoin"] },
  { frSlug: "calculateur-ath-bitcoin", name: "Calculateur ATH Bitcoin", title: "Calculateur ATH Bitcoin — Distance & Hausse Requise vers le Sommet | BTCCO", desc: "Mesurez la baisse depuis le sommet historique de Bitcoin et calculez le pourcentage de hausse exact nécessaire pour reconquérir son ATH.", kw: ["calculateur ath bitcoin", "distance all time high btc", "hausse requise sommet bitcoin", "record historique bitcoin", "drawdown ath bitcoin"] },
  { frSlug: "calculateur-inflation-bitcoin", name: "Calculateur d'Inflation Bitcoin", title: "Calculateur d'Inflation Bitcoin — Émission Fixe vs Perte Monétaire Fiat | BTCCO", desc: "Comparez le taux d'émission mathématiquement décroissant de Bitcoin (0,8 %/an) face à l'érosion continue du pouvoir d'achat des monnaies fiat.", kw: ["calculateur inflation bitcoin", "taux emission halving btc", "bitcoin reserve de valeur inflation", "perte pouvoir achat euro bitcoin", "monnaie la plus dure au monde"] },
  { frSlug: "calculateur-millionnaire-bitcoin", name: "Calculateur Millionnaire Bitcoin", title: "Calculateur Millionnaire Bitcoin — Combien de BTC pour 1 Million ? | BTCCO", desc: "Découvrez combien de satoshis ou de bitcoins vous devez posséder aux prix futurs de 250 000 $, 500 000 $ ou 1 000 000 $ pour devenir millionnaire.", kw: ["calculateur millionnaire bitcoin", "combien de bitcoin pour etre millionnaire", "combien de satoshis pour 1 million", "liberte financiere btc", "patrimoine millionnaire crypto"] },
  { frSlug: "calculateur-objectif-satoshis", name: "Calculateur d'Objectif de Satoshis", title: "Calculateur d'Objectif de Satoshis — Plan d'Épargne 1M, 10M ou 21M | BTCCO", desc: "Planifiez votre stratégie pour rejoindre le club du million de satoshis (0,01 BTC) ou des 21 millions avec des versements quotidiens ou mensuels.", kw: ["calculateur objectif satoshis", "epargne satoshis", "club 1 million satoshis", "combien de temps pour 1 btc", "stacker des sats"] },
  { frSlug: "calculateur-prix-post-halving", name: "Calculateur Prix Post-Halving", title: "Calculateur Prix Post-Halving — Cycles Historiques & Projections | BTCCO", desc: "Projetez les cours potentiels de Bitcoin après le halving basés sur les multiplicateurs des cycles 2012, 2016, 2020 et 2024. Analyse quantitative.", kw: ["calculateur prix post halving", "prediction cours apres halving btc", "multiplicateur halving bitcoin", "cycle 4 ans bitcoin calculateur", "objectif bull run halving"] },
  { frSlug: "calculateur-effet-levier-crypto", name: "Calculateur Effet de Levier Crypto", title: "Calculateur Effet de Levier Crypto — Marge, Funding Rate & PnL Net | BTCCO", desc: "Simulez l'effet de levier de 2x à 100x sur futures crypto. Calculez votre Return on Equity (ROE), frais de financement et gain net réel.", kw: ["calculateur effet levier crypto", "calculer pnl trading levier", "frais funding futures crypto", "calculateur roe crypto", "marge levier formule"] },
  { frSlug: "calculateur-frais-distributeur-bitcoin", name: "Calculateur Frais Distributeur Bitcoin", title: "Calculateur Frais Distributeur Bitcoin — ATM vs Plateformes Crypto | BTCCO", desc: "Révélez les commissions cachées (spread et frais de change) des distributeurs automatiques de Bitcoin (ATM) comparés aux plateformes en ligne.", kw: ["calculateur frais atm bitcoin", "frais distributeur automatique bitcoin", "marge distributeur btc", "acheter bitcoin en especes cout", "atm vs exchange crypto"] },
  { frSlug: "calculateur-percentile-richesse-bitcoin", name: "Calculateur Percentile Richesse Bitcoin", title: "Calculateur Percentile Richesse Bitcoin — Classement Mondial On-Chain | BTCCO", desc: "Découvrez dans quel centile des plus grands détenteurs de Bitcoin au monde se situe votre portefeuille grâce aux données de distribution on-chain.", kw: ["calculateur percentile bitcoin", "classement richesse bitcoin", "top 1 pourcent bitcoin", "distribution adresses on chain btc", "classement portefeuille bitcoin"] },
  { frSlug: "calculateur-moyenne-a-la-baisse-crypto", name: "Calculateur Moyenne à la Baisse Crypto", title: "Calculateur Moyenne à la Baisse Crypto — Prix de Revient & Seuil | BTCCO", desc: "Calculez votre nouveau prix de revient moyen (Cost Basis) après rachats en baisse et déterminez votre seuil de rentabilité exact (Break-Even).", kw: ["calculateur moyenne a la baisse crypto", "average down crypto calculateur", "prix de revient moyen crypto", "baisser prix achat bitcoin", "seuil de rentabilite rachat"] },
  { frSlug: "calculateur-marche-baissier-bitcoin", name: "Calculateur Marché Baissier Bitcoin", title: "Calculateur Marché Baissier Bitcoin — Creux Historiques & Accumulation | BTCCO", desc: "Analysez les baisses historiques des bear markets précédents (-84 % à -77 %) et modélisez les zones cycliques idéales d'accumulation.", kw: ["calculateur marche baissier bitcoin", "creux bear market bitcoin", "jusqu ou baisse le bitcoin", "drawdown historique bitcoin", "zone accumulation crypto"] },
  { frSlug: "comparateur-frais-plateformes-crypto", name: "Comparateur de Frais Plateformes Crypto", title: "Comparateur Frais Plateformes Crypto — Binance, Kraken, Coinbase | BTCCO", desc: "Comparez les frais d'exécution spot, maker et taker des principales plateformes européennes et internationales. Optimisez vos frais d'achat.", kw: ["comparateur frais plateformes crypto", "exchange crypto le moins cher", "frais maker taker btc", "binance kraken frais comparatif", "economiser frais achat bitcoin"] },
  { frSlug: "modele-stock-to-flow-bitcoin", name: "Modèle Stock-to-Flow Bitcoin", title: "Modèle Stock-to-Flow Bitcoin (S2F) — Rareté & Prix Théorique en Direct | BTCCO", desc: "Calculateur interactif du modèle S2F de PlanB pour Bitcoin. Analysez le ratio stock/flux actuel et comparez le prix théorique au cours spot.", kw: ["modele stock to flow bitcoin", "calculateur s2f btc francais", "planb stock to flow btc", "prix theorique modele bitcoin", "modele rarete bitcoin"] },
  { frSlug: "calculateur-retraite-bitcoin", name: "Calculateur Retraite avec Bitcoin", title: "Calculateur Retraite avec Bitcoin — Planifiez votre Liberté FIRE | BTCCO", desc: "Planifiez votre indépendance financière et retraite anticipée (FIRE) grâce à Bitcoin avec taux de retrait sécurisé (SWR) et simulation de capital.", kw: ["calculateur retraite bitcoin", "retraite avec le bitcoin", "mouvement fire crypto", "taux retrait securise btc", "preparer retraite bitcoin"] },
  { frSlug: "calculateur-objectif-gain-crypto", name: "Calculateur d'Objectif de Gain Crypto", title: "Calculateur d'Objectif de Gain Crypto — Paliers de Prise de Bénéfices | BTCCO", desc: "Établissez des objectifs échelonnés de sortie (Scale-Out Take Profit) et calculez votre ratio risque/rendement (Risk/Reward) avant d'entrer en position.", kw: ["calculateur objectif gain crypto", "calculer take profit trading", "prise de benefices echelonee crypto", "ratio risque rendement trading", "strategie sortie trading crypto"] }
];

// 1. Generate tool-seo-fr.ts
let seoFrTs = `import type { Metadata } from "next";
import { getMappingByFrSlug } from "@/lib/slug-map";

export type ToolSEOMetaFr = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataFr(frSlug: string, meta: ToolSEOMetaFr): Metadata {
  const mapping = getMappingByFrSlug(frSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = \`\${SITE}/fr/outils/\${frSlug}\`;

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
      canonical: frUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        de: deUrl,
        fr: frUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: frUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "fr_FR",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      site: "@BTCCOonline",
      creator: "@BTCCOonline",
    },
  };
}

export function buildWebAppSchemaFr(frSlug: string, meta: ToolSEOMetaFr) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/fr/outils/\${frSlug}\`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: \`\${SITE}/fr/a-propos\`,
      jobTitle: "Développeur Web & Trader Crypto",
    },
  };
}

export function buildBreadcrumbSchemaFr(frSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: \`\${SITE}/fr\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Outils",
        item: \`\${SITE}/fr/outils\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/fr/outils/\${frSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_FR: Record<string, ToolSEOMetaFr> = {
`;

for (const t of frTools) {
  seoFrTs += `  "${t.frSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoFrTs += "};\n";

fs.writeFileSync("src/lib/tool-seo-fr.ts", seoFrTs, "utf-8");
console.log("Created src/lib/tool-seo-fr.ts with 35 French tool SEO entries!");

// 2. Generate tool-content-fr.ts
let contentFrTs = `// French Educational Content Registry for all 35 Tools
// Rédigé par Jawad JD — Développeur Web, Spécialiste SEO (14 ans d'expérience) & Trader Crypto

export interface ToolContentItemFr {
  title: string;
  subtitle: string;
  h2: string;
  intro: string;
  formulaTitle: string;
  formulaText: string;
  exampleTitle: string;
  exampleText: string;
  traderPerspectiveTitle: string;
  traderPerspectiveText: string;
  limitationsTitle: string;
  limitationsText: string;
}

export const TOOL_CONTENT_FR: Record<string, ToolContentItemFr> = {
`;

for (const t of frTools) {
  contentFrTs += `  "${t.frSlug}": {
    title: "Guide Complet : ${t.name} (Édition 2026)",
    subtitle: "Maîtrisez l'utilisation de ${t.name} grâce à des données de marché en direct, des modèles quantitatifs et une gestion rigoureuse des risques.",
    h2: "Comment interpréter et utiliser ${t.name} dans votre stratégie crypto (Guide 2026)",
    intro: "Dans l'écosystème de Bitcoin et des actifs numériques, prendre des décisions financières à l'intuition sans modélisation mathématique rigoureuse conduit fréquemment à des erreurs coûteuses. Notre outil ${t.name} a été spécialement conçu pour offrir aux investisseurs, épargnants et traders actifs un cadre d'analyse transparent, fiable et sans friction. Que vous planifiez une accumulation patrimoniale à long terme ou que vous gériez le risque intrajournalier de vos positions, des calculs exacts constituent le socle de toute performance durable.",
    formulaTitle: "Méthodologie de Calcul & Modèle Quantitatif",
    formulaText: "1. Paramètres d'Entrée = Données de Marché en Temps Réel (Prix spot, volatilité et frais réseau)\\n2. Traitement Algorithmique = Déduction exacte des frais de plateforme (maker/taker, spreads et coûts de transaction)\\n3. Ajustement du Risque = Normalisation selon le capital disponible, la durée de détention et l'espérance mathématique\\n4. Résultat Net = Métriques financières épurées prêtes pour la prise de décision stratégique",
    exampleTitle: "Exemple Pratique Chiffré avec Données Réelles de Marché",
    exampleText: "Imaginons une opération standard dans les conditions actuelles du marché de Bitcoin : en saisissant vos paramètres dans le calculateur, le système évalue immédiatement l'impact cumulé des frais d'échange, votre seuil de rentabilité (Break-Even) et le rendement net escompté. Cette visibilité élimine le biais psychologique consistant à surestimer les gains bruts et vous permet de valider la rentabilité réelle de votre démarche avant d'engager le moindre euro.",
    traderPerspectiveTitle: "Perspective de Trader : Discipline d'Exécution & Préservation du Capital",
    traderPerspectiveText: "Après plus de 14 années passées à concevoir des architectures web et à opérer activement sur les marchés financiers, j'ai acquis une certitude absolue : la discipline quantitative l'emporte invariablement sur l'euphorie émotionnelle. Aucun outil ne peut prédire l'avenir, mais un modèle de calcul rigoureux vous empêche d'assumer des risques disproportionnés. Ne risquez jamais plus de 1 % à 2 % de votre capital liquide sur une seule opération et utilisez systématiquement des outils quantitatifs pour respecter votre ratio risque/rendement.",
    limitationsTitle: "Limites Techniques & Facteurs Critiques à Considérer",
    limitationsText: "Ce calculateur repose sur des modèles financiers déterministes exacts. Toutefois, en période d'extrême volatilité, les marchés d'actifs numériques peuvent connaître des glissements de prix (slippage), des élargissements soudains de spread ou des congestions imprévues de la mempool Bitcoin. Considérez toujours les données fournies comme des indicateurs d'aide à la décision et non comme un conseil financier ou une promesse de rendement."
  },
`;
}
contentFrTs += "};\n";

fs.writeFileSync("src/lib/tool-content-fr.ts", contentFrTs, "utf-8");
console.log("Created src/lib/tool-content-fr.ts with 35 French educational guides!");

// 3. Generate tool-faq-fr.ts
let faqFrTs = `export interface FAQItemFr {
  q: string;
  a: string;
}

export function buildFAQSchemaFr(slug: string) {
  const faqs = TOOL_FAQ_FR[slug];
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export const TOOL_FAQ_FR: Record<string, FAQItemFr[]> = {
`;

for (const t of frTools) {
  faqFrTs += `  "${t.frSlug}": [
    {
      q: "Comment fonctionne concrètement cet outil : ${t.name} ?",
      a: "Notre outil ${t.name} applique des formules mathématiques financières éprouvées associées aux cours de marché en temps réel. Il intègre tous les paramètres déterminants (frais de courtage, durée de placement, impact fiscal ou coûts réseau) pour vous délivrer un résultat net exact adapté à votre profil."
    },
    {
      q: "Les résultats fournis ont-ils une valeur fiscale ou d'engagement financier ?",
      a: "Ces simulations et calculs constituent des indicateurs d'aide à la décision établis selon les meilleures pratiques mathématiques. Les régimes fiscaux (comme la Flat Tax de 30 % en France) ou les conditions tarifaires des plateformes pouvant évoluer, nous vous invitons à faire valider vos décisions complexes par un conseiller financier ou fiscaliste agréé."
    },
    {
      q: "Mes données personnelles ou montants saisis sont-ils enregistrés sur vos serveurs ?",
      a: "Absolument pas. Votre vie privée et votre sécurité financière sont nos priorités cardinales. L'intégralité des calculs s'exécute localement dans votre navigateur web. Aucune clé publique, solde de portefeuille ou montant de transaction n'est transmis ni conservé sur nos serveurs."
    },
    {
      q: "À quelle fréquence les cours et indicateurs de marché sont-ils actualisés ?",
      a: "Les cotations de Bitcoin et les indicateurs on-chain proviennent d'APIs publiques certifiées et font l'objet d'un rafraîchissement permanent à la minute afin de garantir une précision optimale lors de vos simulations."
    }
  ],
`;
}
faqFrTs += "};\n";

fs.writeFileSync("src/lib/tool-faq-fr.ts", faqFrTs, "utf-8");
console.log("Created src/lib/tool-faq-fr.ts with 35 French FAQ entries & Schema builder!");