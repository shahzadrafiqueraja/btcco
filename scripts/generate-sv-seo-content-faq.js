const fs = require("fs");

const svTools = [
  { svSlug: "bitcoin-vinst-kalkylator", name: "Bitcoin Vinst Kalkylator", title: "Bitcoin Vinst Kalkylator — Beräkna Nettovinst & PnL | BTCCO", desc: "Beräkna din nettovinst eller förlust (PnL) på Bitcoin i Svenska kronor (SEK) och USD med avdrag för handelsavgifter.", kw: ["bitcoin vinst kalkylator", "berakna krypto vinst", "bitcoin pnl kalkylator", "hur mycket vinst pa bitcoin", "nettoavkastning btc"] },
  { svSlug: "bitcoin-dca-kalkylator", name: "Bitcoin DCA Kalkylator", title: "Bitcoin DCA Kalkylator — Simulera Månadssparande i BTC | BTCCO", desc: "Simulera regelbundet sparande (Dollar Cost Averaging - DCA) i Bitcoin med historiska kurser. Jämför med engångsköp.", kw: ["bitcoin dca kalkylator", "manadsspara i bitcoin", "dca krypto sverige", "dca vs lump sum btc", "regelbundet sparande bitcoin"] },
  { svSlug: "satoshi-sek-omvandlare", name: "Satoshi till SEK Omvandlare", title: "Satoshi till SEK Omvandlare — Live Satoshi, Bitcoin & Kronor | BTCCO", desc: "Växla Satoshi till Svenska kronor (SEK), USD och Bitcoin (BTC) med realtidskurser. Komplett enhetstabell och räknare.", kw: ["satoshi till sek omvandlare", "vad ar 1 satoshi i sek", "satoshi till kronor", "satoshi varde idag", "hur manga satoshi pa en bitcoin"] },
  { svSlug: "bitcoin-fear-greed-index", name: "Bitcoin Fear & Greed Index", title: "Bitcoin Fear & Greed Index — Sentiment och Marknadspsykologi | BTCCO", desc: "Se dagens Fear & Greed Index för kryptomarknaden. 30-dagars historik, indikatoranalys och historiska köpzoner.", kw: ["bitcoin fear and greed index svenska", "krypto marknadssentiment idag", "radsla och girighet index btc", "nar kopa bitcoin", "krypto sentiment"] },
  { svSlug: "bitcoin-halvering-nedrakning", name: "Bitcoin Halvering Nedräkning", title: "Bitcoin Halvering Nedräkning — Nästa Halving 2028 | BTCCO", desc: "Följ nedräkningen till Bitcoins 5:e blockhalvering år 2028 med realtidsdata från blockkedjan. Minskad blockbelöning och 4-årscykel.", kw: ["bitcoin halvering nedrakning", "nar ar nasta bitcoin halving", "bitcoin halvering 2028 datum", "blockbeloning btc", "4 arscykel bitcoin"] },
  { svSlug: "bitcoin-mining-lonsamhet-kalkylator", name: "Bitcoin Mining Lönsamhet Kalkylator", title: "Bitcoin Mining Lönsamhet Kalkylator — Elpris och ASIC | BTCCO", desc: "Beräkna daglig och månatlig nettovinst från ASIC-mining baserat på hashrate och svensk elkostnad (kr/kWh).", kw: ["bitcoin mining lonsamhet kalkylator", "ar bitcoin mining lonsamt i sverige", "mining elkostnad btc", "asic mining intakt kalkylator", "krypto mining sverige"] },
  { svSlug: "krypto-roi-kalkylator", name: "Krypto ROI Kalkylator", title: "Krypto ROI Kalkylator — Avkastning och Vinstmultipel | BTCCO", desc: "Beräkna din avkastning på investeringen (ROI), vinstmultipel (t.ex. 2x, 5x, 10x) och nettovinst efter handelsavgifter.", kw: ["krypto roi kalkylator", "avkastning krypto berakning", "bitcoin vinstmultipel", "krypto procentuell vinst", "investeringsavkastning krypto"] },
  { svSlug: "krypto-skatt-kalkylator-sverige", name: "Krypto Skatt Kalkylator (Sverige)", title: "Krypto Skatt Kalkylator Sverige — Skatteverket & K4 Deklaration | BTCCO", desc: "Beräkna din kapitalvinstskatt för kryptovalutor enligt Skatteverkets 30 % regler och genomsnittsmetoden.", kw: ["krypto skatt kalkylator sverige", "skatteverket krypto skatt", "deklarera bitcoin k4", "skatt pa kryptovaluta berakning", "genomsnittsmetoden krypto"] },
  { svSlug: "om-jag-hade-kopt-bitcoin", name: "Om Jag Hade Köpt Bitcoin Då?", title: "Om Jag Hade Köpt Bitcoin Då? — Historisk Avkastning | BTCCO", desc: "Se hur mycket 1 000 kr eller 10 000 kr investerat i Bitcoin mellan 2011 och 2024 skulle vara värt idag.", kw: ["om jag hade kopt bitcoin", "vad hade bitcoin varit vart idag", "historisk kursutveckling bitcoin", "1000 kr i bitcoin 2015", "bitcoin tidsmaskin"] },
  { svSlug: "krypto-likvidering-kalkylator", name: "Krypto Likvideringspris Kalkylator", title: "Krypto Likvidering Kalkylator — Hävstång Long & Short | BTCCO", desc: "Hitta ditt exakta likvideringspris för hävstångspositioner på termins- och derivatbörser som Binance och Bybit.", kw: ["krypto likvidering kalkylator", "likvideringspris futures btc", "isolerad marginal berakning", "undvik likvidering krypto", "havstang handel likvidering"] },
  { svSlug: "krypto-staking-avkastning-kalkylator", name: "Krypto Staking Kalkylator", title: "Krypto Staking Kalkylator — Passiv Inkomst & APY Ränta | BTCCO", desc: "Beräkna passiv inkomst och sammansatt ränta (APY) för staking av Ethereum, Solana och andra PoS-kryptovalutor.", kw: ["krypto staking kalkylator", "staking avkastning apy", "passiv inkomst krypto", "ethereum staking ranta", "solana staking kalkylator"] },
  { svSlug: "bitcoin-cagr-kalkylator", name: "Bitcoin CAGR Kalkylator", title: "Bitcoin CAGR Kalkylator — Årlig Sammansatt Tillväxt | BTCCO", desc: "Beräkna Bitcoins årliga sammansatta tillväxttakt (CAGR) och jämför direkt med OMXS30, S&P 500 och guld.", kw: ["bitcoin cagr kalkylator", "sammansatt arlig tillvaxt btc", "bitcoin historisk arlig avkastning", "bitcoin vs omxs30", "cagr kalkylator krypto"] },
  { svSlug: "krypto-positionsstorlek-kalkylator", name: "Krypto Positionsstorlek Kalkylator", title: "Krypto Positionsstorlek Kalkylator — Riskhantering & Stop Loss | BTCCO", desc: "Beräkna optimal positionsstorlek baserat på kontosaldo, 1-2 % riskhantering och stop-loss-avstånd.", kw: ["krypto positionsstorlek kalkylator", "riskhantering trading krypto", "stop loss avstand kalkylator", "position sizing bitcoin", "hur stor position krypto"] },
  { svSlug: "bitcoin-framtida-varde-kalkylator", name: "Bitcoin Framtida Värde Kalkylator", title: "Bitcoin Framtida Värde Kalkylator — Portföljprognos | BTCCO", desc: "Beräkna framtida portföljvärde vid olika kursmål för Bitcoin: 200k $, 500k $ eller 1 miljon dollar.", kw: ["bitcoin framtida varde kalkylator", "kursmal bitcoin prognos", "om bitcoin nar 1 miljon dollar", "portfoljvarde btc framtid", "framtida kurs bitcoin"] },
  { svSlug: "krypto-portfolj-kalkylator", name: "Krypto Portfölj Kalkylator", title: "Krypto Portfölj Kalkylator — Tillgångar, Fördelning & PnL | BTCCO", desc: "Spåra din kryptoportfölj manuellt utan att koppla din plånbok: totalvärde, procentuell fördelning och orealiserad vinst.", kw: ["krypto portfolj kalkylator", "spara krypto portfolj manuellt", "tillgangsfordelning bitcoin ethereum", "krypto portfolj vinst forlust", "portfoljhanterare krypto"] },
  { svSlug: "bitcoin-sek-valutaomvandlare", name: "Bitcoin SEK Valutaomvandlare", title: "Bitcoin SEK Valutaomvandlare — Live BTC/SEK Kurs | BTCCO", desc: "Växla Bitcoin till Svenska kronor (SEK), USD och EUR med realtidskurser direkt från kryptobörserna.", kw: ["bitcoin sek valutaomvandlare", "1 bitcoin i sek", "btc sek live kurs", "bitcoin pris svenska kronor", "kopa bitcoin kurs sek"] },
  { svSlug: "bitcoin-enhetsomvandlare", name: "Bitcoin Enhetsomvandlare", title: "Bitcoin Enhetsomvandlare — BTC, mBTC, Bits & Satoshi | BTCCO", desc: "Omvandla snabbt mellan alla Bitcoin-valörer: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi.", kw: ["bitcoin enhetsomvandlare", "bitcoin enheter tabell", "hur manga satoshi i en bitcoin", "mbtc btc omvandlare", "bits till satoshi"] },
  { svSlug: "hashrate-omvandlare", name: "Hashrate Omvandlare", title: "Hashrate Omvandlare — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO", desc: "Konvertera beräkningskraft för mining mellan Kilohash, Megahash, Gigahash, Terahash och Exahash.", kw: ["hashrate omvandlare", "th s till eh s", "mining berakningskraft enheter", "hashrate kalkylator btc", "terahash omvandling"] },
  { svSlug: "bitcoin-transaktionsavgift-kalkylator", name: "Bitcoin Transaktionsavgift Kalkylator", title: "Bitcoin Transaktionsavgift Kalkylator — Live Mempool sat/vB | BTCCO", desc: "Se rekommenderade nätverksavgifter i sat/vB från mempoolen för snabba, normala eller billiga överföringar.", kw: ["bitcoin transaktionsavgift kalkylator", "live mempool avgift btc", "sat vb avgift bitcoin", "hur mycket kostar en bitcoin transaktion", "natverksavgift btc"] },
  { svSlug: "bitcoin-adress-validerare", name: "Bitcoin Adress Validerare", title: "Bitcoin Adress Validerare — Legacy, SegWit, Bech32 & Taproot | BTCCO", desc: "Validera format och kontrollsumma för Bitcoin-adresser innan du genomför en överföring för att undvika förlust.", kw: ["bitcoin adress validerare", "ar bitcoin adressen giltig", "kontrollera bech32 adress", "taproot adress format validering", "felaktig btc adress kontroll"] },
  { svSlug: "bitcoin-regnbagsdiagram", name: "Bitcoin Regnbågsdiagram (Rainbow Chart)", title: "Bitcoin Regnbågsdiagram — Logaritmisk Värdering | BTCCO", desc: "Det klassiska logaritmiska regnbågsdiagrammet för Bitcoin på svenska. Se ackumuleringszoner och toppvärderingar.", kw: ["bitcoin regnbagsdiagram", "bitcoin rainbow chart svenska", "logaritmisk regressionskurva btc", "ar bitcoin billigt nu", "marknadscykel diagram btc"] },
  { svSlug: "bitcoin-ath-rekord-kalkylator", name: "Bitcoin ATH Rekord Kalkylator", title: "Bitcoin ATH Rekord Kalkylator — Avstånd till All-Time High | BTCCO", desc: "Beräkna procentuell nedgång från all-time-high och nödvändig uppgång för att nå ett nytt kursrekord.", kw: ["bitcoin ath rekord kalkylator", "hur langt kvar till all time high btc", "ath pris bitcoin", "drawdown kalkylator bitcoin", "nytt rekord bitcoin"] },
  { svSlug: "bitcoin-inflation-kalkylator", name: "Bitcoin Inflation Kalkylator", title: "Bitcoin Inflation Kalkylator — Hård Valuta vs Fiat | BTCCO", desc: "Jämför Bitcoins matematiskt programmerade utbudsminskning med fiatvalutors köpkraftsförlust över tid.", kw: ["bitcoin inflation kalkylator", "bitcoins utbudsinflation", "skydda mot inflation med bitcoin", "svenska kronans varde btc", "hard valuta matematisk brist"] },
  { svSlug: "bitcoin-miljonar-kalkylator", name: "Bitcoin Miljonär Kalkylator", title: "Bitcoin Miljonär Kalkylator — Hur Mycket BTC Krävs? | BTCCO", desc: "Räkna ut hur mycket Bitcoin du behöver äga för att nå 1 miljon kronor eller 1 miljon dollar i framtiden.", kw: ["bitcoin miljonar kalkylator", "hur manga bitcoin for att bli miljonar", "bli rik pa krypto", "ekonomiskt oberoende med bitcoin", "miljonar i sek btc"] },
  { svSlug: "satoshi-sparmal-kalkylator", name: "Satoshi Sparmål Kalkylator", title: "Satoshi Sparmål Kalkylator — 1M Sats Sparplan | BTCCO", desc: "Skapa en sparplan för att gå med i 1 Miljon Satoshi-klubben (0,01 BTC) eller nå målet om 21 miljoner satoshis.", kw: ["satoshi sparmal kalkylator", "satoshi sparplan", "1 miljon satoshi klubben", "stacking sats sverige", "spara i satoshis"] },
  { svSlug: "bitcoin-halvering-pris-kalkylator", name: "Bitcoin Halvering Pris Kalkylator", title: "Bitcoin Halvering Pris Kalkylator — Historiska Multiplar | BTCCO", desc: "Modellera framtida cykeltoppar baserat på historiska prismultiplar från halveringarna 2012, 2016, 2020 och 2024.", kw: ["bitcoin halvering pris kalkylator", "hur paverkar halveringen priset", "halvering prismultipel btc", "cykeltopp prognos btc", "halvering btc effekt"] },
  { svSlug: "krypto-havstang-pnl-kalkylator", name: "Krypto Hävstång & PnL Kalkylator", title: "Krypto Hävstång & PnL Kalkylator — Säkerhetskrav, ROE & Ränta | BTCCO", desc: "Simulera hävstångshandel från 2x till 100x med marginalkrav, ROE-procent och finansieringsränta (funding rate).", kw: ["krypto havstang pnl kalkylator", "terminskontrakt vinst kalkylator", "funding rate kostnad", "roe procent trading", "futures havstang krypto"] },
  { svSlug: "bitcoin-bankomat-avgift-kalkylator", name: "Bitcoin Bankomat Avgift Kalkylator", title: "Bitcoin Bankomat Avgift Kalkylator — BTM vs Krypto Börs | BTCCO", desc: "Beräkna verkliga avgifter och spread vid kontantköp av Bitcoin via fysiska krypto-bankomater (BTM).", kw: ["bitcoin bankomat avgift kalkylator", "krypto bankomat avgifter sverige", "fysisk bitcoin atm spread", "kopa btc med kontanter kostnad", "btm vs bors"] },
  { svSlug: "bitcoin-formogenhet-percentil-kalkylator", name: "Bitcoin Förmögenhet Percentil Kalkylator", title: "Bitcoin Förmögenhet Percentil Kalkylator — On-Chain Data | BTCCO", desc: "Se vilken global förmögenhetspercentil din plånbok tillhör baserat på on-chain data och distribution.", kw: ["bitcoin formogenhet percentil kalkylator", "hur rik ar du i bitcoin", "topp 1 procent bitcoin agare", "on chain btc planboksfordelning", "krypto formogenhetsfordelning"] },
  { svSlug: "krypto-snitta-ner-kalkylator", name: "Krypto Snitta Ner (Average Down) Kalkylator", title: "Krypto Snitta Ner Kalkylator — Nytt Genomsnittspris & Break-Even | BTCCO", desc: "Beräkna ditt nya genomsnittliga inköpspris och break-even-kurs när du köper mer krypto vid kursfall.", kw: ["krypto snitta ner kalkylator", "average down kalkylator krypto", "genomsnittligt inkopspris btc", "break even kurs trading", "kopa i dippen kalkylator"] },
  { svSlug: "bitcoin-bjornmarknad-botten-kalkylator", name: "Bitcoin Björnmarknad Botten Kalkylator", title: "Bitcoin Björnmarknad Botten Kalkylator — Historiska Fall | BTCCO", desc: "Analysera tidigare björnmarknaders kursfall på -84 % och -77 % för att identifiera historiska bottenzoner.", kw: ["bitcoin bjornmarknad botten kalkylator", "hur lagt kan bitcoin falla", "historisk drawdown btc", "krypto vinter bottenniva", "bjornmarknad kopzon"] },
  { svSlug: "krypto-bors-avgift-jamforelse", name: "Krypto Börs Avgift Jämförelse", title: "Krypto Börs Avgift Jämförelse — Maker, Taker & Spread | BTCCO", desc: "Jämför handelsavgifter, maker- och taker-spreads mellan ledande kryptobörser för att spara pengar på dina trades.", kw: ["krypto bors avgift jamforelse", "billigaste kryptoborsen sverige", "maker taker avgift btc", "handelsavgifter krypto jamfor", "lagst courtage bitcoin"] },
  { svSlug: "bitcoin-stock-to-flow-modell", name: "Bitcoin Stock-to-Flow Modell (S2F)", title: "Bitcoin Stock-to-Flow Modell (S2F) — Bristkvot & Teoretiskt Värde | BTCCO", desc: "Jämför Bitcoins teoretiska värde baserat på PlanB:s berömda S2F-modell med det faktiska spotpriset.", kw: ["bitcoin stock to flow modell", "planb s2f kalkylator svenska", "bristkvot vardering btc", "stock to flow graf btc", "teoretisk kurs bitcoin"] },
  { svSlug: "bitcoin-pension-fire-kalkylator", name: "Bitcoin Pension & FIRE Kalkylator", title: "Bitcoin Pension & FIRE Kalkylator — Ekonomisk Frihet | BTCCO", desc: "Planera din ekonomiska frihet och tidiga pensionering (FIRE) med Bitcoin baserat på säker uttagsränta (SWR).", kw: ["bitcoin pension fire kalkylator", "pensionera sig med bitcoin", "fire rorelsen krypto sverige", "saker uttagsranta bitcoin", "leva pa kryptoavkastning"] },
  { svSlug: "krypto-vinstmal-take-profit-kalkylator", name: "Krypto Vinstmål (Take Profit) Kalkylator", title: "Krypto Vinstmål Kalkylator — Stegvis Vinsthemtagning (Take Profit) | BTCCO", desc: "Planera stegvis vinsthemtagning (Scale-Out Take Profit) och risk/reward-förhållande professionellt inför varje trade.", kw: ["krypto vinstmal take profit kalkylator", "stegvis vinsthemtagning krypto", "risk reward ratio trading", "nar salja bitcoin", "take profit strategi"] }
];

