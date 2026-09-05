import type { Metadata } from "next";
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;
  const trUrl = mapping ? `${SITE}/tr/araclar/${mapping.trSlug}` : `${SITE}/tr/araclar`;
  const svUrl = `${SITE}/sv/verktyg/${svSlug}`;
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
    url: `${SITE}/sv/verktyg/${svSlug}`,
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
      url: `${SITE}/sv/om-oss`,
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
        item: `${SITE}/sv`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Verktyg",
        item: `${SITE}/sv/verktyg`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/sv/verktyg/${svSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_SV: Record<string, ToolSEOMetaSv> = {
  "bitcoin-vinst-kalkylator": {
    title: "Bitcoin Vinst Kalkylator — Beräkna Nettovinst & PnL | BTCCO",
    description: "Beräkna din nettovinst eller förlust (PnL) på Bitcoin i Svenska kronor (SEK) och USD med avdrag för handelsavgifter.",
    keywords: ["bitcoin vinst kalkylator","berakna krypto vinst","bitcoin pnl kalkylator","hur mycket vinst pa bitcoin","nettoavkastning btc"],
  },
  "bitcoin-dca-kalkylator": {
    title: "Bitcoin DCA Kalkylator — Simulera Månadssparande i BTC | BTCCO",
    description: "Simulera regelbundet sparande (Dollar Cost Averaging - DCA) i Bitcoin med historiska kurser. Jämför med engångsköp.",
    keywords: ["bitcoin dca kalkylator","manadsspara i bitcoin","dca krypto sverige","dca vs lump sum btc","regelbundet sparande bitcoin"],
  },
  "satoshi-sek-omvandlare": {
    title: "Satoshi till SEK Omvandlare — Live Satoshi, Bitcoin & Kronor | BTCCO",
    description: "Växla Satoshi till Svenska kronor (SEK), USD och Bitcoin (BTC) med realtidskurser. Komplett enhetstabell och räknare.",
    keywords: ["satoshi till sek omvandlare","vad ar 1 satoshi i sek","satoshi till kronor","satoshi varde idag","hur manga satoshi pa en bitcoin"],
  },
  "bitcoin-fear-greed-index": {
    title: "Bitcoin Fear & Greed Index — Sentiment och Marknadspsykologi | BTCCO",
    description: "Se dagens Fear & Greed Index för kryptomarknaden. 30-dagars historik, indikatoranalys och historiska köpzoner.",
    keywords: ["bitcoin fear and greed index svenska","krypto marknadssentiment idag","radsla och girighet index btc","nar kopa bitcoin","krypto sentiment"],
  },
  "bitcoin-halvering-nedrakning": {
    title: "Bitcoin Halvering Nedräkning — Nästa Halving 2028 | BTCCO",
    description: "Följ nedräkningen till Bitcoins 5:e blockhalvering år 2028 med realtidsdata från blockkedjan. Minskad blockbelöning och 4-årscykel.",
    keywords: ["bitcoin halvering nedrakning","nar ar nasta bitcoin halving","bitcoin halvering 2028 datum","blockbeloning btc","4 arscykel bitcoin"],
  },
  "bitcoin-mining-lonsamhet-kalkylator": {
    title: "Bitcoin Mining Lönsamhet Kalkylator — Elpris och ASIC | BTCCO",
    description: "Beräkna daglig och månatlig nettovinst från ASIC-mining baserat på hashrate och svensk elkostnad (kr/kWh).",
    keywords: ["bitcoin mining lonsamhet kalkylator","ar bitcoin mining lonsamt i sverige","mining elkostnad btc","asic mining intakt kalkylator","krypto mining sverige"],
  },
  "krypto-roi-kalkylator": {
    title: "Krypto ROI Kalkylator — Avkastning och Vinstmultipel | BTCCO",
    description: "Beräkna din avkastning på investeringen (ROI), vinstmultipel (t.ex. 2x, 5x, 10x) och nettovinst efter handelsavgifter.",
    keywords: ["krypto roi kalkylator","avkastning krypto berakning","bitcoin vinstmultipel","krypto procentuell vinst","investeringsavkastning krypto"],
  },
  "krypto-skatt-kalkylator-sverige": {
    title: "Krypto Skatt Kalkylator Sverige — Skatteverket & K4 Deklaration | BTCCO",
    description: "Beräkna din kapitalvinstskatt för kryptovalutor enligt Skatteverkets 30 % regler och genomsnittsmetoden.",
    keywords: ["krypto skatt kalkylator sverige","skatteverket krypto skatt","deklarera bitcoin k4","skatt pa kryptovaluta berakning","genomsnittsmetoden krypto"],
  },
  "om-jag-hade-kopt-bitcoin": {
    title: "Om Jag Hade Köpt Bitcoin Då? — Historisk Avkastning | BTCCO",
    description: "Se hur mycket 1 000 kr eller 10 000 kr investerat i Bitcoin mellan 2011 och 2024 skulle vara värt idag.",
    keywords: ["om jag hade kopt bitcoin","vad hade bitcoin varit vart idag","historisk kursutveckling bitcoin","1000 kr i bitcoin 2015","bitcoin tidsmaskin"],
  },
  "krypto-likvidering-kalkylator": {
    title: "Krypto Likvidering Kalkylator — Hävstång Long & Short | BTCCO",
    description: "Hitta ditt exakta likvideringspris för hävstångspositioner på termins- och derivatbörser som Binance och Bybit.",
    keywords: ["krypto likvidering kalkylator","likvideringspris futures btc","isolerad marginal berakning","undvik likvidering krypto","havstang handel likvidering"],
  },
  "krypto-staking-avkastning-kalkylator": {
    title: "Krypto Staking Kalkylator — Passiv Inkomst & APY Ränta | BTCCO",
    description: "Beräkna passiv inkomst och sammansatt ränta (APY) för staking av Ethereum, Solana och andra PoS-kryptovalutor.",
    keywords: ["krypto staking kalkylator","staking avkastning apy","passiv inkomst krypto","ethereum staking ranta","solana staking kalkylator"],
  },
  "bitcoin-cagr-kalkylator": {
    title: "Bitcoin CAGR Kalkylator — Årlig Sammansatt Tillväxt | BTCCO",
    description: "Beräkna Bitcoins årliga sammansatta tillväxttakt (CAGR) och jämför direkt med OMXS30, S&P 500 och guld.",
    keywords: ["bitcoin cagr kalkylator","sammansatt arlig tillvaxt btc","bitcoin historisk arlig avkastning","bitcoin vs omxs30","cagr kalkylator krypto"],
  },
  "krypto-positionsstorlek-kalkylator": {
    title: "Krypto Positionsstorlek Kalkylator — Riskhantering & Stop Loss | BTCCO",
    description: "Beräkna optimal positionsstorlek baserat på kontosaldo, 1-2 % riskhantering och stop-loss-avstånd.",
    keywords: ["krypto positionsstorlek kalkylator","riskhantering trading krypto","stop loss avstand kalkylator","position sizing bitcoin","hur stor position krypto"],
  },
  "bitcoin-framtida-varde-kalkylator": {
    title: "Bitcoin Framtida Värde Kalkylator — Portföljprognos | BTCCO",
    description: "Beräkna framtida portföljvärde vid olika kursmål för Bitcoin: 200k $, 500k $ eller 1 miljon dollar.",
    keywords: ["bitcoin framtida varde kalkylator","kursmal bitcoin prognos","om bitcoin nar 1 miljon dollar","portfoljvarde btc framtid","framtida kurs bitcoin"],
  },
  "krypto-portfolj-kalkylator": {
    title: "Krypto Portfölj Kalkylator — Tillgångar, Fördelning & PnL | BTCCO",
    description: "Spåra din kryptoportfölj manuellt utan att koppla din plånbok: totalvärde, procentuell fördelning och orealiserad vinst.",
    keywords: ["krypto portfolj kalkylator","spara krypto portfolj manuellt","tillgangsfordelning bitcoin ethereum","krypto portfolj vinst forlust","portfoljhanterare krypto"],
  },
  "bitcoin-sek-valutaomvandlare": {
    title: "Bitcoin SEK Valutaomvandlare — Live BTC/SEK Kurs | BTCCO",
    description: "Växla Bitcoin till Svenska kronor (SEK), USD och EUR med realtidskurser direkt från kryptobörserna.",
    keywords: ["bitcoin sek valutaomvandlare","1 bitcoin i sek","btc sek live kurs","bitcoin pris svenska kronor","kopa bitcoin kurs sek"],
  },
  "bitcoin-enhetsomvandlare": {
    title: "Bitcoin Enhetsomvandlare — BTC, mBTC, Bits & Satoshi | BTCCO",
    description: "Omvandla snabbt mellan alla Bitcoin-valörer: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi.",
    keywords: ["bitcoin enhetsomvandlare","bitcoin enheter tabell","hur manga satoshi i en bitcoin","mbtc btc omvandlare","bits till satoshi"],
  },
  "hashrate-omvandlare": {
    title: "Hashrate Omvandlare — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Konvertera beräkningskraft för mining mellan Kilohash, Megahash, Gigahash, Terahash och Exahash.",
    keywords: ["hashrate omvandlare","th s till eh s","mining berakningskraft enheter","hashrate kalkylator btc","terahash omvandling"],
  },
  "bitcoin-transaktionsavgift-kalkylator": {
    title: "Bitcoin Transaktionsavgift Kalkylator — Live Mempool sat/vB | BTCCO",
    description: "Se rekommenderade nätverksavgifter i sat/vB från mempoolen för snabba, normala eller billiga överföringar.",
    keywords: ["bitcoin transaktionsavgift kalkylator","live mempool avgift btc","sat vb avgift bitcoin","hur mycket kostar en bitcoin transaktion","natverksavgift btc"],
  },
  "bitcoin-adress-validerare": {
    title: "Bitcoin Adress Validerare — Legacy, SegWit, Bech32 & Taproot | BTCCO",
    description: "Validera format och kontrollsumma för Bitcoin-adresser innan du genomför en överföring för att undvika förlust.",
    keywords: ["bitcoin adress validerare","ar bitcoin adressen giltig","kontrollera bech32 adress","taproot adress format validering","felaktig btc adress kontroll"],
  },
  "bitcoin-regnbagsdiagram": {
    title: "Bitcoin Regnbågsdiagram — Logaritmisk Värdering | BTCCO",
    description: "Det klassiska logaritmiska regnbågsdiagrammet för Bitcoin på svenska. Se ackumuleringszoner och toppvärderingar.",
    keywords: ["bitcoin regnbagsdiagram","bitcoin rainbow chart svenska","logaritmisk regressionskurva btc","ar bitcoin billigt nu","marknadscykel diagram btc"],
  },
  "bitcoin-ath-rekord-kalkylator": {
    title: "Bitcoin ATH Rekord Kalkylator — Avstånd till All-Time High | BTCCO",
    description: "Beräkna procentuell nedgång från all-time-high och nödvändig uppgång för att nå ett nytt kursrekord.",
    keywords: ["bitcoin ath rekord kalkylator","hur langt kvar till all time high btc","ath pris bitcoin","drawdown kalkylator bitcoin","nytt rekord bitcoin"],
  },
  "bitcoin-inflation-kalkylator": {
    title: "Bitcoin Inflation Kalkylator — Hård Valuta vs Fiat | BTCCO",
    description: "Jämför Bitcoins matematiskt programmerade utbudsminskning med fiatvalutors köpkraftsförlust över tid.",
    keywords: ["bitcoin inflation kalkylator","bitcoins utbudsinflation","skydda mot inflation med bitcoin","svenska kronans varde btc","hard valuta matematisk brist"],
  },
  "bitcoin-miljonar-kalkylator": {
    title: "Bitcoin Miljonär Kalkylator — Hur Mycket BTC Krävs? | BTCCO",
    description: "Räkna ut hur mycket Bitcoin du behöver äga för att nå 1 miljon kronor eller 1 miljon dollar i framtiden.",
    keywords: ["bitcoin miljonar kalkylator","hur manga bitcoin for att bli miljonar","bli rik pa krypto","ekonomiskt oberoende med bitcoin","miljonar i sek btc"],
  },
  "satoshi-sparmal-kalkylator": {
    title: "Satoshi Sparmål Kalkylator — 1M Sats Sparplan | BTCCO",
    description: "Skapa en sparplan för att gå med i 1 Miljon Satoshi-klubben (0,01 BTC) eller nå målet om 21 miljoner satoshis.",
    keywords: ["satoshi sparmal kalkylator","satoshi sparplan","1 miljon satoshi klubben","stacking sats sverige","spara i satoshis"],
  },
  "bitcoin-halvering-pris-kalkylator": {
    title: "Bitcoin Halvering Pris Kalkylator — Historiska Multiplar | BTCCO",
    description: "Modellera framtida cykeltoppar baserat på historiska prismultiplar från halveringarna 2012, 2016, 2020 och 2024.",
    keywords: ["bitcoin halvering pris kalkylator","hur paverkar halveringen priset","halvering prismultipel btc","cykeltopp prognos btc","halvering btc effekt"],
  },
  "krypto-havstang-pnl-kalkylator": {
    title: "Krypto Hävstång & PnL Kalkylator — Säkerhetskrav, ROE & Ränta | BTCCO",
    description: "Simulera hävstångshandel från 2x till 100x med marginalkrav, ROE-procent och finansieringsränta (funding rate).",
    keywords: ["krypto havstang pnl kalkylator","terminskontrakt vinst kalkylator","funding rate kostnad","roe procent trading","futures havstang krypto"],
  },
  "bitcoin-bankomat-avgift-kalkylator": {
    title: "Bitcoin Bankomat Avgift Kalkylator — BTM vs Krypto Börs | BTCCO",
    description: "Beräkna verkliga avgifter och spread vid kontantköp av Bitcoin via fysiska krypto-bankomater (BTM).",
    keywords: ["bitcoin bankomat avgift kalkylator","krypto bankomat avgifter sverige","fysisk bitcoin atm spread","kopa btc med kontanter kostnad","btm vs bors"],
  },
  "bitcoin-formogenhet-percentil-kalkylator": {
    title: "Bitcoin Förmögenhet Percentil Kalkylator — On-Chain Data | BTCCO",
    description: "Se vilken global förmögenhetspercentil din plånbok tillhör baserat på on-chain data och distribution.",
    keywords: ["bitcoin formogenhet percentil kalkylator","hur rik ar du i bitcoin","topp 1 procent bitcoin agare","on chain btc planboksfordelning","krypto formogenhetsfordelning"],
  },
  "krypto-snitta-ner-kalkylator": {
    title: "Krypto Snitta Ner Kalkylator — Nytt Genomsnittspris & Break-Even | BTCCO",
    description: "Beräkna ditt nya genomsnittliga inköpspris och break-even-kurs när du köper mer krypto vid kursfall.",
    keywords: ["krypto snitta ner kalkylator","average down kalkylator krypto","genomsnittligt inkopspris btc","break even kurs trading","kopa i dippen kalkylator"],
  },
  "bitcoin-bjornmarknad-botten-kalkylator": {
    title: "Bitcoin Björnmarknad Botten Kalkylator — Historiska Fall | BTCCO",
    description: "Analysera tidigare björnmarknaders kursfall på -84 % och -77 % för att identifiera historiska bottenzoner.",
    keywords: ["bitcoin bjornmarknad botten kalkylator","hur lagt kan bitcoin falla","historisk drawdown btc","krypto vinter bottenniva","bjornmarknad kopzon"],
  },
  "krypto-bors-avgift-jamforelse": {
    title: "Krypto Börs Avgift Jämförelse — Maker, Taker & Spread | BTCCO",
    description: "Jämför handelsavgifter, maker- och taker-spreads mellan ledande kryptobörser för att spara pengar på dina trades.",
    keywords: ["krypto bors avgift jamforelse","billigaste kryptoborsen sverige","maker taker avgift btc","handelsavgifter krypto jamfor","lagst courtage bitcoin"],
  },
  "bitcoin-stock-to-flow-modell": {
    title: "Bitcoin Stock-to-Flow Modell (S2F) — Bristkvot & Teoretiskt Värde | BTCCO",
    description: "Jämför Bitcoins teoretiska värde baserat på PlanB:s berömda S2F-modell med det faktiska spotpriset.",
    keywords: ["bitcoin stock to flow modell","planb s2f kalkylator svenska","bristkvot vardering btc","stock to flow graf btc","teoretisk kurs bitcoin"],
  },
  "bitcoin-pension-fire-kalkylator": {
    title: "Bitcoin Pension & FIRE Kalkylator — Ekonomisk Frihet | BTCCO",
    description: "Planera din ekonomiska frihet och tidiga pensionering (FIRE) med Bitcoin baserat på säker uttagsränta (SWR).",
    keywords: ["bitcoin pension fire kalkylator","pensionera sig med bitcoin","fire rorelsen krypto sverige","saker uttagsranta bitcoin","leva pa kryptoavkastning"],
  },
  "krypto-vinstmal-take-profit-kalkylator": {
    title: "Krypto Vinstmål Kalkylator — Stegvis Vinsthemtagning (Take Profit) | BTCCO",
    description: "Planera stegvis vinsthemtagning (Scale-Out Take Profit) och risk/reward-förhållande professionellt inför varje trade.",
    keywords: ["krypto vinstmal take profit kalkylator","stegvis vinsthemtagning krypto","risk reward ratio trading","nar salja bitcoin","take profit strategi"],
  },
};
