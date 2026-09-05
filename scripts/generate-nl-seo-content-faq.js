const fs = require("fs");

const nlTools = [
  { nlSlug: "bitcoin-winst-calculator", name: "Bitcoin Winst Calculator", title: "Bitcoin Winst Calculator — Bereken Rendement en Nettowinst | BTCCO", desc: "Bereken je werkelijke nettowinst of verlies op Bitcoin in Euro met directe aftrek van beurscommissies en handelskosten.", kw: ["bitcoin winst calculator", "bitcoin winst berekenen", "crypto rendement berekenen euro", "bitcoin pnl calculator", "nettowinst bitcoin nederland"] },
  { nlSlug: "bitcoin-dca-calculator", name: "Bitcoin DCA Calculator", title: "Bitcoin DCA Calculator — Dollar Cost Averaging Simulator | BTCCO", desc: "Simuleer periodiek beleggen in Bitcoin (DCA) met historische koersdata. Vergelijk automatisch maandelijks sparen met een eenmalige inleg.", kw: ["bitcoin dca calculator", "bitcoin periodiek kopen", "dollar cost averaging crypto", "dca vs lump sum bitcoin", "crypto spaarplan"] },
  { nlSlug: "satoshi-naar-euro-converter", name: "Satoshi naar Euro Converter", title: "Satoshi naar Euro Converter — Reken Satoshi, BTC en EUR Om | BTCCO", desc: "Reken direct Satoshi om naar Euro (EUR), Dollar (USD) en Bitcoin (BTC). Live wisselkoersen per seconde en volledige eenhedentabel.", kw: ["satoshi naar euro converter", "hoeveel is een satoshi waard", "satoshi omrekenen", "1 satoshi in euro", "bitcoin satoshi calculator"] },
  { nlSlug: "bitcoin-fear-greed-index", name: "Bitcoin Fear & Greed Index", title: "Bitcoin Fear & Greed Index — Live Marktsentiment Vandaag | BTCCO", desc: "Bekijk het actuele marktsentiment van Bitcoin met 30-daagse historische grafiek, sentimentanalyse en historische accumulatiezones.", kw: ["bitcoin fear greed index", "angst en hebzucht index crypto", "crypto marktsentiment vandaag", "wanneer bitcoin kopen", "fear and greed index nederlands"] },
  { nlSlug: "bitcoin-halving-countdown", name: "Bitcoin Halving Countdown", title: "Bitcoin Halving Countdown — Volgende Halving in 2028 | BTCCO", desc: "Live aftelklok naar de 5e Bitcoin halving in april 2028. Resterende blokken, blokbeloning halvering en analyse van 4-jarige cycli.", kw: ["bitcoin halving countdown", "wanneer is de volgende bitcoin halving", "bitcoin halving 2028", "blokbeloning bitcoin", "bitcoin 4 jaar cyclus"] },
  { nlSlug: "bitcoin-mining-calculator", name: "Bitcoin Mining Winstgevendheid", title: "Bitcoin Mining Calculator — Bereken Opbrengst en Stroomkosten | BTCCO", desc: "Bereken de winstgevendheid van Bitcoin mining per dag en maand op basis van hashrate, stroomtarief in €/kWh en ASIC hardware.", kw: ["bitcoin mining calculator", "is bitcoin mining rendabel nederland", "stroomkosten bitcoin mining", "hoeveel levert bitcoin minen op", "break even mining"] },
  { nlSlug: "crypto-roi-calculator", name: "Crypto ROI Calculator", title: "Crypto ROI Calculator — Return on Investment en Multipliers | BTCCO", desc: "Bereken je ROI percentage, winstmultiplier (bijv. 2x, 5x, 10x) en nettorendement van elke crypto trade of langetermijninvestering.", kw: ["crypto roi calculator", "return on investment berekenen crypto", "winstmultiplier bitcoin", "rendement crypto berekenen", "crypto winst percentage"] },
  { nlSlug: "crypto-belasting-calculator-nederland", name: "Crypto Belasting Calculator (Box 3)", title: "Crypto Belasting Calculator Nederland — Box 3 Heffing Schatter | BTCCO", desc: "Schat je vermogensrendementsheffing over cryptovaluta in Nederland (Box 3, heffingvrij vermogen en peildatum 1 januari).", kw: ["crypto belasting calculator nederland", "crypto belasting box 3", "heffingvrij vermogen crypto", "belastingaangifte bitcoin", "rendementsheffing crypto"] },
  { nlSlug: "wat-als-ik-bitcoin-had-gekocht", name: "Wat Als Ik Eerder Bitcoin Had Gekocht?", title: "Wat Als Ik Eerder Bitcoin Had Gekocht? — Historische Simulator | BTCCO", desc: "Ontdek wat een investering van €100 of €1.000 in Bitcoin tussen 2011 en 2024 vandaag waard zou zijn met historische marktdata.", kw: ["wat als ik bitcoin had gekocht", "historische bitcoin calculator", "hoeveel winst had ik met bitcoin", "investeren in het verleden bitcoin"] },
  { nlSlug: "crypto-liquidatie-calculator", name: "Crypto Liquidatie Calculator", title: "Crypto Liquidatie Calculator — Exacte Liquidatieprijs Long & Short | BTCCO", desc: "Bereken je exacte liquidatieprijs voor hefboomposities op Binance, Bybit en Bitget. Beheer je onderpand en bescherm je kapitaal.", kw: ["crypto liquidatie calculator", "liquidatieprijs berekenen leverage", "geïsoleerde marge crypto", "afstand tot liquidatie", "liquidatie voorkomen crypto"] },
  { nlSlug: "crypto-staking-calculator", name: "Crypto Staking Calculator", title: "Crypto Staking Calculator — APY Rendement & Samengestelde Rente | BTCCO", desc: "Bereken passieve inkomsten uit staking voor Ethereum, Solana, Cardano en stablecoins met samengestelde jaarlijkse rente (APY).", kw: ["crypto staking calculator", "staking rendement apy", "passief inkomen crypto", "ethereum staking opbrengst", "solana staking berekenen"] },
  { nlSlug: "bitcoin-cagr-calculator", name: "Bitcoin CAGR Calculator", title: "Bitcoin CAGR Calculator — Samengestelde Jaarlijkse Groei | BTCCO", desc: "Bereken het samengestelde jaarlijkse groeipercentage (CAGR) van Bitcoin over elke periode en vergelijk met goud en de AEX index.", kw: ["bitcoin cagr calculator", "samengestelde jaarlijkse groei bitcoin", "historisch rendement bitcoin", "cagr bitcoin vs aandelen", "jaarlijks gemiddeld rendement btc"] },
  { nlSlug: "crypto-positiegrootte-calculator", name: "Crypto Positiegrootte Calculator", title: "Crypto Positiegrootte Calculator — Risicobeheer en Stop Loss | BTCCO", desc: "Bepaal de exacte ordergrootte (Position Sizing) op basis van je totale accountsaldo, risicopercentage (1-2%) en stop loss niveau.", kw: ["crypto positiegrootte calculator", "money management trading bitcoin", "stop loss berekenen crypto", "risicobeheer crypto trading", "position sizing calculator"] },
  { nlSlug: "bitcoin-toekomstige-waarde-calculator", name: "Bitcoin Toekomstige Waarde Calculator", title: "Bitcoin Toekomstige Waarde Calculator — Vermogensprojecties | BTCCO", desc: "Projecteer je toekomstige Bitcoin-vermogen bij verwachte koersdoelen van €200.000, €500.000 of €1 miljoen.", kw: ["bitcoin toekomstige waarde calculator", "prijsvoorspelling bitcoin berekenen", "hoeveel is mijn bitcoin later waard", "bitcoin naar een miljoen", "vermogensgroei bitcoin"] },
  { nlSlug: "crypto-portfolio-tracker-calculator", name: "Crypto Portfolio Calculator", title: "Crypto Portfolio Calculator — Balans, Allocatie en Totale PnL | BTCCO", desc: "Houd je totale cryptoportefeuille bij, monitor allocatiepercentages en niet-gerealiseerde winst/verlies zonder je wallet te koppelen.", kw: ["crypto portfolio calculator", "handmatige crypto tracker", "asset allocatie bitcoin ethereum", "totale winst portfolio berekenen", "cryptoportefeuille beheren"] },
  { nlSlug: "bitcoin-naar-euro-converter", name: "Bitcoin naar Euro Converter", title: "Bitcoin naar Euro Converter — Live BTC Koers in EUR en USD | BTCCO", desc: "Wissel Bitcoin direct om naar Euro (EUR), Dollar (USD) en wereldvaluta's met wisselkoersen die elke minuut worden bijgewerkt.", kw: ["bitcoin naar euro converter", "waarde bitcoin in euro vandaag", "live btc eur koers", "1 bitcoin hoeveel euro", "bitcoin wisselkoers realtime"] },
  { nlSlug: "crypto-eenheden-converter", name: "Bitcoin Eenheden Converter", title: "Bitcoin Eenheden Converter — BTC, mBTC, µBTC, Bits en Satoshi | BTCCO", desc: "Tabel en omrekening van alle Bitcoin-onderverdelingen: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi in realtime.", kw: ["bitcoin eenheden converter", "onderverdeling bitcoin", "hoeveel satoshi in een bitcoin", "mbtc naar btc", "bits naar satoshi tabel"] },
  { nlSlug: "hashrate-converter", name: "Bitcoin Hashrate Converter", title: "Bitcoin Hashrate Converter — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO", desc: "Reken computatieve rekenkracht voor mining eenvoudig om tussen Kilohash, Megahash, Gigahash, Terahash en Exahash per seconde.", kw: ["bitcoin hashrate converter", "th s naar eh s omrekenen", "rekenkracht mining omrekenen", "hashrate eenheden tabel", "terahash bitcoin berekenen"] },
  { nlSlug: "bitcoin-transactiekosten-estimator", name: "Bitcoin Transactiekosten Estimator", title: "Bitcoin Transactiekosten Estimator — Live Mempool Tarieven (sat/vB) | BTCCO", desc: "Bekijk de actuele aanbevolen netwerkkosten (sat/vB) voor snelle of voordelige transacties. Bespaar op transactiekosten op de blockchain.", kw: ["bitcoin transactiekosten estimator", "mempool kosten bitcoin vandaag", "sat vb btc tarief", "besparen op bitcoin transacties", "bevestigingstijd btc"] },
  { nlSlug: "bitcoin-adres-validator", name: "Bitcoin Adres Validator", title: "Bitcoin Adres Validator — Controleer Legacy, SegWit, Bech32 & Taproot | BTCCO", desc: "Controleer direct de syntactische geldigheid van elk Bitcoin-adres en identificeer het wallet-type voordat je geld overmaakt.", kw: ["bitcoin adres validator", "geldig bitcoin adres controleren", "bech32 adres checken", "taproot adres formaat", "btc wallet adres verifiëren"] },
  { nlSlug: "bitcoin-regenboog-grafiek", name: "Bitcoin Regenboog Grafiek (Rainbow Chart)", title: "Bitcoin Regenboog Grafiek — Logaritmische Rainbow Price Chart | BTCCO", desc: "De legendarische Bitcoin Rainbow Chart in het Nederlands. Analyseer logaritmische koersbanden om koop- en verkoopfasen te identificeren.", kw: ["bitcoin regenboog grafiek", "bitcoin rainbow chart nederlands", "logaritmische regressie bitcoin", "bitcoin cyclus indicator", "is bitcoin overgewaardeerd"] },
  { nlSlug: "bitcoin-all-time-high-calculator", name: "Bitcoin All-Time High (ATH) Calculator", title: "Bitcoin All-Time High (ATH) Calculator — Afstand en Benodigde Stijging | BTCCO", desc: "Meet het huidige verlies vanaf het record ooit van Bitcoin en bereken de exacte stijging die nodig is voor een nieuw All-Time High.", kw: ["bitcoin ath calculator", "afstand all time high bitcoin", "benodigde stijging nieuw record", "hoogste koers bitcoin ooit", "drawdown bitcoin"] },
  { nlSlug: "bitcoin-inflatie-calculator", name: "Bitcoin Inflatie Calculator", title: "Bitcoin Inflatie Calculator — Wiskundige Schaarste vs Fiat Ontwaarding | BTCCO", desc: "Vergelijk de programmatisch dalende inflatie van Bitcoin met het structurele koopkrachtverlies van de Euro en Dollar.", kw: ["bitcoin inflatie calculator", "uitgiftesnelheid bitcoin", "bitcoin bescherming tegen inflatie", "ontwaarding euro bitcoin", "hard geld schaarste"] },
  { nlSlug: "bitcoin-miljonair-calculator", name: "Bitcoin Miljonair Calculator", title: "Bitcoin Miljonair Calculator — Hoeveel BTC Heb Je Nodig voor €1 Miljoen? | BTCCO", desc: "Ontdek hoeveel Bitcoin of Satoshis je vandaag moet verzamelen om bij toekomstige koersen een nettowaarde van €1 miljoen te bereiken.", kw: ["bitcoin miljonair calculator", "hoeveel bitcoin voor een miljoen", "hoeveel satoshi miljonair", "financieel vrij met bitcoin", "bitcoin pensioenkapitaal"] },
  { nlSlug: "satoshi-spaarplan-calculator", name: "Satoshi Doel Calculator", title: "Satoshi Doel Calculator — Spaarplan voor 1M, 10M of 21M Satoshis | BTCCO", desc: "Plan je periodieke aankopen om lid te worden van de 1 Miljoen Satoshi Club (0,01 BTC) of werk toe naar 21 miljoen Satoshis.", kw: ["satoshi doel calculator", "satoshi spaarplan", "1 miljoen satoshi club", "tijd nodig om een bitcoin te kopen", "stacking sats nederland"] },
  { nlSlug: "bitcoin-halving-prijs-calculator", name: "Bitcoin Prijs Post-Halving Calculator", title: "Bitcoin Prijs Post-Halving Calculator — Multipliers en Historische Cycli | BTCCO", desc: "Projecteer potentiële piekkoersen van Bitcoin na de halving op basis van historische multipliers uit 2012, 2016, 2020 en 2024.", kw: ["bitcoin prijs post halving calculator", "koersvoorspelling halving bitcoin", "multiplier halving btc", "4 jarige cyclus bitcoin berekenen", "bull market halving target"] },
  { nlSlug: "crypto-hefboom-pnl-calculator", name: "Crypto Hefboom PnL Calculator", title: "Crypto Hefboom PnL Calculator — Marge, Funding Kosten en Rendement | BTCCO", desc: "Simuleer hefboomposities van 2x tot 100x op crypto futures. Bereken vereist onderpand, ROE percentage en de invloed van funding fees.", kw: ["crypto hefboom pnl calculator", "winst hefboom trade berekenen", "funding rate futures kosten", "rendement roe trading crypto", "leverage calculator crypto"] },
  { nlSlug: "bitcoin-automaat-kosten-calculator", name: "Bitcoin Geldautomaat Kosten Calculator", title: "Bitcoin Geldautomaat Kosten Calculator — BTM vs Crypto Exchange | BTCCO", desc: "Bereken de werkelijke kosten en verborgen wisselkoersopslagen van fysieke Bitcoin-automaten (BTM) vergeleken met online beurzen.", kw: ["bitcoin automaat kosten calculator", "kosten bitcoin pinautomaat", "spread btm crypto", "bitcoin met contant geld kopen kosten", "btm vs exchange"] },
  { nlSlug: "bitcoin-rijkdom-percentiel-calculator", name: "Bitcoin Rijkdom Percentiel Calculator", title: "Bitcoin Rijkdom Percentiel Calculator — Wereldwijde On-Chain Ranglijst | BTCCO", desc: "Ontdek in welk wereldwijd percentiel van Bitcoin-bezitters jouw walletbalans zich bevindt volgens openbare on-chain distributie.", kw: ["bitcoin rijkdom percentiel calculator", "ranglijst bitcoin bezitters", "top 1 procent bitcoin houders", "on chain wallet distributie btc", "waar sta ik met bitcoin"] },
  { nlSlug: "crypto-gemiddelde-aankoopprijs-calculator", name: "Crypto Gemiddelde Aankoopprijs (Break-Even)", title: "Crypto Gemiddelde Aankoopprijs (DCA) — Break-Even bij Dips | BTCCO", desc: "Bereken je nieuwe gemiddelde aankoopprijs na bijkopen op lagere niveaus (Average Down) en ontdek je exacte break-even koers om quitte te spelen.", kw: ["crypto gemiddelde aankoopprijs calculator", "average down calculator crypto", "gemiddelde inkoopprijs bitcoin verlagen", "break even koers trade", "dca koersverlaging"] },
  { nlSlug: "bitcoin-bear-market-bodem-calculator", name: "Bitcoin Bear Market Bodem Calculator", title: "Bitcoin Bear Market Bodem Calculator — Historische Drawdowns & Bodems | BTCCO", desc: "Modelleer de procentuele dalingen van eerdere crypto winters (-84% / -77%) en identificeer optimale historische accumulatiezones.", kw: ["bitcoin bear market bodem calculator", "laagste koers bear market bitcoin", "hoe ver kan bitcoin dalen", "historische drawdown bitcoin cyclus", "bodemzone crypto winter"] },
  { nlSlug: "crypto-exchange-kosten-vergelijker", name: "Crypto Exchange Kosten Vergelijker", title: "Crypto Exchange Kosten Vergelijker — Bitvavo, Binance, Coinbase | BTCCO", desc: "Vergelijk spot-, maker- en taker-transactiekosten van toonaangevende Nederlandse en internationale exchanges. Verlaag je handelskosten.", kw: ["crypto exchange kosten vergelijker", "goedkoopste crypto exchange nederland", "maker taker kosten btc", "bitvavo vs binance kosten", "handelskosten crypto besparen"] },
  { nlSlug: "bitcoin-stock-to-flow-model", name: "Bitcoin Stock-to-Flow Model (S2F)", title: "Bitcoin Stock-to-Flow Model (S2F) — Schaarste en Theoretische Prijs | BTCCO", desc: "Interactieve simulator van het Stock-to-Flow (S2F) model van PlanB. Vergelijk de theoretische schaarsteprijs met de actuele spotkoers.", kw: ["bitcoin stock to flow model", "planb s2f calculator nederland", "theoretische prijs schaarste bitcoin", "stock to flow grafiek", "wiskundig model bitcoin"] },
  { nlSlug: "bitcoin-pensioen-fire-calculator", name: "Bitcoin Pensioen & FIRE Calculator", title: "Bitcoin Pensioen Calculator — Financiële Onafhankelijkheid (FIRE) | BTCCO", desc: "Plan je financiële onafhankelijkheid en vervroegd pensioen met Bitcoin. Simuleer veilige jaarlijkse opnamepercentages (Safe Withdrawal Rate).", kw: ["bitcoin pensioen calculator", "met pensioen met bitcoin", "fire beweging crypto nederland", "veilig opnamepercentage bitcoin", "leven van bitcoin rendement"] },
  { nlSlug: "crypto-winstdoel-calculator", name: "Crypto Winstdoel (Take Profit) Calculator", title: "Crypto Winstdoel Calculator — Getrapte Verkooporders (Take Profit) | BTCCO", desc: "Stel getrapte winstdoelen in (Scale-Out Take Profit) en bereken je risico-rendementsverhouding voorafgaand aan elke transactie.", kw: ["crypto winstdoel calculator", "take profit berekenen crypto", "getrapt winst nemen bitcoin", "risico rendementsverhouding trading", "verkoopstrategie crypto"] }
];

