import type { Metadata } from "next";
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = `${SITE}/fr/outils/${frSlug}`;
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
  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;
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
      canonical: frUrl,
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
    url: `${SITE}/fr/outils/${frSlug}`,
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
      url: `${SITE}/fr/a-propos`,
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
        item: `${SITE}/fr`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Outils",
        item: `${SITE}/fr/outils`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/fr/outils/${frSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_FR: Record<string, ToolSEOMetaFr> = {
  "calculateur-gain-bitcoin": {
    title: "Calculateur de Gain Bitcoin — PnL & Rendement Net de Frais | BTCCO",
    description: "Calculez vos gains ou pertes réels sur Bitcoin en euros et dollars avec déduction des frais d'échange. Calculateur instantané pour traders crypto.",
    keywords: ["calculateur gain bitcoin","calculer profit crypto","bitcoin pnl calculateur","calculateur rendement bitcoin euro","deduction frais crypto"],
  },
  "simulateur-dca-bitcoin": {
    title: "Simulateur DCA Bitcoin — Rendement Historique & Intérêts Composés | BTCCO",
    description: "Simulez votre stratégie DCA (Dollar-Cost Averaging) sur Bitcoin avec les prix historiques réels de Binance. Comparez DCA vs investissement unique.",
    keywords: ["simulateur dca bitcoin","calculateur dca crypto","epargne programmée bitcoin","acheter bitcoin chaque mois","dca vs lump sum bitcoin"],
  },
  "convertisseur-satoshi-euro": {
    title: "Convertisseur Satoshi en Euro — Satoshis, BTC & EUR en Direct | BTCCO",
    description: "Convertissez vos Satoshis en Euros, Dollars USD et Francs Suisses en direct. Taux de change Bitcoin en temps réel et tableau des unités.",
    keywords: ["convertisseur satoshi euro","satoshi en euro","1 satoshi en euro","valeur satoshi bitcoin","calculateur satoshi btc"],
  },
  "indice-peur-avidite-bitcoin": {
    title: "Indice de Peur et Avidité Bitcoin — Sentiment du Marché en Direct | BTCCO",
    description: "Suivez le Fear & Greed Index Bitcoin du jour avec historique 30 jours, analyse psychologique et stratégies d'accumulation pour investisseurs crypto.",
    keywords: ["fear and greed index francais","indice peur avidite bitcoin","sentiment marche crypto","fear and greed aujourd hui","indicateur sentiment bitcoin"],
  },
  "compte-a-rebours-halving-bitcoin": {
    title: "Compte à Rebours Halving Bitcoin — Date du 5e Halving 2028 | BTCCO",
    description: "Compte à rebours en direct vers le 5e halving Bitcoin d'avril 2028. Blocs restants, division de la récompense de bloc et statistiques des cycles.",
    keywords: ["compte a rebours halving bitcoin","date prochain halving btc","bitcoin halving 2028","recompense de bloc halving","cycles halving bitcoin historique"],
  },
  "calculateur-rentabilite-minage-bitcoin": {
    title: "Calculateur de Rentabilité Minage Bitcoin — Coût Électrique & ROI ASIC | BTCCO",
    description: "Calculez vos profits journaliers et mensuels de minage Bitcoin avec la difficulté réseau en direct, coût du kWh et préréglages de mineurs ASIC.",
    keywords: ["calculateur minage bitcoin","rentabilite minage crypto","calculer gain asic bitcoin","cout electricite minage btc","seuil de rentabilite minage"],
  },
  "calculateur-roi-crypto": {
    title: "Calculateur ROI Crypto — Rendement & Multiple d'Investissement | BTCCO",
    description: "Calculez votre Return on Investment (ROI), multiple de gain (ex. 5x, 10x) et taux de rendement annualisé pour tout trade ou investissement crypto.",
    keywords: ["calculateur roi crypto","calculer rendement crypto","multiple gain bitcoin","pourcentage profit crypto","calculer roi trade"],
  },
  "calculateur-impot-crypto": {
    title: "Calculateur Impôt Crypto France — Flat Tax 30% & Plus-Values | BTCCO",
    description: "Estimez vos impôts sur les cryptomonnaies en France (PFU Flat Tax 30%, barème progressif, abattement 305 €) et en Belgique/Suisse.",
    keywords: ["calculateur impot crypto","flat tax crypto france","fiscalite cryptomonnaie pfu","declaration plus value bitcoin","impot bitcoin france"],
  },
  "si-javais-achete-du-bitcoin": {
    title: "Et si j'avais acheté du Bitcoin ? — Simulateur Historique | BTCCO",
    description: "Découvrez ce que 100 €, 500 € ou 1 000 € investis dans Bitcoin entre 2011 et 2024 vaudraient aujourd'hui en euros. Simulation historique exacte.",
    keywords: ["si j avais achete du bitcoin","calculateur bitcoin passe","valeur historique investissement bitcoin","combien vaudrait mon bitcoin"],
  },
  "calculateur-liquidation-crypto": {
    title: "Calculateur de Liquidation Crypto — Prix Exact Long & Short | BTCCO",
    description: "Calculez le prix de liquidation exact de vos positions avec effet de levier (Binance, Bybit, Bitget). Protégez votre capital de trading.",
    keywords: ["calculateur liquidation crypto","prix liquidation levier btc","isolated margin calculateur","distance liquidation trading","eviter liquidation crypto"],
  },
  "calculateur-staking-crypto": {
    title: "Calculateur de Staking Crypto — Rendements APY & Intérêts Composés | BTCCO",
    description: "Estimez vos revenus passifs de staking pour ETH, SOL, ADA, DOT et stablecoins avec réinvestissement automatique des intérêts (APY / APR).",
    keywords: ["calculateur staking crypto","interets staking crypto","calculer apy staking","revenu passif crypto","simulateur staking ethereum"],
  },
  "calculateur-cagr-bitcoin": {
    title: "Calculateur CAGR Bitcoin — Taux de Croissance Annuel Composé | BTCCO",
    description: "Calculez le taux de croissance annuel composé (CAGR) de Bitcoin sur toute période et comparez sa performance face au S&P 500 et à l'or.",
    keywords: ["calculateur cagr bitcoin","taux croissance annuel btc","rendement annuel compose bitcoin","cagr btc vs sp500","performance historique crypto"],
  },
  "calculateur-taille-position-crypto": {
    title: "Calculateur de Taille de Position Crypto — Gestion du Risque & Stop Loss | BTCCO",
    description: "Déterminez la taille de position mathématiquement optimale selon votre capital, règle de risque de 1% à 2% et distance de stop loss.",
    keywords: ["calculateur taille position crypto","money management trading crypto","calculer taille position stop loss","gestion du risque crypto","risk reward calculateur"],
  },
  "calculateur-valeur-future-bitcoin": {
    title: "Calculateur Valeur Future Bitcoin — Objectifs de Prix & Portefeuille | BTCCO",
    description: "Projetez la valeur future de vos Bitcoins aux paliers de 150 000 $, 500 000 $ ou 1 000 000 $ avec prise en compte de vos achats programmés.",
    keywords: ["calculateur valeur future bitcoin","projection portefeuille btc","valeur bitcoin 1 million","prix cible bitcoin calculateur","patrimoine bitcoin futur"],
  },
  "calculateur-portefeuille-crypto": {
    title: "Calculateur Portefeuille Crypto — Valeur, Répartition & PnL | BTCCO",
    description: "Suivez la valeur totale, la répartition d'actifs et les plus-values latentes de votre portefeuille crypto sans inscription ni connexion wallet.",
    keywords: ["calculateur portefeuille crypto","tracker portefeuille bitcoin","repartition actifs crypto btc eth","calculer pnl portefeuille","gestion portefeuille crypto"],
  },
  "convertisseur-bitcoin-euro": {
    title: "Convertisseur Bitcoin en Euro — Cours en Direct EUR, USD, CAD, CHF | BTCCO",
    description: "Convertissez instantanément vos Bitcoins en Euros, Dollars canadiens, Francs suisses et devises mondiales avec cours rafraîchis en temps réel.",
    keywords: ["convertisseur bitcoin euro","btc en euro direct","cours bitcoin euro live","1 btc en euro","calculateur devise bitcoin"],
  },
  "convertisseur-unites-bitcoin": {
    title: "Convertisseur d'Unités Bitcoin — BTC, mBTC, µBTC, Bits & Satoshis | BTCCO",
    description: "Synchronisez toutes les dénominations de Bitcoin en temps réel : 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshis. Tableau clair.",
    keywords: ["convertisseur unites bitcoin","denominations bitcoin","mbtc en btc","combien de bits dans un bitcoin","tableau unites satoshi"],
  },
  "convertisseur-hashrate-bitcoin": {
    title: "Convertisseur de Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Convertissez les puissances de calcul de minage entre Kilohash, Mégahash, Gigahash, Térahash et Exahash par seconde. Outil pour mineurs ASIC.",
    keywords: ["convertisseur hashrate bitcoin","hashrate th s en eh s","calculateur puissance minage","unites hashrate reseau btc","gigahash en terahash"],
  },
  "estimateur-frais-bitcoin": {
    title: "Estimateur de Frais Bitcoin — Frais Mempool en Direct (sat/vB) | BTCCO",
    description: "Consultez les recommandations de frais réseau pour confirmation au prochain bloc. Économisez sur vos transactions grâce aux données mempool en direct.",
    keywords: ["estimateur frais bitcoin","frais mempool bitcoin direct","recommandation sat vb btc","economiser frais transaction bitcoin","temps confirmation virement btc"],
  },
  "validateur-adresse-bitcoin": {
    title: "Validateur d'Adresse Bitcoin — Legacy, SegWit & Taproot | BTCCO",
    description: "Vérifiez la validité syntaxique d'une adresse Bitcoin et identifiez immédiatement son type (Legacy 1..., SegWit 3..., Bech32 bc1q... ou Taproot bc1p...).",
    keywords: ["validateur adresse bitcoin","verifier adresse btc","tester adresse taproot","adresse bech32 valide","verifier format wallet bitcoin"],
  },
  "graphique-arc-en-ciel-bitcoin": {
    title: "Graphique Arc-en-ciel Bitcoin — Rainbow Chart Logarithmique | BTCCO",
    description: "Le célèbre Rainbow Price Chart pour Bitcoin en français. Identifiez si BTC se situe en zone d'accumulation, HODL ou bulle spéculative.",
    keywords: ["graphique arc en ciel bitcoin","bitcoin rainbow chart francais","modele logarithmique bitcoin","bitcoin surachete rainbow","indicateur creux cycle bitcoin"],
  },
  "calculateur-ath-bitcoin": {
    title: "Calculateur ATH Bitcoin — Distance & Hausse Requise vers le Sommet | BTCCO",
    description: "Mesurez la baisse depuis le sommet historique de Bitcoin et calculez le pourcentage de hausse exact nécessaire pour reconquérir son ATH.",
    keywords: ["calculateur ath bitcoin","distance all time high btc","hausse requise sommet bitcoin","record historique bitcoin","drawdown ath bitcoin"],
  },
  "calculateur-inflation-bitcoin": {
    title: "Calculateur d'Inflation Bitcoin — Émission Fixe vs Perte Monétaire Fiat | BTCCO",
    description: "Comparez le taux d'émission mathématiquement décroissant de Bitcoin (0,8 %/an) face à l'érosion continue du pouvoir d'achat des monnaies fiat.",
    keywords: ["calculateur inflation bitcoin","taux emission halving btc","bitcoin reserve de valeur inflation","perte pouvoir achat euro bitcoin","monnaie la plus dure au monde"],
  },
  "calculateur-millionnaire-bitcoin": {
    title: "Calculateur Millionnaire Bitcoin — Combien de BTC pour 1 Million ? | BTCCO",
    description: "Découvrez combien de satoshis ou de bitcoins vous devez posséder aux prix futurs de 250 000 $, 500 000 $ ou 1 000 000 $ pour devenir millionnaire.",
    keywords: ["calculateur millionnaire bitcoin","combien de bitcoin pour etre millionnaire","combien de satoshis pour 1 million","liberte financiere btc","patrimoine millionnaire crypto"],
  },
  "calculateur-objectif-satoshis": {
    title: "Calculateur d'Objectif de Satoshis — Plan d'Épargne 1M, 10M ou 21M | BTCCO",
    description: "Planifiez votre stratégie pour rejoindre le club du million de satoshis (0,01 BTC) ou des 21 millions avec des versements quotidiens ou mensuels.",
    keywords: ["calculateur objectif satoshis","epargne satoshis","club 1 million satoshis","combien de temps pour 1 btc","stacker des sats"],
  },
  "calculateur-prix-post-halving": {
    title: "Calculateur Prix Post-Halving — Cycles Historiques & Projections | BTCCO",
    description: "Projetez les cours potentiels de Bitcoin après le halving basés sur les multiplicateurs des cycles 2012, 2016, 2020 et 2024. Analyse quantitative.",
    keywords: ["calculateur prix post halving","prediction cours apres halving btc","multiplicateur halving bitcoin","cycle 4 ans bitcoin calculateur","objectif bull run halving"],
  },
  "calculateur-effet-levier-crypto": {
    title: "Calculateur Effet de Levier Crypto — Marge, Funding Rate & PnL Net | BTCCO",
    description: "Simulez l'effet de levier de 2x à 100x sur futures crypto. Calculez votre Return on Equity (ROE), frais de financement et gain net réel.",
    keywords: ["calculateur effet levier crypto","calculer pnl trading levier","frais funding futures crypto","calculateur roe crypto","marge levier formule"],
  },
  "calculateur-frais-distributeur-bitcoin": {
    title: "Calculateur Frais Distributeur Bitcoin — ATM vs Plateformes Crypto | BTCCO",
    description: "Révélez les commissions cachées (spread et frais de change) des distributeurs automatiques de Bitcoin (ATM) comparés aux plateformes en ligne.",
    keywords: ["calculateur frais atm bitcoin","frais distributeur automatique bitcoin","marge distributeur btc","acheter bitcoin en especes cout","atm vs exchange crypto"],
  },
  "calculateur-percentile-richesse-bitcoin": {
    title: "Calculateur Percentile Richesse Bitcoin — Classement Mondial On-Chain | BTCCO",
    description: "Découvrez dans quel centile des plus grands détenteurs de Bitcoin au monde se situe votre portefeuille grâce aux données de distribution on-chain.",
    keywords: ["calculateur percentile bitcoin","classement richesse bitcoin","top 1 pourcent bitcoin","distribution adresses on chain btc","classement portefeuille bitcoin"],
  },
  "calculateur-moyenne-a-la-baisse-crypto": {
    title: "Calculateur Moyenne à la Baisse Crypto — Prix de Revient & Seuil | BTCCO",
    description: "Calculez votre nouveau prix de revient moyen (Cost Basis) après rachats en baisse et déterminez votre seuil de rentabilité exact (Break-Even).",
    keywords: ["calculateur moyenne a la baisse crypto","average down crypto calculateur","prix de revient moyen crypto","baisser prix achat bitcoin","seuil de rentabilite rachat"],
  },
  "calculateur-marche-baissier-bitcoin": {
    title: "Calculateur Marché Baissier Bitcoin — Creux Historiques & Accumulation | BTCCO",
    description: "Analysez les baisses historiques des bear markets précédents (-84 % à -77 %) et modélisez les zones cycliques idéales d'accumulation.",
    keywords: ["calculateur marche baissier bitcoin","creux bear market bitcoin","jusqu ou baisse le bitcoin","drawdown historique bitcoin","zone accumulation crypto"],
  },
  "comparateur-frais-plateformes-crypto": {
    title: "Comparateur Frais Plateformes Crypto — Binance, Kraken, Coinbase | BTCCO",
    description: "Comparez les frais d'exécution spot, maker et taker des principales plateformes européennes et internationales. Optimisez vos frais d'achat.",
    keywords: ["comparateur frais plateformes crypto","exchange crypto le moins cher","frais maker taker btc","binance kraken frais comparatif","economiser frais achat bitcoin"],
  },
  "modele-stock-to-flow-bitcoin": {
    title: "Modèle Stock-to-Flow Bitcoin (S2F) — Rareté & Prix Théorique en Direct | BTCCO",
    description: "Calculateur interactif du modèle S2F de PlanB pour Bitcoin. Analysez le ratio stock/flux actuel et comparez le prix théorique au cours spot.",
    keywords: ["modele stock to flow bitcoin","calculateur s2f btc francais","planb stock to flow btc","prix theorique modele bitcoin","modele rarete bitcoin"],
  },
  "calculateur-retraite-bitcoin": {
    title: "Calculateur Retraite avec Bitcoin — Planifiez votre Liberté FIRE | BTCCO",
    description: "Planifiez votre indépendance financière et retraite anticipée (FIRE) grâce à Bitcoin avec taux de retrait sécurisé (SWR) et simulation de capital.",
    keywords: ["calculateur retraite bitcoin","retraite avec le bitcoin","mouvement fire crypto","taux retrait securise btc","preparer retraite bitcoin"],
  },
  "calculateur-objectif-gain-crypto": {
    title: "Calculateur d'Objectif de Gain Crypto — Paliers de Prise de Bénéfices | BTCCO",
    description: "Établissez des objectifs échelonnés de sortie (Scale-Out Take Profit) et calculez votre ratio risque/rendement (Risk/Reward) avant d'entrer en position.",
    keywords: ["calculateur objectif gain crypto","calculer take profit trading","prise de benefices echelonee crypto","ratio risque rendement trading","strategie sortie trading crypto"],
  },
};
