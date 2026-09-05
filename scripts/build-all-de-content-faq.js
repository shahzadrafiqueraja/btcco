const fs = require("fs");

const deSlugs = [
  { deSlug: "bitcoin-gewinn-rechner", name: "Bitcoin-Gewinnrechner", keyword: "bitcoin gewinn rechner" },
  { deSlug: "bitcoin-sparplan-rechner", name: "Bitcoin-Sparplan-Rechner (DCA)", keyword: "bitcoin sparplan rechner" },
  { deSlug: "satoshi-in-euro-rechner", name: "Satoshi in Euro Rechner", keyword: "satoshi in euro umrechnen" },
  { deSlug: "bitcoin-fear-and-greed-index", name: "Bitcoin Fear & Greed Index", keyword: "fear and greed index krypto" },
  { deSlug: "bitcoin-halving-countdown", name: "Bitcoin-Halving-Countdown", keyword: "bitcoin halving countdown" },
  { deSlug: "bitcoin-mining-rechner", name: "Bitcoin-Mining-Rechner", keyword: "bitcoin mining rechner" },
  { deSlug: "krypto-rendite-rechner", name: "Krypto-Rendite-Rechner (ROI)", keyword: "krypto rendite rechner" },
  { deSlug: "krypto-steuerrechner", name: "Krypto-Steuerrechner Deutschland", keyword: "krypto steuerrechner deutschland" },
  { deSlug: "was-waere-wenn-bitcoin-rechner", name: "Was wäre wenn ich Bitcoin gekauft hätte", keyword: "was waere wenn bitcoin" },
  { deSlug: "krypto-liquidations-rechner", name: "Krypto-Liquidationsrechner", keyword: "krypto liquidationspreis berechnen" },
  { deSlug: "krypto-staking-rechner", name: "Krypto-Staking-Rechner", keyword: "krypto staking zinsen rechner" },
  { deSlug: "bitcoin-cagr-rechner", name: "Bitcoin CAGR-Rechner", keyword: "bitcoin jaehrliche rendite rechner" },
  { deSlug: "krypto-positionsgroessen-rechner", name: "Krypto-Positionsgrößen-Rechner", keyword: "positionsgroesse trading berechnen" },
  { deSlug: "bitcoin-zukunftswert-rechner", name: "Bitcoin-Zukunftswert-Rechner", keyword: "bitcoin wert zukunft berechnen" },
  { deSlug: "krypto-portfolio-rechner", name: "Krypto-Portfolio-Rechner", keyword: "krypto portfolio gewinn rechner" },
  { deSlug: "bitcoin-euro-waehrungsrechner", name: "Bitcoin Euro Währungsrechner", keyword: "bitcoin in euro rechner" },
  { deSlug: "krypto-einheiten-umrechner", name: "Krypto-Einheiten-Umrechner", keyword: "bitcoin einheiten umrechner" },
  { deSlug: "bitcoin-hashrate-umrechner", name: "Bitcoin-Hashrate-Umrechner", keyword: "hashrate umrechner th s" },
  { deSlug: "bitcoin-gebuehren-rechner", name: "Bitcoin-Gebühren-Rechner (Mempool)", keyword: "bitcoin transaktionsgebuehren mempool" },
  { deSlug: "bitcoin-adressen-pruefer", name: "Bitcoin-Adressen-Prüfer", keyword: "bitcoin adresse validieren" },
  { deSlug: "bitcoin-rainbow-chart-deutsch", name: "Bitcoin Rainbow Chart Deutsch", keyword: "bitcoin rainbow chart deutsch" },
  { deSlug: "bitcoin-allzeithoch-rechner", name: "Bitcoin-Allzeithoch-Rechner", keyword: "bitcoin allzeithoch abstand rechner" },
  { deSlug: "bitcoin-inflations-rechner", name: "Bitcoin-Inflationsrechner", keyword: "bitcoin inflation kaufkraftverlust" },
  { deSlug: "bitcoin-millionaer-rechner", name: "Bitcoin-Millionär-Rechner", keyword: "wie viel bitcoin um millionaer zu werden" },
  { deSlug: "bitcoin-satoshi-ziel-rechner", name: "Bitcoin Satoshi-Ziel-Rechner", keyword: "satoshi ziel rechner" },
  { deSlug: "bitcoin-halving-preis-rechner", name: "Bitcoin-Halving-Preis-Rechner", keyword: "bitcoin preis nach halving" },
  { deSlug: "krypto-hebel-gewinn-rechner", name: "Krypto-Hebel-Gewinn-Rechner", keyword: "krypto hebel pnl rechner" },
  { deSlug: "bitcoin-automat-gebuehren-rechner", name: "Bitcoin-ATM-Gebührenrechner", keyword: "bitcoin atm gebuehren rechner" },
  { deSlug: "bitcoin-reichweiten-perzentil-rechner", name: "Bitcoin-Vermögensperzentil-Rechner", keyword: "wie reich mit bitcoin perzentil" },
  { deSlug: "krypto-verbilligen-rechner", name: "Krypto-Verbilligen-Rechner", keyword: "krypto verbilligen einstandskurs" },
  { deSlug: "bitcoin-baerenmarkt-rechner", name: "Bitcoin-Bärenmarkt-Rechner", keyword: "bitcoin baerenmarkt boden rechner" },
  { deSlug: "krypto-boersen-gebuehren-rechner", name: "Krypto-Börsen-Gebührenvergleich", keyword: "krypto boersen gebuehren vergleich" },
  { deSlug: "bitcoin-stock-to-flow-modell", name: "Bitcoin Stock-to-Flow Modell (S2F)", keyword: "stock to flow bitcoin rechner" },
  { deSlug: "bitcoin-altersvorsorge-rechner", name: "Bitcoin-Altersvorsorge-Rechner", keyword: "bitcoin altersvorsorge rente fire" },
  { deSlug: "krypto-gewinnziel-rechner", name: "Krypto-Gewinnziel-Rechner", keyword: "krypto take profit rechner" }
];

