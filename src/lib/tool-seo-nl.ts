import type { Metadata } from "next";
import { getMappingByNlSlug } from "@/lib/slug-map";

export type ToolSEOMetaNl = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataNl(nlSlug: string, meta: ToolSEOMetaNl): Metadata {
  const mapping = getMappingByNlSlug(nlSlug);
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = `${SITE}/nl/tools/${nlSlug}`;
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
      canonical: nlUrl,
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
      url: nlUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "nl_NL",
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

export function buildWebAppSchemaNl(nlSlug: string, meta: ToolSEOMetaNl) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: `${SITE}/nl/tools/${nlSlug}`,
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
      url: `${SITE}/nl/over-ons`,
      jobTitle: "Webontwikkelaar & Crypto Trader",
    },
  };
}

export function buildBreadcrumbSchemaNl(nlSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE}/nl`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: `${SITE}/nl/tools`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/nl/tools/${nlSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_NL: Record<string, ToolSEOMetaNl> = {
  "bitcoin-winst-calculator": {
    title: "Bitcoin Winst Calculator — Bereken Rendement en Nettowinst | BTCCO",
    description: "Bereken je werkelijke nettowinst of verlies op Bitcoin in Euro met directe aftrek van beurscommissies en handelskosten.",
    keywords: ["bitcoin winst calculator","bitcoin winst berekenen","crypto rendement berekenen euro","bitcoin pnl calculator","nettowinst bitcoin nederland"],
  },
  "bitcoin-dca-calculator": {
    title: "Bitcoin DCA Calculator — Dollar Cost Averaging Simulator | BTCCO",
    description: "Simuleer periodiek beleggen in Bitcoin (DCA) met historische koersdata. Vergelijk automatisch maandelijks sparen met een eenmalige inleg.",
    keywords: ["bitcoin dca calculator","bitcoin periodiek kopen","dollar cost averaging crypto","dca vs lump sum bitcoin","crypto spaarplan"],
  },
  "satoshi-naar-euro-converter": {
    title: "Satoshi naar Euro Converter — Reken Satoshi, BTC en EUR Om | BTCCO",
    description: "Reken direct Satoshi om naar Euro (EUR), Dollar (USD) en Bitcoin (BTC). Live wisselkoersen per seconde en volledige eenhedentabel.",
    keywords: ["satoshi naar euro converter","hoeveel is een satoshi waard","satoshi omrekenen","1 satoshi in euro","bitcoin satoshi calculator"],
  },
  "bitcoin-fear-greed-index": {
    title: "Bitcoin Fear & Greed Index — Live Marktsentiment Vandaag | BTCCO",
    description: "Bekijk het actuele marktsentiment van Bitcoin met 30-daagse historische grafiek, sentimentanalyse en historische accumulatiezones.",
    keywords: ["bitcoin fear greed index","angst en hebzucht index crypto","crypto marktsentiment vandaag","wanneer bitcoin kopen","fear and greed index nederlands"],
  },
  "bitcoin-halving-countdown": {
    title: "Bitcoin Halving Countdown — Volgende Halving in 2028 | BTCCO",
    description: "Live aftelklok naar de 5e Bitcoin halving in april 2028. Resterende blokken, blokbeloning halvering en analyse van 4-jarige cycli.",
    keywords: ["bitcoin halving countdown","wanneer is de volgende bitcoin halving","bitcoin halving 2028","blokbeloning bitcoin","bitcoin 4 jaar cyclus"],
  },
  "bitcoin-mining-calculator": {
    title: "Bitcoin Mining Calculator — Bereken Opbrengst en Stroomkosten | BTCCO",
    description: "Bereken de winstgevendheid van Bitcoin mining per dag en maand op basis van hashrate, stroomtarief in €/kWh en ASIC hardware.",
    keywords: ["bitcoin mining calculator","is bitcoin mining rendabel nederland","stroomkosten bitcoin mining","hoeveel levert bitcoin minen op","break even mining"],
  },
  "crypto-roi-calculator": {
    title: "Crypto ROI Calculator — Return on Investment en Multipliers | BTCCO",
    description: "Bereken je ROI percentage, winstmultiplier (bijv. 2x, 5x, 10x) en nettorendement van elke crypto trade of langetermijninvestering.",
    keywords: ["crypto roi calculator","return on investment berekenen crypto","winstmultiplier bitcoin","rendement crypto berekenen","crypto winst percentage"],
  },
  "crypto-belasting-calculator-nederland": {
    title: "Crypto Belasting Calculator Nederland — Box 3 Heffing Schatter | BTCCO",
    description: "Schat je vermogensrendementsheffing over cryptovaluta in Nederland (Box 3, heffingvrij vermogen en peildatum 1 januari).",
    keywords: ["crypto belasting calculator nederland","crypto belasting box 3","heffingvrij vermogen crypto","belastingaangifte bitcoin","rendementsheffing crypto"],
  },
  "wat-als-ik-bitcoin-had-gekocht": {
    title: "Wat Als Ik Eerder Bitcoin Had Gekocht? — Historische Simulator | BTCCO",
    description: "Ontdek wat een investering van €100 of €1.000 in Bitcoin tussen 2011 en 2024 vandaag waard zou zijn met historische marktdata.",
    keywords: ["wat als ik bitcoin had gekocht","historische bitcoin calculator","hoeveel winst had ik met bitcoin","investeren in het verleden bitcoin"],
  },
  "crypto-liquidatie-calculator": {
    title: "Crypto Liquidatie Calculator — Exacte Liquidatieprijs Long & Short | BTCCO",
    description: "Bereken je exacte liquidatieprijs voor hefboomposities op Binance, Bybit en Bitget. Beheer je onderpand en bescherm je kapitaal.",
    keywords: ["crypto liquidatie calculator","liquidatieprijs berekenen leverage","geïsoleerde marge crypto","afstand tot liquidatie","liquidatie voorkomen crypto"],
  },
  "crypto-staking-calculator": {
    title: "Crypto Staking Calculator — APY Rendement & Samengestelde Rente | BTCCO",
    description: "Bereken passieve inkomsten uit staking voor Ethereum, Solana, Cardano en stablecoins met samengestelde jaarlijkse rente (APY).",
    keywords: ["crypto staking calculator","staking rendement apy","passief inkomen crypto","ethereum staking opbrengst","solana staking berekenen"],
  },
  "bitcoin-cagr-calculator": {
    title: "Bitcoin CAGR Calculator — Samengestelde Jaarlijkse Groei | BTCCO",
    description: "Bereken het samengestelde jaarlijkse groeipercentage (CAGR) van Bitcoin over elke periode en vergelijk met goud en de AEX index.",
    keywords: ["bitcoin cagr calculator","samengestelde jaarlijkse groei bitcoin","historisch rendement bitcoin","cagr bitcoin vs aandelen","jaarlijks gemiddeld rendement btc"],
  },
  "crypto-positiegrootte-calculator": {
    title: "Crypto Positiegrootte Calculator — Risicobeheer en Stop Loss | BTCCO",
    description: "Bepaal de exacte ordergrootte (Position Sizing) op basis van je totale accountsaldo, risicopercentage (1-2%) en stop loss niveau.",
    keywords: ["crypto positiegrootte calculator","money management trading bitcoin","stop loss berekenen crypto","risicobeheer crypto trading","position sizing calculator"],
  },
  "bitcoin-toekomstige-waarde-calculator": {
    title: "Bitcoin Toekomstige Waarde Calculator — Vermogensprojecties | BTCCO",
    description: "Projecteer je toekomstige Bitcoin-vermogen bij verwachte koersdoelen van €200.000, €500.000 of €1 miljoen.",
    keywords: ["bitcoin toekomstige waarde calculator","prijsvoorspelling bitcoin berekenen","hoeveel is mijn bitcoin later waard","bitcoin naar een miljoen","vermogensgroei bitcoin"],
  },
  "crypto-portfolio-tracker-calculator": {
    title: "Crypto Portfolio Calculator — Balans, Allocatie en Totale PnL | BTCCO",
    description: "Houd je totale cryptoportefeuille bij, monitor allocatiepercentages en niet-gerealiseerde winst/verlies zonder je wallet te koppelen.",
    keywords: ["crypto portfolio calculator","handmatige crypto tracker","asset allocatie bitcoin ethereum","totale winst portfolio berekenen","cryptoportefeuille beheren"],
  },
  "bitcoin-naar-euro-converter": {
    title: "Bitcoin naar Euro Converter — Live BTC Koers in EUR en USD | BTCCO",
    description: "Wissel Bitcoin direct om naar Euro (EUR), Dollar (USD) en wereldvaluta's met wisselkoersen die elke minuut worden bijgewerkt.",
    keywords: ["bitcoin naar euro converter","waarde bitcoin in euro vandaag","live btc eur koers","1 bitcoin hoeveel euro","bitcoin wisselkoers realtime"],
  },
  "crypto-eenheden-converter": {
    title: "Bitcoin Eenheden Converter — BTC, mBTC, µBTC, Bits en Satoshi | BTCCO",
    description: "Tabel en omrekening van alle Bitcoin-onderverdelingen: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi in realtime.",
    keywords: ["bitcoin eenheden converter","onderverdeling bitcoin","hoeveel satoshi in een bitcoin","mbtc naar btc","bits naar satoshi tabel"],
  },
  "hashrate-converter": {
    title: "Bitcoin Hashrate Converter — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Reken computatieve rekenkracht voor mining eenvoudig om tussen Kilohash, Megahash, Gigahash, Terahash en Exahash per seconde.",
    keywords: ["bitcoin hashrate converter","th s naar eh s omrekenen","rekenkracht mining omrekenen","hashrate eenheden tabel","terahash bitcoin berekenen"],
  },
  "bitcoin-transactiekosten-estimator": {
    title: "Bitcoin Transactiekosten Estimator — Live Mempool Tarieven (sat/vB) | BTCCO",
    description: "Bekijk de actuele aanbevolen netwerkkosten (sat/vB) voor snelle of voordelige transacties. Bespaar op transactiekosten op de blockchain.",
    keywords: ["bitcoin transactiekosten estimator","mempool kosten bitcoin vandaag","sat vb btc tarief","besparen op bitcoin transacties","bevestigingstijd btc"],
  },
  "bitcoin-adres-validator": {
    title: "Bitcoin Adres Validator — Controleer Legacy, SegWit, Bech32 & Taproot | BTCCO",
    description: "Controleer direct de syntactische geldigheid van elk Bitcoin-adres en identificeer het wallet-type voordat je geld overmaakt.",
    keywords: ["bitcoin adres validator","geldig bitcoin adres controleren","bech32 adres checken","taproot adres formaat","btc wallet adres verifiëren"],
  },
  "bitcoin-regenboog-grafiek": {
    title: "Bitcoin Regenboog Grafiek — Logaritmische Rainbow Price Chart | BTCCO",
    description: "De legendarische Bitcoin Rainbow Chart in het Nederlands. Analyseer logaritmische koersbanden om koop- en verkoopfasen te identificeren.",
    keywords: ["bitcoin regenboog grafiek","bitcoin rainbow chart nederlands","logaritmische regressie bitcoin","bitcoin cyclus indicator","is bitcoin overgewaardeerd"],
  },
  "bitcoin-all-time-high-calculator": {
    title: "Bitcoin All-Time High (ATH) Calculator — Afstand en Benodigde Stijging | BTCCO",
    description: "Meet het huidige verlies vanaf het record ooit van Bitcoin en bereken de exacte stijging die nodig is voor een nieuw All-Time High.",
    keywords: ["bitcoin ath calculator","afstand all time high bitcoin","benodigde stijging nieuw record","hoogste koers bitcoin ooit","drawdown bitcoin"],
  },
  "bitcoin-inflatie-calculator": {
    title: "Bitcoin Inflatie Calculator — Wiskundige Schaarste vs Fiat Ontwaarding | BTCCO",
    description: "Vergelijk de programmatisch dalende inflatie van Bitcoin met het structurele koopkrachtverlies van de Euro en Dollar.",
    keywords: ["bitcoin inflatie calculator","uitgiftesnelheid bitcoin","bitcoin bescherming tegen inflatie","ontwaarding euro bitcoin","hard geld schaarste"],
  },
  "bitcoin-miljonair-calculator": {
    title: "Bitcoin Miljonair Calculator — Hoeveel BTC Heb Je Nodig voor €1 Miljoen? | BTCCO",
    description: "Ontdek hoeveel Bitcoin of Satoshis je vandaag moet verzamelen om bij toekomstige koersen een nettowaarde van €1 miljoen te bereiken.",
    keywords: ["bitcoin miljonair calculator","hoeveel bitcoin voor een miljoen","hoeveel satoshi miljonair","financieel vrij met bitcoin","bitcoin pensioenkapitaal"],
  },
  "satoshi-spaarplan-calculator": {
    title: "Satoshi Doel Calculator — Spaarplan voor 1M, 10M of 21M Satoshis | BTCCO",
    description: "Plan je periodieke aankopen om lid te worden van de 1 Miljoen Satoshi Club (0,01 BTC) of werk toe naar 21 miljoen Satoshis.",
    keywords: ["satoshi doel calculator","satoshi spaarplan","1 miljoen satoshi club","tijd nodig om een bitcoin te kopen","stacking sats nederland"],
  },
  "bitcoin-halving-prijs-calculator": {
    title: "Bitcoin Prijs Post-Halving Calculator — Multipliers en Historische Cycli | BTCCO",
    description: "Projecteer potentiële piekkoersen van Bitcoin na de halving op basis van historische multipliers uit 2012, 2016, 2020 en 2024.",
    keywords: ["bitcoin prijs post halving calculator","koersvoorspelling halving bitcoin","multiplier halving btc","4 jarige cyclus bitcoin berekenen","bull market halving target"],
  },
  "crypto-hefboom-pnl-calculator": {
    title: "Crypto Hefboom PnL Calculator — Marge, Funding Kosten en Rendement | BTCCO",
    description: "Simuleer hefboomposities van 2x tot 100x op crypto futures. Bereken vereist onderpand, ROE percentage en de invloed van funding fees.",
    keywords: ["crypto hefboom pnl calculator","winst hefboom trade berekenen","funding rate futures kosten","rendement roe trading crypto","leverage calculator crypto"],
  },
  "bitcoin-automaat-kosten-calculator": {
    title: "Bitcoin Geldautomaat Kosten Calculator — BTM vs Crypto Exchange | BTCCO",
    description: "Bereken de werkelijke kosten en verborgen wisselkoersopslagen van fysieke Bitcoin-automaten (BTM) vergeleken met online beurzen.",
    keywords: ["bitcoin automaat kosten calculator","kosten bitcoin pinautomaat","spread btm crypto","bitcoin met contant geld kopen kosten","btm vs exchange"],
  },
  "bitcoin-rijkdom-percentiel-calculator": {
    title: "Bitcoin Rijkdom Percentiel Calculator — Wereldwijde On-Chain Ranglijst | BTCCO",
    description: "Ontdek in welk wereldwijd percentiel van Bitcoin-bezitters jouw walletbalans zich bevindt volgens openbare on-chain distributie.",
    keywords: ["bitcoin rijkdom percentiel calculator","ranglijst bitcoin bezitters","top 1 procent bitcoin houders","on chain wallet distributie btc","waar sta ik met bitcoin"],
  },
  "crypto-gemiddelde-aankoopprijs-calculator": {
    title: "Crypto Gemiddelde Aankoopprijs (DCA) — Break-Even bij Dips | BTCCO",
    description: "Bereken je nieuwe gemiddelde aankoopprijs na bijkopen op lagere niveaus (Average Down) en ontdek je exacte break-even koers om quitte te spelen.",
    keywords: ["crypto gemiddelde aankoopprijs calculator","average down calculator crypto","gemiddelde inkoopprijs bitcoin verlagen","break even koers trade","dca koersverlaging"],
  },
  "bitcoin-bear-market-bodem-calculator": {
    title: "Bitcoin Bear Market Bodem Calculator — Historische Drawdowns & Bodems | BTCCO",
    description: "Modelleer de procentuele dalingen van eerdere crypto winters (-84% / -77%) en identificeer optimale historische accumulatiezones.",
    keywords: ["bitcoin bear market bodem calculator","laagste koers bear market bitcoin","hoe ver kan bitcoin dalen","historische drawdown bitcoin cyclus","bodemzone crypto winter"],
  },
  "crypto-exchange-kosten-vergelijker": {
    title: "Crypto Exchange Kosten Vergelijker — Bitvavo, Binance, Coinbase | BTCCO",
    description: "Vergelijk spot-, maker- en taker-transactiekosten van toonaangevende Nederlandse en internationale exchanges. Verlaag je handelskosten.",
    keywords: ["crypto exchange kosten vergelijker","goedkoopste crypto exchange nederland","maker taker kosten btc","bitvavo vs binance kosten","handelskosten crypto besparen"],
  },
  "bitcoin-stock-to-flow-model": {
    title: "Bitcoin Stock-to-Flow Model (S2F) — Schaarste en Theoretische Prijs | BTCCO",
    description: "Interactieve simulator van het Stock-to-Flow (S2F) model van PlanB. Vergelijk de theoretische schaarsteprijs met de actuele spotkoers.",
    keywords: ["bitcoin stock to flow model","planb s2f calculator nederland","theoretische prijs schaarste bitcoin","stock to flow grafiek","wiskundig model bitcoin"],
  },
  "bitcoin-pensioen-fire-calculator": {
    title: "Bitcoin Pensioen Calculator — Financiële Onafhankelijkheid (FIRE) | BTCCO",
    description: "Plan je financiële onafhankelijkheid en vervroegd pensioen met Bitcoin. Simuleer veilige jaarlijkse opnamepercentages (Safe Withdrawal Rate).",
    keywords: ["bitcoin pensioen calculator","met pensioen met bitcoin","fire beweging crypto nederland","veilig opnamepercentage bitcoin","leven van bitcoin rendement"],
  },
  "crypto-winstdoel-calculator": {
    title: "Crypto Winstdoel Calculator — Getrapte Verkooporders (Take Profit) | BTCCO",
    description: "Stel getrapte winstdoelen in (Scale-Out Take Profit) en bereken je risico-rendementsverhouding voorafgaand aan elke transactie.",
    keywords: ["crypto winstdoel calculator","take profit berekenen crypto","getrapt winst nemen bitcoin","risico rendementsverhouding trading","verkoopstrategie crypto"],
  },
};