// 1. tool-seo-sv.ts
let seoSvTs = `import type { Metadata } from "next";
import { getMappingBySvSlug } from "@/lib/slug-map";

export type ToolSEOMetaSv = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataSv(svSlug: string, meta: ToolSEOMetaSv): Metadata {
  const mapping = getMappingBySvSlug(svSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;
  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;
  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;
  const svUrl = \`\${SITE}/sv/verktyg/\${svSlug}\`;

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
      canonical: svUrl,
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
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: svUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "sv_SE",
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

export function buildWebAppSchemaSv(svSlug: string, meta: ToolSEOMetaSv) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/sv/verktyg/\${svSlug}\`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "SEK",
    },
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: \`\${SITE}/sv/om-oss\`,
      jobTitle: "Webbutvecklare & Kryptotrader",
    },
  };
}

export function buildBreadcrumbSchemaSv(svSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Hem",
        item: \`\${SITE}/sv\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Verktyg",
        item: \`\${SITE}/sv/verktyg\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/sv/verktyg/\${svSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_SV: Record<string, ToolSEOMetaSv> = {
`;

for (const t of svTools) {
  seoSvTs += `  "${t.svSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoSvTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-sv.ts", seoSvTs, "utf-8");

// 2. tool-content-sv.ts
let contentSvTs = `// Swedish Educational Content Registry for all 35 Tools
// Författad av: Jawad JD — Webbutvecklare, SEO-specialist (14 års erfarenhet) & Aktiv Kryptotrader

export interface ToolContentItemSv {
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

export const TOOL_CONTENT_SV: Record<string, ToolContentItemSv> = {
`;

for (const t of svTools) {
  contentSvTs += `  "${t.svSlug}": {
    title: "Komplett Guide: ${t.name} (2026)",
    subtitle: "Bemästra ${t.name} med realtidsdata, kvantitativa modeller och disciplinerad riskhantering.",
    h2: "Hur du Använder ${t.name} för Maximal Precision i Dina Bitcoin- och Kryptoinvesteringar (2026)",
    intro: "Att fatta ekonomiska beslut i den volatila kryptomarknaden baserat på magkänsla eller överdrivna rubriker leder ofta till onödiga förluster. Verktyget ${t.name} har utvecklats specifikt för att ge svenska investerare, långsiktiga sparare och aktiva handlare fullständig matematisk transparens. Oavsett om du bygger en långsiktig pensionsreserv eller hanterar kortsiktiga derivatpositioner är strikt sifferbaserad analys grunden för uthållig framgång.",
    formulaTitle: "Beräkningsmodell och Kvantitativ Formel",
    formulaText: "1. Indataparametrar = Aktuella realtidskurser (Spotkurs, volatilitet och nätverksavgifter)\\n2. Avdragsberäkning = Börsavdrag (Maker/Taker-courtage och växlingsspread)\\n3. Riskviktning = Portföljallokering, tidshorisont och förväntat matematiskt värde\\n4. Nettoresultat = Exakta finansiella beslutsunderlag",
    exampleTitle: "Praktiskt Exempel under Verkliga Marknadsvillkor",
    exampleText: "Låt oss betrakta ett konkret scenario: så snart du anger dina siffror i kalkylatorn beräknar systemet automatiskt hur avgifter påverkar din slutliga avkastning, identifierar din exakta break-even-kurs och visar din reella nettovinst. Detta eliminerar illusionen av bruttovinster och säkerställer att du känner till din verkliga risk/reward innan du investerar kapital.",
    traderPerspectiveTitle: "Traderinsikt: Disciplin, Kapitalbevarande och Riskkontroll",
    traderPerspectiveText: "Under mer än 14 år inom mjukvaruutveckling och aktiv handel på kryptomarknaden är min viktigaste lärdom denna: Matematisk precision slår alltid marknadens brus. Inget verktyg kan förutspå framtiden med 100 % säkerhet, men en sund modell skyddar dig mot impulsiva misstag. Riskera aldrig mer än 1-2 % av ditt totala kapital i en enskild trade och fatta alltid dina investeringsbeslut baserat på verifierbara data.",
    limitationsTitle: "Tekniska Begränsningar och Viktiga Förbehåll",
    limitationsText: "Detta verktyg bygger på erkända finansiella formler och realtidsdata från ledande handelsplatser. Vid kraftiga marknadsrörelser kan dock slippage, spreadvidgningar och tillfälliga avgiftstoppar i nätverket uppstå. Använd resultaten som en analytisk guide och inte som en absolut vinstgaranti."
  },
`;
}
contentSvTs += "};\n";
fs.writeFileSync("src/lib/tool-content-sv.ts", contentSvTs, "utf-8");

// 3. tool-faq-sv.ts
let faqSvTs = `export interface FAQItemSv {
  q: string;
  a: string;
}

export function buildFAQSchemaSv(slug: string) {
  const faqs = TOOL_FAQ_SV[slug];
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

export const TOOL_FAQ_SV: Record<string, FAQItemSv[]> = {
`;

for (const t of svTools) {
  faqSvTs += `  "${t.svSlug}": [
    {
      q: "Hur fungerar verktyget ${t.name}?",
      a: "${t.name} bygger på beprövade finansiella beräkningsmodeller kopplade till realtidsdata. Verktyget tar full hänsyn till handelsavgifter, spread och transaktionskostnader för att presentera ett tillförlitligt nettoresultat."
    },
    {
      q: "Utgör beräkningarna finansiell rådgivning?",
      a: "Nej. Alla verktyg och guider på BTCCO är enbart avsedda för utbildnings- och informationssyfte. Kryptomarknaden är förenad med hög risk. Gör alltid din egen analys (DYOR) innan du investerar pengar."
    },
    {
      q: "Sparar ni mina angivna belopp eller portföljdata?",
      a: "Nej. Samtliga matematiska beräkningar sker lokalt i din egen webbläsare (Client-Side). Inga inmatade summor, portföljvärden eller transaktionsuppgifter skickas till eller sparas på våra servrar."
    },
    {
      q: "Hur ofta uppdateras kurser och marknadsdata?",
      a: "Växelkurser för Bitcoin och övriga kryptovalutor hämtas från globala API:er och uppdateras automatiskt varje minut för att garantera aktuell data."
    }
  ],
`;
}
faqSvTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-sv.ts", faqSvTs, "utf-8");

console.log("Created Swedish SEO, Content and FAQ registries!");