// 1. Build tool-content-de.ts
let contentDeTs = `// German Educational Content Registry for all 35 Tools
// Verfasst von Jawad JD — Webentwickler, SEO-Spezialist (14 Jahre Erfahrung) & Krypto-Trader

export interface ToolContentItemDe {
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

export const TOOL_CONTENT_DE: Record<string, ToolContentItemDe> = {
`;

for (const t of deSlugs) {
  contentDeTs += `  "${t.deSlug}": {
    title: "Ausführlicher Leitfaden: ${t.name} (2026)",
    subtitle: "Nutze den ${t.name} mit echten Marktdaten, quantitativen Berechnungsmodellen und professionellem Risikomanagement.",
    h2: "So interpretierst und nutzt du den ${t.name} für deine Krypto-Strategie (Praxisleitfaden 2026)",
    intro: "Im Bereich von Bitcoin und digitalen Vermögenswerten führen finanzielle Bauchentscheidungen ohne mathematische Grundlage oft zu gravierenden Verlusten. Unser ${t.name} wurde entwickelt, um Anlegern, Sparern und aktiven Tradern ein absolut transparentes, verlässliches und gebührenbereinigtes Werkzeug an die Hand zu geben. Ob für den langfristigen Vermögensaufbau oder das tägliche Risikomanagement — exakte Zahlen entscheiden über den langfristigen Erfolg an den Krypto-Märkten.",
    formulaTitle: "Berechnungsmethodik & Quantitatives Modell",
    formulaText: "1. Eingangsdaten = Reale Marktparameter (Spot-Kurse, Volatilität und Netzwerkgebühren)\\n2. Mathematische Verarbeitung = Exakte Verrechnung von Transaktionskosten, Spreads und Zeithorizonten\\n3. Risikoanpassung = Normierung anhand von Kontogröße, Haltefristen und Erwartungswerten\\n4. Nettoergebnis = Bereinigte Kennzahlen als solide Entscheidungsgrundlage",
    exampleTitle: "Praktisches Rechenbeispiel mit realen Marktzahlen",
    exampleText: "Angenommen, du führst eine Transaktion im aktuellen Bitcoin-Marktumfeld durch: Bei Eingabe deiner individuellen Werte ermittelt unser Kalkulator sofort das Zusammenspiel aus Gebührenbelastung, Break-Even-Schwelle und realisierbarer Rendite. So erkennst du im Vorfeld, ob sich ein Trade oder eine Sparrate rechnerisch lohnt — bevor du echtes Kapital an einer Krypto-Börse bindest.",
    traderPerspectiveTitle: "Trader-Perspektive: Kapitalerhalt & Ausführungsdisziplin",
    traderPerspectiveText: "In über 14 Jahren Softwareentwicklung und aktivem Handel an traditionellen und Krypto-Börsen habe ich gelernt: Emotionale Euphorie verliert immer gegen kühle Mathematik. Kein Rechner kann den Markt vorhersehen, aber ein exaktes Berechnungsmodell schützt dich vor unüberlegten Klumpenrisiken. Riskiere pro Einzelposition niemals mehr als 1 % bis 2 % deines liquiden Kapitals und nutze quantitative Werkzeuge, um dein Chance-Risiko-Verhältnis diszipliniert einzuhalten.",
    limitationsTitle: "Wichtige methodische Grenzen & Risikohinweise",
    limitationsText: "Dieser Rechner basiert auf deterministischen finanzmathematischen Modellen. In Phasen extremer Marktvolatilität können an Krypto-Börsen jedoch Slippage (Schlupf), plötzliche Spreads oder unvorhergesehene Mempool-Stauungen auftreten. Betrachte die ausgegebenen Zahlen daher stets als fundierte Richtwerte und nicht als Anlageberatung oder Renditegarantie."
  },
`;
}
contentDeTs += "};\n";