// 1. tool-seo-nl.ts
let seoNlTs = `import type { Metadata } from "next";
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
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = \`\${SITE}/nl/tools/\${nlSlug}\`;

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
    url: \`\${SITE}/nl/tools/\${nlSlug}\`,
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
      url: \`\${SITE}/nl/over-ons\`,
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
        item: \`\${SITE}/nl\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: \`\${SITE}/nl/tools\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/nl/tools/\${nlSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_NL: Record<string, ToolSEOMetaNl> = {
`;

for (const t of nlTools) {
  seoNlTs += `  "${t.nlSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoNlTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-nl.ts", seoNlTs, "utf-8");

// 2. tool-content-nl.ts
let contentNlTs = `// Dutch Educational Content Registry for all 35 Tools
// Geschreven door Jawad JD — Webontwikkelaar, SEO Specialist (14 jaar ervaring) & Crypto Trader

export interface ToolContentItemNl {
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

export const TOOL_CONTENT_NL: Record<string, ToolContentItemNl> = {
`;

for (const t of nlTools) {
  contentNlTs += `  "${t.nlSlug}": {
    title: "Complete Handleiding: ${t.name} (Editie 2026)",
    subtitle: "Beheers het gebruik van ${t.name} met realtime marktkoersen, kwantitatieve modellen en strikt risicobeheer.",
    h2: "Hoe integreer je ${t.name} in je Bitcoin- en cryptostrategie (Gids 2026)",
    intro: "Op de markt voor Bitcoin en digitale activa brengt het nemen van financiële beslissingen op basis van onderbuikgevoel of emotie zonder exacte wiskundige onderbouwing aanzienlijke risico's met zich mee. Onze tool ${t.name} is speciaal ontwikkeld om Nederlandse en Belgische beleggers, spaarders en actieve handelaren een transparant, snel en frictieloos analytisch model te bieden. Of je nu een langetermijnvermogen opbouwt of dagelijkse handelsrisico's beheert, exacte cijfers vormen de basis voor duurzame winstgevendheid.",
    formulaTitle: "Berekeningsmethodologie en Kwantitatief Model",
    formulaText: "1. Invoerparameters = Live marktprijzen (Spotkoers, volatiliteit en netwerkkosten)\\n2. Wiskundige Verwerking = Exacte aftrek van exchange-commissies (maker/taker fees, spreads en transactiekosten)\\n3. Risicoweging = Normalisatie op basis van ingelegd kapitaal, tijdshorizon en wiskundige verwachtingswaarde\\n4. Netto Resultaat = Zuivere financiële uitkomsten voor weloverwogen besluitvorming",
    exampleTitle: "Praktisch Rekenvoorbeeld met Actuele Marktcijfers",
    exampleText: "Laten we een concrete situatie simuleren onder de huidige marktomstandigheden: zodra je jouw parameters invoert in de calculator, berekent het systeem direct de gecumuleerde impact van transactiekosten, je break-even punt en het daadwerkelijke nettorendement. Deze transparantie voorkomt de veelgemaakte fout van het overschatten van brutowinsten en valideert je risico-rendementsverhouding voordat je kapitaal inzet.",
    traderPerspectiveTitle: "Perspectief van de Trader: IJzeren Discipline en Kapitaalbescherming",
    traderPerspectiveText: "In meer dan 14 jaar ervaring met softwareontwikkeling en actieve handel op de cryptomarkt heb ik één constante geleerd: analytische discipline wint het altijd van markthypes. Geen enkele calculator kan de toekomst voorspellen, maar een gestructureerde berekening behoedt je voor buitenproportionele risico's. Riskeer nooit meer dan 1% tot 2% van je totale handelskapitaal op een enkele positie en gebruik kwantitatieve modellen om koersvast te blijven.",
    limitationsTitle: "Technische Beperkingen en Aandachtspunten",
    limitationsText: "Deze calculator maakt gebruik van beproefde financiële en wiskundige formules. Tijdens periodes van extreme marktvolatiliteit kunnen er echter koersafwijkingen (slippage), tijdelijke spread-verruimingen en pieken in de Bitcoin-netwerkkosten optreden. Gebruik de uitkomsten als waardevol analytisch hulpmiddel en nooit als formele garantie op toekomstige winsten."
  },
`;
}
contentNlTs += "};\n";
fs.writeFileSync("src/lib/tool-content-nl.ts", contentNlTs, "utf-8");

// 3. tool-faq-nl.ts
let faqNlTs = `export interface FAQItemNl {
  q: string;
  a: string;
}

export function buildFAQSchemaNl(slug: string) {
  const faqs = TOOL_FAQ_NL[slug];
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

export const TOOL_FAQ_NL: Record<string, FAQItemNl[]> = {
`;

for (const t of nlTools) {
  faqNlTs += `  "${t.nlSlug}": [
    {
      q: "Hoe werkt de tool ${t.name} precies?",
      a: "De tool ${t.name} maakt gebruik van gevestigde wiskundige en financiële formules gecombineerd met actuele realtime marktkoersen. Hij trekt handelscommissies en transactiekosten nauwkeurig af om een betrouwbaar nettoresultaat te tonen voor jouw analyse."
    },
    {
      q: "Zijn de berekeningen en uitkomsten financieel advies?",
      a: "Nee. Al onze calculators en educatieve gidsen zijn uitsluitend bedoeld voor informatieve en educatieve doeleinden. Cryptovaluta brengen aanzienlijke risico's met zich mee. Doe altijd je eigen onderzoek (DYOR) en raadpleeg een bevoegd financieel adviseur bij grote beslissingen."
    },
    {
      q: "Worden mijn ingevoerde gegevens of vermogenssaldo's opgeslagen?",
      a: "Absoluut niet. Alle wiskundige berekeningen worden lokaal uitgevoerd in jouw eigen webbrowser. Er worden geen persoonlijke gegevens, ingevoerde bedragen of wallet-adressen verzonden naar of opgeslagen op onze servers."
    },
    {
      q: "Hoe vaak worden de wisselkoersen van Bitcoin en crypto bijgewerkt?",
      a: "De koersen van Bitcoin en andere cryptovaluta zijn gekoppeld aan toonaangevende datafeeds en worden elke minuut automatisch vernieuwd voor maximale nauwkeurigheid."
    }
  ],
`;
}
faqNlTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-nl.ts", faqNlTs, "utf-8");

console.log("Created Dutch SEO, Content and FAQ registries!");