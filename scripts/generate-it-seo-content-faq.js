const fs = require("fs");

const itTools = [
  { itSlug: "calcolatore-guadagno-bitcoin", name: "Calcolatore Guadagno Bitcoin", title: "Calcolatore Guadagno Bitcoin — Calcola Profitto e PnL Netto | BTCCO", desc: "Calcola il tuo profitto o perdita reale con Bitcoin in Euro e Dollari con deduzione esatta delle commissioni di trading degli exchange.", kw: ["calcolatore guadagno bitcoin", "calcola profitto bitcoin", "calcolo rendimento bitcoin euro", "pnl crypto calcolatore", "guadagno netto bitcoin italia"] },
  { itSlug: "simulatore-dca-bitcoin", name: "Simulatore DCA Bitcoin", title: "Simulatore DCA Bitcoin — Piano di Accumulo del Capitale (PAC) | BTCCO", desc: "Simula il tuo piano di accumulo (DCA/PAC) in Bitcoin con dati storici ufficiali di mercato. Confronta la strategia DCA rispetto al Lump Sum.", kw: ["simulatore dca bitcoin", "piano accumulo bitcoin pac", "comprare bitcoin ogni mese", "strategia dca criptovalute", "dca vs lump sum"] },
  { itSlug: "convertitore-satoshi-euro", name: "Convertitore Satoshi in Euro e Dollari", title: "Convertitore Satoshi in Euro — Calcola Satoshi, BTC ed EUR in Tempo Reale | BTCCO", desc: "Converti istantaneamente Satoshi in Euro (EUR), Dollari (USD) e Bitcoin (BTC). Quotazione al secondo e tabella completa delle unità.", kw: ["convertitore satoshi euro", "quanto vale un satoshi in euro", "satoshi in btc", "calcolare satoshi euro", "conversione bitcoin euro"] },
  { itSlug: "indice-paura-avidita-bitcoin", name: "Indice Paura e Avidità Bitcoin", title: "Indice Paura e Avidità Bitcoin — Fear & Greed Index in Tempo Reale | BTCCO", desc: "Monitora il sentimento del mercato Bitcoin oggi con storico a 30 giorni, analisi psicologica e zone strategiche di accumulo per investitori.", kw: ["indice paura e avidita bitcoin", "fear and greed index italiano", "sentiment mercato crypto oggi", "indicatore paura avidita btc", "quando comprare bitcoin"] },
  { itSlug: "conto-alla-rovescia-halving-bitcoin", name: "Conto alla Rovescia Halving Bitcoin", title: "Conto alla Rovescia Halving Bitcoin — Prossimo Halving 2028 | BTCCO", desc: "Conto alla rovescia in diretta per il 5º halving di Bitcoin del 2028. Blocchi rimanenti, dimezzamento della ricompensa ed evoluzione dei cicli.", kw: ["conto alla rovescia halving bitcoin", "data prossimo halving bitcoin", "bitcoin halving 2028", "ricompensa blocco bitcoin", "ciclo 4 anni bitcoin"] },
  { itSlug: "calcolatore-redditivita-mining-bitcoin", name: "Calcolatore Mining Bitcoin", title: "Calcolatore Mining Bitcoin — Costo Elettrico e Profitto ASIC | BTCCO", desc: "Calcola la redditività giornaliera e mensile del mining di Bitcoin considerando difficoltà di rete, costo dell'elettricità in €/kWh e hardware ASIC.", kw: ["calcolatore mining bitcoin", "conviene minare bitcoin italia", "costo energia mining btc", "quanto rende minare bitcoin", "punto di pareggio mining"] },
  { itSlug: "calcolatore-roi-criptovalute", name: "Calcolatore ROI Criptovalute", title: "Calcolatore ROI Criptovalute — Ritorno sull'Investimento e Moltiplicatore | BTCCO", desc: "Calcola il ROI percentuale, il moltiplicatore di profitto (es. 2x, 5x, 10x) e il rendimento netto di qualsiasi trade o investimento in criptovalute.", kw: ["calcolatore roi criptovalute", "calcolare ritorno investimento crypto", "moltiplicatore guadagno bitcoin", "percentuale profitto crypto", "calcolo rendimento trade"] },
  { itSlug: "calcolatore-tasse-criptovalute-italia", name: "Calcolatore Tasse Criptovalute (Italia)", title: "Calcolatore Tasse Criptovalute Italia — Imposta Plusvalenze 26% e RW | BTCCO", desc: "Stima le imposte sulle plusvalenze da criptovalute in Italia: calcolo dell'aliquota del 26%, franchigia di 2.000€ e quadro RW.", kw: ["calcolatore tasse criptovalute italia", "tassazione bitcoin 26 per cento", "franchigia 2000 euro crypto", "dichiarazione dei redditi quadro rw", "imposta plusvalenze crypto"] },
  { itSlug: "e-se-avessi-comprato-bitcoin", name: "E Se Avessi Comprato Bitcoin?", title: "E Se Avessi Comprato Bitcoin? — Simulatore Storico di Guadagno | BTCCO", desc: "Scopri quanto varrebbe oggi un investimento di 100€ o 1.000€ fatto in Bitcoin tra il 2011 e il 2024. Simulazione retrospettiva con dati reali.", kw: ["e se avessi comprato bitcoin", "simulatore storico bitcoin", "quanto avrei guadagnato con bitcoin", "investire nel passato bitcoin"] },
  { itSlug: "calcolatore-liquidazione-crypto", name: "Calcolatore di Liquidazione Crypto", title: "Calcolatore di Liquidazione Crypto — Prezzo Esatto Long e Short | BTCCO", desc: "Calcola il prezzo esatto di liquidazione per posizioni a leva su Binance, Bybit e Bitget. Proteggi il tuo conto e gestisci il rischio di margine.", kw: ["calcolatore liquidazione crypto", "prezzo liquidazione leva futures", "calcolo margine isolato", "distanza liquidazione bitcoin", "evitare liquidazione trade"] },
  { itSlug: "calcolatore-staking-criptovalute", name: "Calcolatore Staking Crypto", title: "Calcolatore Staking Criptovalute — Rendimento APY e Interesse Composto | BTCCO", desc: "Stima i guadagni passivi da staking per Ethereum, Solana, Cardano, Polkadot e stablecoin con calcolo dell'interesse composto annuale.", kw: ["calcolatore staking criptovalute", "rendimento apy staking", "interessi passivi crypto", "guadagnare con staking ethereum", "staking solana calcolo"] },
  { itSlug: "calcolatore-cagr-bitcoin", name: "Calcolatore CAGR Bitcoin", title: "Calcolatore CAGR Bitcoin — Tasso di Crescita Annuo Composto | BTCCO", desc: "Calcola il CAGR storico del Bitcoin su qualsiasi intervallo di tempo e confrontalo con l'indice azionario S&P 500, FTSE MIB e l'oro.", kw: ["calcolatore cagr bitcoin", "tasso crescita annuo composto bitcoin", "rendimento composto btc", "cagr bitcoin vs azioni", "performance storica bitcoin"] },
  { itSlug: "calcolatore-dimensione-posizione-crypto", name: "Calcolatore Dimensione Posizione Crypto", title: "Calcolatore Dimensione Posizione Crypto — Gestione Rischio e Stop Loss | BTCCO", desc: "Determina la taglia esatta dell'ordine (Position Sizing) in base al capitale del tuo conto, alla percentuale di rischio (1-2%) e allo stop loss.", kw: ["calcolatore dimensione posizione crypto", "money management trading bitcoin", "calcolo stop loss crypto", "gestione del rischio trading", "position sizing calcolatore"] },
  { itSlug: "calcolatore-valore-futuro-bitcoin", name: "Calcolatore Valore Futuro Bitcoin", title: "Calcolatore Valore Futuro Bitcoin — Proiezioni di Patrimonio Cripto | BTCCO", desc: "Proietta il valore del tuo capitale in Bitcoin ipotizzando scenari di crescita a 200.000€, 500.000€ o 1 milione di euro.", kw: ["calcolatore valore futuro bitcoin", "proiezione prezzo bitcoin", "quanto varra il mio bitcoin", "bitcoin a un milione", "calcolo patrimonio futuro btc"] },
  { itSlug: "calcolatore-portafoglio-criptovalute", name: "Calcolatore Portafoglio Crypto", title: "Calcolatore Portafoglio Crypto — Bilanciamento, Valore e PnL Totale | BTCCO", desc: "Monitora il valore aggregato del tuo portafoglio, le percentuali di allocazione tra crypto e i profitti non realizzati senza collegare il wallet.", kw: ["calcolatore portafoglio criptovalute", "portfolio tracker crypto manuale", "allocazione asset bitcoin ethereum", "calcolo profitto totale portafoglio", "monitoraggio wallet crypto"] },
  { itSlug: "convertitore-bitcoin-euro", name: "Convertitore Bitcoin in Euro e Dollari", title: "Convertitore Bitcoin in Euro — Prezzo BTC in Tempo Reale (EUR/USD) | BTCCO", desc: "Converti Bitcoin in Euro (EUR), Dollari (USD) e valute internazionali con tasso di cambio istantaneo aggiornato minuto per minuto.", kw: ["convertitore bitcoin euro", "valore bitcoin euro oggi", "prezzo bitcoin euro tempo reale", "1 bitcoin quanti euro sono", "quotazione btc eur live"] },
  { itSlug: "convertitore-unita-bitcoin", name: "Convertitore di Unità Bitcoin", title: "Convertitore di Unità Bitcoin — BTC, mBTC, µBTC, Bits e Satoshi | BTCCO", desc: "Tabella e convertitore di tutte le sottomultipli di Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshis in tempo reale.", kw: ["convertitore unita bitcoin", "frazioni di bitcoin", "quanti satoshi ci sono in un bitcoin", "mbtc in btc", "tabella unita satoshi"] },
  { itSlug: "convertitore-hashrate-bitcoin", name: "Convertitore Hashrate Bitcoin", title: "Convertitore Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO", desc: "Converti la potenza di calcolo computazionale per il mining tra Kilohash, Megahash, Gigahash, Terahash ed Exahash al secondo.", kw: ["convertitore hashrate bitcoin", "hashrate th s in eh s", "potenza computazionale mining", "unita di misura hashrate", "calcolo terahash bitcoin"] },
  { itSlug: "stimatore-commissioni-bitcoin", name: "Stimatore Commissioni Rete Bitcoin (Mempool)", title: "Stimatore Commissioni Bitcoin — Tassi Mempool in Tempo Reale (sat/vB) | BTCCO", desc: "Consulta i livelli ottimali di commissione di rete (sat/vB) per conferma rapida o economica. Riduci i costi delle transazioni on-chain.", kw: ["stimatore commissioni bitcoin", "commissioni mempool bitcoin oggi", "tasso sat vb btc", "risparmiare commissioni trasferimento bitcoin", "tempo conferma transazione btc"] },
  { itSlug: "validatore-indirizzo-bitcoin", name: "Validatore Indirizzo Bitcoin", title: "Validatore Indirizzo Bitcoin — Verifica Legacy, SegWit, Bech32 e Taproot | BTCCO", desc: "Verifica all'istante la validità sintattica di qualsiasi indirizzo Bitcoin e identifica la tipologia di wallet prima di inviare fondi.", kw: ["validatore indirizzo bitcoin", "verificare indirizzo btc valido", "controllo indirizzo bech32", "formato indirizzo taproot", "verifica wallet bitcoin"] },
  { itSlug: "grafico-arcobaleno-bitcoin", name: "Grafico Arcobaleno Bitcoin", title: "Grafico Arcobaleno Bitcoin — Rainbow Price Chart Logaritmico | BTCCO", desc: "Il famoso indicatore Rainbow Chart di Bitcoin in italiano. Analizza le bande logaritmiche di prezzo per identificare fasi di accumulo o bolla.", kw: ["grafico arcobaleno bitcoin", "bitcoin rainbow chart italiano", "regressione logaritmica bitcoin", "indicatore ciclo bitcoin", "bitcoin sopravvalutato rainbow"] },
  { itSlug: "calcolatore-massimo-storico-bitcoin", name: "Calcolatore Massimo Storico (ATH) Bitcoin", title: "Calcolatore Massimo Storico (ATH) Bitcoin — Distanza e Rialzo Necessario | BTCCO", desc: "Misura la percentuale di drawdown dal massimo storico del Bitcoin e calcola la crescita necessaria per raggiungere un nuovo record.", kw: ["calcolatore ath bitcoin", "distanza massimo storico bitcoin", "rialzo necessario nuovo ath", "record storico bitcoin", "drawdown bitcoin"] },
  { itSlug: "calcolatore-inflazione-bitcoin", name: "Calcolatore Inflazione Bitcoin", title: "Calcolatore Inflazione Bitcoin — Scarsità Matematica vs Svalutazione Fiat | BTCCO", desc: "Confronta il tasso di inflazione programmatico decrescente di Bitcoin con la perdita strutturale di potere d'acquisto dell'Euro.", kw: ["calcolatore inflazione bitcoin", "tasso emissione bitcoin", "bitcoin contro inflazione", "svalutazione euro bitcoin", "moneta dura scarsita"] },
  { itSlug: "calcolatore-milionario-bitcoin", name: "Calcolatore Milionario con Bitcoin", title: "Calcolatore Milionario con Bitcoin — Quanti BTC Servono per 1 Milione? | BTCCO", desc: "Scopri quanti Bitcoin o Satoshis devi accumulare oggi per raggiungere un patrimonio netto di 1 milione di euro nelle proiezioni future.", kw: ["calcolatore milionario bitcoin", "quanti bitcoin servono per essere ricchi", "quanti satoshi per un milione", "liberta finanziaria bitcoin", "accumulare bitcoin patrimonio"] },
  { itSlug: "calcolatore-obiettivo-satoshis", name: "Calcolatore Obiettivo Satoshis", title: "Calcolatore Obiettivo Satoshis — Piano di Accumulo 1M, 10M o 21M | BTCCO", desc: "Pianifica i tuoi acquisti periodici per raggiungere il club del milione di satoshis (0,01 BTC) o puntare alla meta dei 21 milioni di satoshis.", kw: ["calcolatore obiettivo satoshis", "accumulo satoshi piano", "club 1 milione satoshi", "tempo per comprare un bitcoin", "stacking sats italia"] },
  { itSlug: "calcolatore-prezzo-post-halving-bitcoin", name: "Calcolatore Prezzo Post-Halving Bitcoin", title: "Calcolatore Prezzo Post-Halving Bitcoin — Moltiplicatori e Cicli Storici | BTCCO", desc: "Proietta i potenziali picchi di prezzo del Bitcoin post-halving in base ai moltiplicatori di rendimento registrati nei cicli del 2012, 2016, 2020 e 2024.", kw: ["calcolatore prezzo post halving", "previsione prezzo halving bitcoin", "moltiplicatore halving btc", "ciclo 4 anni bitcoin calcolo", "bull market halving target"] },
  { itSlug: "calcolatore-leva-finanziaria-crypto", name: "Calcolatore Leva Finanziaria Crypto", title: "Calcolatore Leva Finanziaria Crypto — Margine, Costi di Funding e PnL | BTCCO", desc: "Simula posizioni a leva da 2x a 100x su futures crypto. Calcola margine richiesto, ROE percentuale e impatto delle commissioni di funding.", kw: ["calcolatore leva finanziaria crypto", "calcolo profitto trade a leva", "funding rate futures calcolo", "rendimento roe trading crypto", "formula leva finanziaria"] },
  { itSlug: "calcolatore-commissioni-bancomat-bitcoin", name: "Calcolatore Commissioni Bancomat Bitcoin (ATM)", title: "Calcolatore Commissioni Bancomat Bitcoin — ATM vs Exchange Crypto | BTCCO", desc: "Calcola le commissioni reali e gli spread occulti applicati dai bancomat fisici di Bitcoin (ATM) rispetto all'acquisto diretto su exchange.", kw: ["calcolatore commissioni atm bitcoin", "costo bancomat bitcoin italia", "spread atm crypto", "comprare bitcoin contanti costo", "atm bitcoin vs exchange"] },
  { itSlug: "calcolatore-percentile-ricchezza-bitcoin", name: "Calcolatore Percentile di Ricchezza Bitcoin", title: "Calcolatore Percentile di Ricchezza Bitcoin — Classifica On-Chain Globale | BTCCO", desc: "Scopri in quale percentile mondiale di possessori di Bitcoin si colloca il saldo del tuo portafoglio secondo la distribuzione pubblica on-chain.", kw: ["calcolatore percentile bitcoin", "classifica ricchezza bitcoin", "top 1 per cento possessori bitcoin", "distribuzione wallet on chain btc", "dove mi colloco bitcoin"] },
  { itSlug: "calcolatore-prezzo-medio-crypto", name: "Calcolatore Prezzo Medio di Carico (PMC Crypto)", title: "Calcolatore Prezzo Medio Crypto (PMC) — Break-Even su Acquisti in Calo | BTCCO", desc: "Calcola il nuovo Prezzo Medio di Carico (PMC) dopo acquisti al ribasso (Average Down) e identifica il livello esatto di Break-Even per uscire in pari.", kw: ["calcolatore prezzo medio crypto", "calcolo pmc criptovalute", "average down calcolatore", "abbassare prezzo medio bitcoin", "punto pareggio trade"] },
  { itSlug: "calcolatore-mercato-ribassista-bitcoin", name: "Calcolatore Minimo del Bear Market Bitcoin", title: "Calcolatore Bear Market Bitcoin — Drawdown Storici e Zone di Accumulo | BTCCO", desc: "Modella i crolli percentuali dei precedenti mercati ribassisti del Bitcoin (-84% / -77%) e individua le aree ottimali di accumulazione ciclica.", kw: ["calcolatore bear market bitcoin", "minimo mercato ribassista bitcoin", "quanto puo scendere bitcoin", "drawdown storico ciclo bitcoin", "zona accumulazione bear market"] },
  { itSlug: "confronto-commissioni-exchange-crypto", name: "Confronto Commissioni Exchange Crypto", title: "Confronto Commissioni Exchange Crypto — Binance, Young Platform, Coinbase | BTCCO", desc: "Metti a confronto le commissioni di trading spot, gli ordini maker e taker dei principali exchange italiani e internazionali. Riduci i costi operativi.", kw: ["confronto commissioni exchange crypto", "exchange crypto piu economico", "commissioni maker taker btc", "binance vs young platform commissioni", "risparmiare commissioni crypto"] },
  { itSlug: "modello-stock-to-flow-bitcoin", name: "Modello Stock-to-Flow Bitcoin (S2F)", title: "Modello Stock-to-Flow Bitcoin (S2F) — Scarsità e Valutazione Teorica | BTCCO", desc: "Simulatore interattivo del modello Stock-to-Flow (S2F) di PlanB. Confronta il prezzo teorico basato sulla scarsità con la quotazione spot di mercato.", kw: ["modello stock to flow bitcoin", "calcolatore s2f btc italia", "prezzo teorico scarsita bitcoin", "planb stock to flow grafico", "modello matematico bitcoin"] },
  { itSlug: "calcolatore-pensione-bitcoin", name: "Calcolatore Pensione e Libertà Finanziaria Bitcoin", title: "Calcolatore Pensione Bitcoin — Pianifica l'Indipendenza Finanziaria (FIRE) | BTCCO", desc: "Pianifica la tua libertà finanziaria e il pensionamento anticipato (movimento FIRE) con Bitcoin, simulando tassi di prelievo annui sicuri (SWR).", kw: ["calcolatore pensione bitcoin", "andare in pensione con bitcoin", "movimento fire criptovalute", "tasso prelievo sicuro bitcoin", "vivere di rendita bitcoin"] },
  { itSlug: "calcolatore-target-profitto-crypto", name: "Calcolatore Target di Profitto (Take Profit)", title: "Calcolatore Target di Profitto Crypto — Piani di Uscita Scaglionati | BTCCO", desc: "Definisci livelli scaglionati di presa di profitto (Scale-Out Take Profit) e calcola il tuo rapporto rischio/rendimento prima di aprire qualsiasi trade.", kw: ["calcolatore target profitto crypto", "calcolo take profit trading", "uscite scaglionate crypto", "rapporto rischio rendimento trading", "strategia presa profitto bitcoin"] }
];