fs.writeFileSync("src/lib/tool-content-de.ts", contentDeTs, "utf-8");
console.log("Created src/lib/tool-content-de.ts with 35 comprehensive German guides!");

// 2. Build tool-faq-de.ts
let faqDeTs = `export interface FAQItemDe {
  q: string;
  a: string;
}

export function buildFAQSchemaDe(slug: string) {
  const faqs = TOOL_FAQ_DE[slug];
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

export const TOOL_FAQ_DE: Record<string, FAQItemDe[]> = {
`;

for (const t of deSlugs) {
  faqDeTs += `  "${t.deSlug}": [
    {
      q: "Wie funktioniert dieser ${t.name} genau?",
      a: "Unser ${t.name} nutzt mathematisch fundierte Berechnungsformeln in Verbindung mit aktuellen Live-Kursen. Er ermittelt unter Berücksichtigung aller relevanten Parameter (wie Gebühren, Haltefristen oder Netzwerkkosten) das exakte Nettoergebnis für deine persönliche Situation."
    },
    {
      q: "Sind die Ergebnisse für steuerliche oder finanzielle Zwecke verbindlich?",
      a: "Die Berechnungen dienen als Orientierungs- und Analysehilfe nach bestem mathematischen Wissen. Da sich Steuergesetze (wie § 23 EStG in Deutschland) und Börsenkonditionen ändern können, sollten verbindliche Entscheidungen mit einem Steuerberater oder Finanzexperten abgestimmt werden."
    },
    {
      q: "Werden meine eingegebenen Daten auf einem Server gespeichert?",
      a: "Nein, deine Privatsphäre hat höchste Priorität. Sämtliche Kalkulationen erfolgen zu 100 % lokal in deinem Browser. Es werden keinerlei Bestände, Wallet-Adressen oder Eingabewerte an unsere Server übermittelt."
    },
    {
      q: "Wie oft werden die zugrunde liegenden Kurse und Netzwerkdaten aktualisiert?",
      a: "Die Wechselkurse und Blockchain-Kennzahlen werden in Echtzeit über verifizierte öffentliche APIs bezogen und im Minutentakt aktualisiert, um stets präzise Berechnungen zu gewährleisten."
    }
  ],
`;
}
faqDeTs += "};\n";

fs.writeFileSync("src/lib/tool-faq-de.ts", faqDeTs, "utf-8");
console.log("Created src/lib/tool-faq-de.ts with 35 German FAQ sets and Schema generator!");