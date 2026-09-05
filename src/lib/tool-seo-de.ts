import type { Metadata } from "next";
import { getMappingByDeSlug } from "@/lib/slug-map";

export type ToolSEOMetaDe = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataDe(deSlug: string, meta: ToolSEOMetaDe): Metadata {
  const mapping = getMappingByDeSlug(deSlug);
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = `${SITE}/de/werkzeuge/${deSlug}`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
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
      canonical: deUrl,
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
      url: deUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "de_DE",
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

export function buildWebAppSchemaDe(deSlug: string, meta: ToolSEOMetaDe) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: `${SITE}/de/werkzeuge/${deSlug}`,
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
      url: `${SITE}/de/ueber-uns`,
      jobTitle: "Webentwickler & Krypto-Trader",
    },
  };
}

export function buildBreadcrumbSchemaDe(deSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Startseite",
        item: `${SITE}/de`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Werkzeuge",
        item: `${SITE}/de/werkzeuge`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/de/werkzeuge/${deSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_DE: Record<string, ToolSEOMetaDe> = {
  "bitcoin-gewinn-rechner": {
    title: "Bitcoin-Gewinnrechner — Rendite & PnL nach Gebühren berechnen | BTCCO",
    description: "Berechne deinen exakten Bitcoin-Gewinn oder -Verlust in Euro und USD inklusive Börsengebühren. Schneller Echtzeit-Kalkulator für Krypto-Trader.",
    keywords: ["bitcoin gewinn rechner", "krypto gewinn berechnen", "bitcoin pnl rechner", "bitcoin rendite berechnen euro", "krypto gebuehren abziehen"],
  },
  "bitcoin-sparplan-rechner": {
    title: "Bitcoin-Sparplan-Rechner (DCA) — Historische Rendite & Zinseszins | BTCCO",
    description: "Berechne deinen Bitcoin-Sparplan (Dollar-Cost-Averaging) mit echten historischen Börsenkursen. Vergleiche DCA mit Einmalinvestitionen und exportiere CSV-Daten.",
    keywords: ["bitcoin sparplan rechner", "bitcoin dca rechner", "krypto sparplan rendite", "bitcoin monatlich kaufen rechner", "dca vs einmalkauf bitcoin"],
  },
  "satoshi-in-euro-rechner": {
    title: "Satoshi in Euro Rechner — Satoshis, BTC & EUR live umrechnen | BTCCO",
    description: "Rechne Satoshis sekundenschnell in Euro, US-Dollar und Schweizer Franken um. Mit Live-Bitcoin-Kursen und praktischer Einheiten-Tabelle.",
    keywords: ["satoshi in euro umrechnen", "satoshi rechner", "1 satoshi in euro", "wie viel ist ein satoshi", "satoshi btc rechner"],
  },
  "bitcoin-fear-and-greed-index": {
    title: "Bitcoin Fear & Greed Index — Marktstimmung & Analyse live | BTCCO",
    description: "Tagesaktueller Bitcoin Angst & Gier Index mit 30-Tage-Historie, Stimmungsanalyse und bewährten Handelsstrategien für Krypto-Investoren.",
    keywords: ["bitcoin fear and greed index deutsch", "krypto angst und gier index", "bitcoin marktstimmung", "fear greed index heute", "krypto sentiment indikator"],
  },
  "bitcoin-halving-countdown": {
    title: "Bitcoin-Halving-Countdown — Live-Uhr bis zum 5. Halving 2028 | BTCCO",
    description: "Verfolge den Live-Countdown zum nächsten Bitcoin-Halving im April 2028 mit verbleibenden Blöcken, Blockbelohnung und Zyklus-Statistiken.",
    keywords: ["bitcoin halving countdown", "naechstes bitcoin halving datum", "bitcoin halving 2028", "block reward halving btc", "halving zyklen historie"],
  },
  "bitcoin-mining-rechner": {
    title: "Bitcoin-Mining-Rechner — Rentabilität, Stromkosten & ASIC-ROI | BTCCO",
    description: "Berechne deinen täglichen und monatlichen Bitcoin-Mining-Gewinn mit Live-Netzwerk-Schwierigkeit, Strompreis (ct/kWh) und ASIC-Presets.",
    keywords: ["bitcoin mining rechner", "krypto mining rentabilitaet rechner", "asic miner ertrag berechnen", "bitcoin stromkosten rechner", "mining roi tage"],
  },
  "krypto-rendite-rechner": {
    title: "Krypto-Rendite-Rechner — ROI & Multiplikator berechnen | BTCCO",
    description: "Ermittle deinen Return on Investment (ROI), Gewinnmultiplikator (z. B. 5x, 10x) und annualisierte Rendite für beliebige Krypto-Trades.",
    keywords: ["krypto rendite rechner", "krypto roi berechnen", "bitcoin gewinn multiplikator", "krypto prozent gewinn rechner", "trade rendite ermitteln"],
  },
  "krypto-steuerrechner": {
    title: "Krypto-Steuerrechner Deutschland — Steuerfreie Haltefrist (§ 23 EStG) | BTCCO",
    description: "Schätze deine Krypto-Steuern in Deutschland, Österreich und der Schweiz. Berechne kurzfristige Gewinne, Haltefristen und Steuerfreibeträge.",
    keywords: ["krypto steuerrechner", "krypto steuern deutschland rechner", "bitcoin 1 jahr haltefrist steuerfrei", "paragraph 23 estg krypto", "krypto gewinne versteuern"],
  },
  "was-waere-wenn-bitcoin-rechner": {
    title: "Was wäre wenn ich Bitcoin gekauft hätte? — Historischer Rechner | BTCCO",
    description: "Finde heraus, was 100 €, 500 € oder 1.000 € in Bitcoin aus den Jahren 2011 bis 2024 heute wert wären. Realistische Zeitreise mit echten Kursen.",
    keywords: ["was waere wenn bitcoin rechner", "wenn ich frueher bitcoin gekauft haette", "bitcoin wert vergangenheit heute", "historische bitcoin investition berechnen"],
  },
  "krypto-liquidations-rechner": {
    title: "Krypto-Liquidationsrechner — Exakten Liquidationspreis ermitteln | BTCCO",
    description: "Berechne den exakten Liquidationspreis für Long- und Short-Hebel-Trades auf Binance, Bybit und Bitget. Schütze dein Trading-Kapital.",
    keywords: ["krypto liquidationsrechner", "liquidationspreis berechnen", "hebel liquidation btc", "isolated margin rechner", "stop loss abstand liquidation"],
  },
  "krypto-staking-rechner": {
    title: "Krypto-Staking-Rechner — Zinsen & Zinseszins (APY / APR) | BTCCO",
    description: "Berechne deine passiven Staking-Erträge für ETH, SOL, ADA, DOT und Stablecoins inklusive täglicher, monatlicher und jährlicher Wiederanlage.",
    keywords: ["krypto staking rechner", "staking zinsen berechnen", "staking apy apr rechner", "passives einkommen krypto", "zinseszins staking rechner"],
  },
  "bitcoin-cagr-rechner": {
    title: "Bitcoin CAGR-Rechner — Jährliche Wachstumsrate vs. Aktien & Gold | BTCCO",
    description: "Berechne die durchschnittliche jährliche Wachstumsrate (CAGR) von Bitcoin über beliebige Zeiträume und vergleiche sie mit dem S&P 500 und Gold.",
    keywords: ["bitcoin cagr rechner", "bitcoin jaehrliche rendite", "compound annual growth rate btc", "bitcoin vs sp500 wachstum", "krypto rendite vergleich"],
  },
  "krypto-positionsgroessen-rechner": {
    title: "Krypto-Positionsgrößen-Rechner — Risikomanagement & Stop-Loss | BTCCO",
    description: "Berechne die mathematisch optimale Positionsgröße für Futures und Spot basierend auf 1% bis 2% Kontorisiko und Stop-Loss-Distanz.",
    keywords: ["krypto positionsgroessen rechner", "positionsgroesse berechnen trading", "kontorisiko stop loss rechner", "money management krypto", "risk reward ratio rechner"],
  },
  "bitcoin-zukunftswert-rechner": {
    title: "Bitcoin-Zukunftswert-Rechner — Kursziele & Portfolio-Projektion | BTCCO",
    description: "Berechne den künftigen Portfoliowert deiner Bitcoins bei Kurszielen wie 150.000 $, 500.000 $ oder 1.000.000 $ unter Einbeziehung von Zukäufen.",
    keywords: ["bitcoin zukunftswert rechner", "bitcoin portfolio projektion", "wie viel ist mein btc bei 1 million wert", "bitcoin kursziel rechner", "bitcoin vermoegen zukunft"],
  },
  "krypto-portfolio-rechner": {
    title: "Krypto-Portfolio-Rechner — Wert, Allokation & PnL erfassen | BTCCO",
    description: "Erfasse deine Krypto-Bestände und analysiere Gesamtwert, prozentuale Asset-Allokation und ungedeckte Gewinne ohne Anmeldung.",
    keywords: ["krypto portfolio rechner", "krypto vermoegens rechner", "portfolio allokation btc eth", "krypto gewinn verlust tracker", "krypto bestand ueberwachen"],
  },
  "bitcoin-euro-waehrungsrechner": {
    title: "Bitcoin Euro Währungsrechner — Live-Umrechnung EUR, USD, CHF | BTCCO",
    description: "Wandle Bitcoins sofort in Euro, US-Dollar, Schweizer Franken und britische Pfund um. Mit Sekundentakt-Kursen und Umrechnungstabelle.",
    keywords: ["bitcoin in euro umrechnen", "btc eur waehrungsrechner", "bitcoin kurs euro live", "1 btc in euro", "krypto waehrungsrechner"],
  },
  "krypto-einheiten-umrechner": {
    title: "Krypto-Einheiten-Umrechner — BTC, mBTC, µBTC, Bits & Sats | BTCCO",
    description: "Synchronisiere alle Bitcoin-Stückelungen in Echtzeit: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshis. Schnelle Umrechnungstabelle.",
    keywords: ["krypto einheiten umrechner", "bitcoin stueckelungen", "mbtc in btc umrechnen", "wie viele bits hat ein bitcoin", "satoshi einheiten tabelle"],
  },
  "bitcoin-hashrate-umrechner": {
    title: "Bitcoin-Hashrate-Umrechner — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Rechne Hashrate-Einheiten für ASIC-Miner und das Bitcoin-Gesamtnetzwerk zwischen Kilohash, Megahash, Gigahash, Terahash und Exahash um.",
    keywords: ["bitcoin hashrate umrechner", "hashrate th s in eh s", "mining rechenleistung umrechnen", "bitcoin netzwerk hashrate einheiten", "gigahash in terahash"],
  },
  "bitcoin-gebuehren-rechner": {
    title: "Bitcoin-Gebühren-Rechner — Live Mempool-Gebühren in sat/vB | BTCCO",
    description: "Erfahre die optimalen Netzwerkgebühren für die nächste Block-Bestätigung. Spare Gebühren bei On-Chain-Überweisungen durch Live-Mempool-Daten.",
    keywords: ["bitcoin gebuehren rechner", "mempool space gebuehren live", "sat vb empfehlung bitcoin", "transaktionsgebuehren btc sparen", "bitcoin ueberweisung dauer gebuehr"],
  },
  "bitcoin-adressen-pruefer": {
    title: "Bitcoin-Adressen-Prüfer — Validierung für Legacy, SegWit & Taproot | BTCCO",
    description: "Prüfe Bitcoin-Empfangsadressen auf syntaktische Gültigkeit und erkenne sofort den Typ (1..., 3..., bc1q... SegWit oder bc1p... Taproot).",
    keywords: ["bitcoin adresse pruefen", "btc adressen validator", "taproot adresse testen", "bech32 adresse gueltig", "krypto adresse verifizieren"],
  },
  "bitcoin-rainbow-chart-deutsch": {
    title: "Bitcoin Rainbow Chart Deutsch — Logarithmisches Bewertungsmodell | BTCCO",
    description: "Der legendäre Regenbogen-Chart für Bitcoin auf Deutsch. Finde heraus, ob BTC historisch gesehen im Kauf-, HODL- oder Blasenbereich notiert.",
    keywords: ["bitcoin rainbow chart deutsch", "bitcoin regenbogen chart erklaerung", "logarithmische bewertung bitcoin", "ist bitcoin ueberkauft rainbow", "bitcoin zyklen boden chart"],
  },
  "bitcoin-allzeithoch-rechner": {
    title: "Bitcoin-Allzeithoch-Rechner — Abstand & Zuwachs bis zum ATH | BTCCO",
    description: "Berechne den exakten Prozentsatz, den Bitcoin steigen muss, um sein Allzeithoch wieder zu erreichen oder ein neues Rekordhoch zu markieren.",
    keywords: ["bitcoin allzeithoch rechner", "abstand bitcoin allzeithoch", "wie viel prozent bis btc ath", "bitcoin rekordhoch berechnen", "ath drawdown btc"],
  },
  "bitcoin-inflations-rechner": {
    title: "Bitcoin-Inflationsrechner — Emissionsrate vs. Euro-Geldentwertung | BTCCO",
    description: "Vergleiche die mathematisch fixe, abnehmende Inflationsrate von Bitcoin (0,8 % p.a.) mit der Kaufkraftminderung von Fiat-Währungen.",
    keywords: ["bitcoin inflations rechner", "bitcoin emissionsrate halving", "bitcoin wertspeicher gegen inflation", "kaufkraftverlust euro bitcoin", "haerteste waehrung der welt"],
  },
  "bitcoin-millionaer-rechner": {
    title: "Bitcoin-Millionär-Rechner — Wie viel BTC brauchst du für 1 Million? | BTCCO",
    description: "Finde heraus, wie viele Satoshis oder Bitcoins du bei zukünftigen Kursen von 250.000 $, 500.000 $ oder 1 Mio. $ benötigst, um Millionär zu werden.",
    keywords: ["bitcoin millionaer rechner", "wie viel bitcoin um millionaer zu sein", "wie viele satoshis fuer 1 million euro", "vermoegen aufbauen mit bitcoin", "finanzielle freiheit btc"],
  },
  "bitcoin-satoshi-ziel-rechner": {
    title: "Bitcoin Satoshi-Ziel-Rechner — Sparplan für 1M, 10M oder 21M Sats | BTCCO",
    description: "Plane deinen Weg zum Beitritt in den Million-Sats-Club (0,01 BTC) oder den 21-Million-Club mit täglichen, wöchentlichen oder monatlichen Sparraten.",
    keywords: ["bitcoin satoshi ziel rechner", "satoshi sparplan", "1 million satoshis club", "wie lange sparen fuer 1 btc", "sats stacken rechner"],
  },
  "bitcoin-halving-preis-rechner": {
    title: "Bitcoin-Halving-Preis-Rechner — Historische Zyklen & Kursprojektion | BTCCO",
    description: "Simuliere Kurspotenziale nach dem Halving basierend auf den Multiplikatoren der Zyklen 2012, 2016, 2020 und 2024. Quantitative Zyklusanalyse.",
    keywords: ["bitcoin halving preis rechner", "bitcoin kurs nach halving prognose", "halving multiplikator btc", "4 jahres zyklus bitcoin rechner", "bullrun kursziel halving"],
  },
  "krypto-hebel-gewinn-rechner": {
    title: "Krypto-Hebel-Gewinn-Rechner — Margin, Finanzierungsrate & Netto-PnL | BTCCO",
    description: "Simuliere Hebelwirkungen von 2x bis 100x für Krypto-Futures. Berechne Return on Equity (ROE), Finanzierungsgebühren und tatsächlichen Reingewinn.",
    keywords: ["krypto hebel gewinn rechner", "hebel trading pnl berechnen", "funding rate gebuehren futures", "roe rechner krypto", "margin hebel gewinn formel"],
  },
  "bitcoin-automat-gebuehren-rechner": {
    title: "Bitcoin-ATM-Gebührenrechner — Geldautomat-Kosten vs. Börsen | BTCCO",
    description: "Decke die versteckten Wechselkursaufschläge (Spread) und Gebühren von Bitcoin-Geldautomaten auf und vergleiche sie mit regulären Krypto-Börsen.",
    keywords: ["bitcoin atm gebuehren rechner", "bitcoin automat gebuehren deutschland", "krypto geldautomat aufschlag", "bitcoin bar kaufen kosten", "atm vs boerse btc"],
  },
  "bitcoin-reichweiten-perzentil-rechner": {
    title: "Bitcoin-Vermögensperzentil-Rechner — Globales Ranking deiner Wallet | BTCCO",
    description: "Finde heraus, zu welchem Prozent der reichsten Bitcoin-Besitzer weltweit deine Wallet gehört. Basierend auf aktuellen On-Chain-Verteilungsdaten.",
    keywords: ["bitcoin perzentil rechner", "wie reich bin ich mit bitcoin", "bitcoin vermoegen rangliste", "on chain verteilung adressen btc", "top 1 prozent bitcoin"],
  },
  "krypto-verbilligen-rechner": {
    title: "Krypto-Verbilligen-Rechner — Durchschnittskurs & Break-Even | BTCCO",
    description: "Berechne deinen neuen durchschnittlichen Einkaufspreis (Cost Basis) nach Nachkäufen im Kurssturz und finde deinen exakten Break-Even-Kurs.",
    keywords: ["krypto verbilligen rechner", "average down krypto rechner", "durchschnittlicher kaufkurs krypto", "einstandskurs senken bitcoin", "break even kurs nachkauf"],
  },
  "bitcoin-baerenmarkt-rechner": {
    title: "Bitcoin-Bärenmarkt-Rechner — Historische Tiefs & Akkumulation | BTCCO",
    description: "Analysiere historische Drawdowns früherer Bärenmärkte (-84 % bis -77 %) und modelliere typische zyklische Bodenbildungszonen für Nachkäufe.",
    keywords: ["bitcoin baerenmarkt rechner", "bitcoin boden berechnen", "wie tief faellt bitcoin im baerenmarkt", "historischer drawdown bitcoin", "akkumulationszone krypto"],
  },
  "krypto-boersen-gebuehren-rechner": {
    title: "Krypto-Börsen-Gebührenvergleich — Binance, Kraken, Coinbase & Bitvavo | BTCCO",
    description: "Vergleiche Maker- und Taker-Gebühren führender europäischer und globaler Krypto-Börsen. Erfahre, wer dir die meisten Bitcoins für dein Geld liefert.",
    keywords: ["krypto boersen gebuehren vergleich", "guenstigste krypto boerse deutschland", "maker taker gebuehren btc", "binance kraken gebuehren vergleich", "krypto kaufgebuehren sparen"],
  },
  "bitcoin-stock-to-flow-modell": {
    title: "Bitcoin Stock-to-Flow Modell (S2F) — Knappheit & Modellpreis live | BTCCO",
    description: "Interaktiver S2F-Modellpreisrechner für Bitcoin. Analysiere das Verhältnis von bestehendem Bestand (Stock) zu jährlicher Neuproduktion (Flow).",
    keywords: ["bitcoin stock to flow modell", "s2f rechner deutsch", "planb stock to flow btc", "bitcoin modellpreis berechnen", "knappheitsmodell bitcoin"],
  },
  "bitcoin-altersvorsorge-rechner": {
    title: "Bitcoin-Altersvorsorge-Rechner — FIRE & Rente mit Bitcoin planen | BTCCO",
    description: "Plane deine finanzielle Unabhängigkeit und vorzeitigen Ruhestand (FIRE) mit einer Bitcoin-basierten Rente und nachhaltigen Entnahmeraten (SWR).",
    keywords: ["bitcoin altersvorsorge rechner", "rente mit bitcoin", "fire mit krypto planen", "sichere entnahmerate bitcoin", "privat vorsorgen bitcoin"],
  },
  "krypto-gewinnziel-rechner": {
    title: "Krypto-Gewinnziel-Rechner — Gestaffelte Take-Profit-Ziele planen | BTCCO",
    description: "Plane professionelle gestaffelte Gewinnmitnahmen (Scale-Out) für deine Krypto-Trades und berechne dein Chance-Risiko-Verhältnis (CRV).",
    keywords: ["krypto gewinnziel rechner", "take profit ziele berechnen", "gestaffelt gewinne mitnehmen krypto", "chance risiko verhaeltnis crv", "trading exit strategie rechner"],
  },
};