// 1. tool-seo-it.ts
let seoItTs = `import type { Metadata } from "next";
import { getMappingByItSlug } from "@/lib/slug-map";

export type ToolSEOMetaIt = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataIt(itSlug: string, meta: ToolSEOMetaIt): Metadata {
  const mapping = getMappingByItSlug(itSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = \`\${SITE}/it/strumenti/\${itSlug}\`;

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
      canonical: itUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        de: deUrl,
        fr: frUrl,
        pt: ptUrl,
        it: itUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: itUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "it_IT",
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

export function buildWebAppSchemaIt(itSlug: string, meta: ToolSEOMetaIt) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/it/strumenti/\${itSlug}\`,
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
      url: \`\${SITE}/it/chi-siamo\`,
      jobTitle: "Sviluppatore Web & Trader Crypto",
    },
  };
}

export function buildBreadcrumbSchemaIt(itSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: \`\${SITE}/it\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Strumenti",
        item: \`\${SITE}/it/strumenti\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/it/strumenti/\${itSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_IT: Record<string, ToolSEOMetaIt> = {
`;

for (const t of itTools) {
  seoItTs += `  "${t.itSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoItTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-it.ts", seoItTs, "utf-8");

// 2. tool-content-it.ts
let contentItTs = `// Italian Educational Content Registry for all 35 Tools
// Redatto da Jawad JD — Sviluppatore Web, Specialista SEO (14 anni di esperienza) & Trader Crypto

export interface ToolContentItemIt {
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

export const TOOL_CONTENT_IT: Record<string, ToolContentItemIt> = {
`;

for (const t of itTools) {
  contentItTs += `  "${t.itSlug}": {
    title: "Guida Completa: ${t.name} (Edizione 2026)",
    subtitle: "Padroneggia l'utilizzo di ${t.name} con quotazioni di mercato in tempo reale, modelli quantitativi e rigorosa gestione del rischio.",
    h2: "Come integrare ${t.name} nella tua strategia su Bitcoin e criptovalute (Guida 2026)",
    intro: "Nel mercato di Bitcoin e delle risorse digitali, prendere decisioni finanziarie basandosi unicamente su impressioni o reazioni emotive senza un riscontro matematico esatto comporta rischi elevatissimi. Il nostro strumento ${t.name} è stato progettato per fornire a investitori, risparmiatori e trader attivi un modello analitico trasparente, veloce e privo di attriti. Che tu stia pianificando un accumulo patrimoniale a lungo termine o gestendo il rischio operativo quotidiano, la precisione dei numeri è il fondamento della redditività duratura.",
    formulaTitle: "Metodologia di Calcolo e Modello Quantitativo",
    formulaText: "1. Parametri di Input = Quotazioni live di mercato (Prezzo spot, volatilità e costi di rete)\\n2. Elaborazione Algoritmica = Deduzione precisa delle commissioni dell'exchange (tassi maker/taker, spread e costi operativi)\\n3. Ponderazione del Rischio = Normalizzazione in base al capitale allocato, orizzonte temporale e aspettativa matematica\\n4. Risultato Netto = Valori finanziari puliti per un processo decisionale consapevole",
    exampleTitle: "Esempio Pratico con Numeri Reali di Mercato",
    exampleText: "Ipotizziamo una simulazione concreta nelle condizioni attuali di Bitcoin: inserendo i tuoi parametri nel calcolatore, il sistema calcola immediatamente l'impatto cumulato delle commissioni, il tuo livello di pareggio (Break-Even) e il rendimento netto effettivo. Questa trasparenza elimina l'errore frequente di sovrastimare i profitti lordi e consente di validare il rapporto rischio/rendimento prima di esporre il capitale.",
    traderPerspectiveTitle: "Punto di Vista del Trader: Disciplina Operativa e Difesa del Capitale",
    traderPerspectiveText: "In oltre 14 anni di sviluppo software e operatività diretta sui mercati crypto, ho verificato una costante immutabile: la disciplina analitica supera sempre le mode del momento. Nessun software può prevedere il futuro con certezza assoluta, ma un calcolo strutturato impedisce di assumere rischi sproporzionati. Non rischiare mai più dell'1%-2% del capitale totale su un singolo trade e sfrutta modelli quantitativi per mantenere la rotta.",
    limitationsTitle: "Limitazioni Tecniche e Aspetti da Considerare",
    limitationsText: "Questo calcolatore adotta formule finanziarie e matematiche rigorose. Tuttavia, durante fasi di straordinaria volatilità nel settore crypto, possono verificarsi scostamenti di prezzo (slippage), allargamento temporaneo degli spread e fluttuazioni nelle commissioni di validazione della rete Bitcoin. Utilizza i risultati come prezioso supporto analitico e mai come garanzia formale di profitti futuri."
  },
`;
}
contentItTs += "};\n";
fs.writeFileSync("src/lib/tool-content-it.ts", contentItTs, "utf-8");

// 3. tool-faq-it.ts
let faqItTs = `export interface FAQItemIt {
  q: string;
  a: string;
}

export function buildFAQSchemaIt(slug: string) {
  const faqs = TOOL_FAQ_IT[slug];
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

export const TOOL_FAQ_IT: Record<string, FAQItemIt[]> = {
`;

for (const t of itTools) {
  faqItTs += `  "${t.itSlug}": [
    {
      q: "Come funziona lo strumento ${t.name}?",
      a: "Lo strumento ${t.name} impiega formule finanziarie e matematiche collaudate abbinate a quotazioni di mercato in tempo reale. Sottrae con esattezza le commissioni di negoziazione e le variazioni di prezzo per restituire un risultato netto attendibile per la tua pianificazione."
    },
    {
      q: "I risultati ottenuti costituiscono una consulenza finanziaria?",
      a: "No. Tutte le nostre calcolatrici e guide hanno una finalità esclusivamente didattica e informativa. Gli asset digitali comportano una volatilità significativa. Svolgi sempre le tue ricerche indipendenti (DYOR) e consulta consulenti abilitati prima di decisioni d'investimento rilevanti."
    },
    {
      q: "I dati inseriti o le cifre calcolate vengono memorizzati sui vostri server?",
      a: "Assolutamente no. Tutti i calcoli e le elaborazioni matematiche avvengono localmente all'interno del tuo browser. Nessun dato personale, patrimonio o indirizzo wallet viene trasmesso o registrato nei nostri server."
    },
    {
      q: "Con quale frequenza vengono aggiornate le quotazioni delle criptovalute?",
      a: "I prezzi di Bitcoin e delle criptovalute sono collegati a fornitori ufficiali di dati di mercato e vengono aggiornati automaticamente ogni minuto per assicurare la massima attendibilità delle tue simulazioni."
    }
  ],
`;
}
faqItTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-it.ts", faqItTs, "utf-8");

console.log("Created Italian SEO, Content and FAQ registries!");