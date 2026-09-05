import type { Metadata } from "next";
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = `${SITE}/it/strumenti/${itSlug}`;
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
      canonical: itUrl,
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
    url: `${SITE}/it/strumenti/${itSlug}`,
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
      url: `${SITE}/it/chi-siamo`,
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
        item: `${SITE}/it`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Strumenti",
        item: `${SITE}/it/strumenti`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/it/strumenti/${itSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_IT: Record<string, ToolSEOMetaIt> = {
  "calcolatore-guadagno-bitcoin": {
    title: "Calcolatore Guadagno Bitcoin — Calcola Profitto e PnL Netto | BTCCO",
    description: "Calcola il tuo profitto o perdita reale con Bitcoin in Euro e Dollari con deduzione esatta delle commissioni di trading degli exchange.",
    keywords: ["calcolatore guadagno bitcoin","calcola profitto bitcoin","calcolo rendimento bitcoin euro","pnl crypto calcolatore","guadagno netto bitcoin italia"],
  },
  "simulatore-dca-bitcoin": {
    title: "Simulatore DCA Bitcoin — Piano di Accumulo del Capitale (PAC) | BTCCO",
    description: "Simula il tuo piano di accumulo (DCA/PAC) in Bitcoin con dati storici ufficiali di mercato. Confronta la strategia DCA rispetto al Lump Sum.",
    keywords: ["simulatore dca bitcoin","piano accumulo bitcoin pac","comprare bitcoin ogni mese","strategia dca criptovalute","dca vs lump sum"],
  },
  "convertitore-satoshi-euro": {
    title: "Convertitore Satoshi in Euro — Calcola Satoshi, BTC ed EUR in Tempo Reale | BTCCO",
    description: "Converti istantaneamente Satoshi in Euro (EUR), Dollari (USD) e Bitcoin (BTC). Quotazione al secondo e tabella completa delle unità.",
    keywords: ["convertitore satoshi euro","quanto vale un satoshi in euro","satoshi in btc","calcolare satoshi euro","conversione bitcoin euro"],
  },
  "indice-paura-avidita-bitcoin": {
    title: "Indice Paura e Avidità Bitcoin — Fear & Greed Index in Tempo Reale | BTCCO",
    description: "Monitora il sentimento del mercato Bitcoin oggi con storico a 30 giorni, analisi psicologica e zone strategiche di accumulo per investitori.",
    keywords: ["indice paura e avidita bitcoin","fear and greed index italiano","sentiment mercato crypto oggi","indicatore paura avidita btc","quando comprare bitcoin"],
  },
  "conto-alla-rovescia-halving-bitcoin": {
    title: "Conto alla Rovescia Halving Bitcoin — Prossimo Halving 2028 | BTCCO",
    description: "Conto alla rovescia in diretta per il 5º halving di Bitcoin del 2028. Blocchi rimanenti, dimezzamento della ricompensa ed evoluzione dei cicli.",
    keywords: ["conto alla rovescia halving bitcoin","data prossimo halving bitcoin","bitcoin halving 2028","ricompensa blocco bitcoin","ciclo 4 anni bitcoin"],
  },
  "calcolatore-redditivita-mining-bitcoin": {
    title: "Calcolatore Mining Bitcoin — Costo Elettrico e Profitto ASIC | BTCCO",
    description: "Calcola la redditività giornaliera e mensile del mining di Bitcoin considerando difficoltà di rete, costo dell'elettricità in €/kWh e hardware ASIC.",
    keywords: ["calcolatore mining bitcoin","conviene minare bitcoin italia","costo energia mining btc","quanto rende minare bitcoin","punto di pareggio mining"],
  },
  "calcolatore-roi-criptovalute": {
    title: "Calcolatore ROI Criptovalute — Ritorno sull'Investimento e Moltiplicatore | BTCCO",
    description: "Calcola il ROI percentuale, il moltiplicatore di profitto (es. 2x, 5x, 10x) e il rendimento netto di qualsiasi trade o investimento in criptovalute.",
    keywords: ["calcolatore roi criptovalute","calcolare ritorno investimento crypto","moltiplicatore guadagno bitcoin","percentuale profitto crypto","calcolo rendimento trade"],
  },
  "calcolatore-tasse-criptovalute-italia": {
    title: "Calcolatore Tasse Criptovalute Italia — Imposta Plusvalenze 26% e RW | BTCCO",
    description: "Stima le imposte sulle plusvalenze da criptovalute in Italia: calcolo dell'aliquota del 26%, franchigia di 2.000€ e quadro RW.",
    keywords: ["calcolatore tasse criptovalute italia","tassazione bitcoin 26 per cento","franchigia 2000 euro crypto","dichiarazione dei redditi quadro rw","imposta plusvalenze crypto"],
  },
  "e-se-avessi-comprato-bitcoin": {
    title: "E Se Avessi Comprato Bitcoin? — Simulatore Storico di Guadagno | BTCCO",
    description: "Scopri quanto varrebbe oggi un investimento di 100€ o 1.000€ fatto in Bitcoin tra il 2011 e il 2024. Simulazione retrospettiva con dati reali.",
    keywords: ["e se avessi comprato bitcoin","simulatore storico bitcoin","quanto avrei guadagnato con bitcoin","investire nel passato bitcoin"],
  },
  "calcolatore-liquidazione-crypto": {
    title: "Calcolatore di Liquidazione Crypto — Prezzo Esatto Long e Short | BTCCO",
    description: "Calcola il prezzo esatto di liquidazione per posizioni a leva su Binance, Bybit e Bitget. Proteggi il tuo conto e gestisci il rischio di margine.",
    keywords: ["calcolatore liquidazione crypto","prezzo liquidazione leva futures","calcolo margine isolato","distanza liquidazione bitcoin","evitare liquidazione trade"],
  },
  "calcolatore-staking-criptovalute": {
    title: "Calcolatore Staking Criptovalute — Rendimento APY e Interesse Composto | BTCCO",
    description: "Stima i guadagni passivi da staking per Ethereum, Solana, Cardano, Polkadot e stablecoin con calcolo dell'interesse composto annuale.",
    keywords: ["calcolatore staking criptovalute","rendimento apy staking","interessi passivi crypto","guadagnare con staking ethereum","staking solana calcolo"],
  },
  "calcolatore-cagr-bitcoin": {
    title: "Calcolatore CAGR Bitcoin — Tasso di Crescita Annuo Composto | BTCCO",
    description: "Calcola il CAGR storico del Bitcoin su qualsiasi intervallo di tempo e confrontalo con l'indice azionario S&P 500, FTSE MIB e l'oro.",
    keywords: ["calcolatore cagr bitcoin","tasso crescita annuo composto bitcoin","rendimento composto btc","cagr bitcoin vs azioni","performance storica bitcoin"],
  },
  "calcolatore-dimensione-posizione-crypto": {
    title: "Calcolatore Dimensione Posizione Crypto — Gestione Rischio e Stop Loss | BTCCO",
    description: "Determina la taglia esatta dell'ordine (Position Sizing) in base al capitale del tuo conto, alla percentuale di rischio (1-2%) e allo stop loss.",
    keywords: ["calcolatore dimensione posizione crypto","money management trading bitcoin","calcolo stop loss crypto","gestione del rischio trading","position sizing calcolatore"],
  },
  "calcolatore-valore-futuro-bitcoin": {
    title: "Calcolatore Valore Futuro Bitcoin — Proiezioni di Patrimonio Cripto | BTCCO",
    description: "Proietta il valore del tuo capitale in Bitcoin ipotizzando scenari di crescita a 200.000€, 500.000€ o 1 milione di euro.",
    keywords: ["calcolatore valore futuro bitcoin","proiezione prezzo bitcoin","quanto varra il mio bitcoin","bitcoin a un milione","calcolo patrimonio futuro btc"],
  },
  "calcolatore-portafoglio-criptovalute": {
    title: "Calcolatore Portafoglio Crypto — Bilanciamento, Valore e PnL Totale | BTCCO",
    description: "Monitora il valore aggregato del tuo portafoglio, le percentuali di allocazione tra crypto e i profitti non realizzati senza collegare il wallet.",
    keywords: ["calcolatore portafoglio criptovalute","portfolio tracker crypto manuale","allocazione asset bitcoin ethereum","calcolo profitto totale portafoglio","monitoraggio wallet crypto"],
  },
  "convertitore-bitcoin-euro": {
    title: "Convertitore Bitcoin in Euro — Prezzo BTC in Tempo Reale (EUR/USD) | BTCCO",
    description: "Converti Bitcoin in Euro (EUR), Dollari (USD) e valute internazionali con tasso di cambio istantaneo aggiornato minuto per minuto.",
    keywords: ["convertitore bitcoin euro","valore bitcoin euro oggi","prezzo bitcoin euro tempo reale","1 bitcoin quanti euro sono","quotazione btc eur live"],
  },
  "convertitore-unita-bitcoin": {
    title: "Convertitore di Unità Bitcoin — BTC, mBTC, µBTC, Bits e Satoshi | BTCCO",
    description: "Tabella e convertitore di tutte le sottomultipli di Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshis in tempo reale.",
    keywords: ["convertitore unita bitcoin","frazioni di bitcoin","quanti satoshi ci sono in un bitcoin","mbtc in btc","tabella unita satoshi"],
  },
  "convertitore-hashrate-bitcoin": {
    title: "Convertitore Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Converti la potenza di calcolo computazionale per il mining tra Kilohash, Megahash, Gigahash, Terahash ed Exahash al secondo.",
    keywords: ["convertitore hashrate bitcoin","hashrate th s in eh s","potenza computazionale mining","unita di misura hashrate","calcolo terahash bitcoin"],
  },
  "stimatore-commissioni-bitcoin": {
    title: "Stimatore Commissioni Bitcoin — Tassi Mempool in Tempo Reale (sat/vB) | BTCCO",
    description: "Consulta i livelli ottimali di commissione di rete (sat/vB) per conferma rapida o economica. Riduci i costi delle transazioni on-chain.",
    keywords: ["stimatore commissioni bitcoin","commissioni mempool bitcoin oggi","tasso sat vb btc","risparmiare commissioni trasferimento bitcoin","tempo conferma transazione btc"],
  },
  "validatore-indirizzo-bitcoin": {
    title: "Validatore Indirizzo Bitcoin — Verifica Legacy, SegWit, Bech32 e Taproot | BTCCO",
    description: "Verifica all'istante la validità sintattica di qualsiasi indirizzo Bitcoin e identifica la tipologia di wallet prima di inviare fondi.",
    keywords: ["validatore indirizzo bitcoin","verificare indirizzo btc valido","controllo indirizzo bech32","formato indirizzo taproot","verifica wallet bitcoin"],
  },
  "grafico-arcobaleno-bitcoin": {
    title: "Grafico Arcobaleno Bitcoin — Rainbow Price Chart Logaritmico | BTCCO",
    description: "Il famoso indicatore Rainbow Chart di Bitcoin in italiano. Analizza le bande logaritmiche di prezzo per identificare fasi di accumulo o bolla.",
    keywords: ["grafico arcobaleno bitcoin","bitcoin rainbow chart italiano","regressione logaritmica bitcoin","indicatore ciclo bitcoin","bitcoin sopravvalutato rainbow"],
  },
  "calcolatore-massimo-storico-bitcoin": {
    title: "Calcolatore Massimo Storico (ATH) Bitcoin — Distanza e Rialzo Necessario | BTCCO",
    description: "Misura la percentuale di drawdown dal massimo storico del Bitcoin e calcola la crescita necessaria per raggiungere un nuovo record.",
    keywords: ["calcolatore ath bitcoin","distanza massimo storico bitcoin","rialzo necessario nuovo ath","record storico bitcoin","drawdown bitcoin"],
  },
  "calcolatore-inflazione-bitcoin": {
    title: "Calcolatore Inflazione Bitcoin — Scarsità Matematica vs Svalutazione Fiat | BTCCO",
    description: "Confronta il tasso di inflazione programmatico decrescente di Bitcoin con la perdita strutturale di potere d'acquisto dell'Euro.",
    keywords: ["calcolatore inflazione bitcoin","tasso emissione bitcoin","bitcoin contro inflazione","svalutazione euro bitcoin","moneta dura scarsita"],
  },
  "calcolatore-milionario-bitcoin": {
    title: "Calcolatore Milionario con Bitcoin — Quanti BTC Servono per 1 Milione? | BTCCO",
    description: "Scopri quanti Bitcoin o Satoshis devi accumulare oggi per raggiungere un patrimonio netto di 1 milione di euro nelle proiezioni future.",
    keywords: ["calcolatore milionario bitcoin","quanti bitcoin servono per essere ricchi","quanti satoshi per un milione","liberta finanziaria bitcoin","accumulare bitcoin patrimonio"],
  },
  "calcolatore-obiettivo-satoshis": {
    title: "Calcolatore Obiettivo Satoshis — Piano di Accumulo 1M, 10M o 21M | BTCCO",
    description: "Pianifica i tuoi acquisti periodici per raggiungere il club del milione di satoshis (0,01 BTC) o puntare alla meta dei 21 milioni di satoshis.",
    keywords: ["calcolatore obiettivo satoshis","accumulo satoshi piano","club 1 milione satoshi","tempo per comprare un bitcoin","stacking sats italia"],
  },
  "calcolatore-prezzo-post-halving-bitcoin": {
    title: "Calcolatore Prezzo Post-Halving Bitcoin — Moltiplicatori e Cicli Storici | BTCCO",
    description: "Proietta i potenziali picchi di prezzo del Bitcoin post-halving in base ai moltiplicatori di rendimento registrati nei cicli del 2012, 2016, 2020 e 2024.",
    keywords: ["calcolatore prezzo post halving","previsione prezzo halving bitcoin","moltiplicatore halving btc","ciclo 4 anni bitcoin calcolo","bull market halving target"],
  },
  "calcolatore-leva-finanziaria-crypto": {
    title: "Calcolatore Leva Finanziaria Crypto — Margine, Costi di Funding e PnL | BTCCO",
    description: "Simula posizioni a leva da 2x a 100x su futures crypto. Calcola margine richiesto, ROE percentuale e impatto delle commissioni di funding.",
    keywords: ["calcolatore leva finanziaria crypto","calcolo profitto trade a leva","funding rate futures calcolo","rendimento roe trading crypto","formula leva finanziaria"],
  },
  "calcolatore-commissioni-bancomat-bitcoin": {
    title: "Calcolatore Commissioni Bancomat Bitcoin — ATM vs Exchange Crypto | BTCCO",
    description: "Calcola le commissioni reali e gli spread occulti applicati dai bancomat fisici di Bitcoin (ATM) rispetto all'acquisto diretto su exchange.",
    keywords: ["calcolatore commissioni atm bitcoin","costo bancomat bitcoin italia","spread atm crypto","comprare bitcoin contanti costo","atm bitcoin vs exchange"],
  },
  "calcolatore-percentile-ricchezza-bitcoin": {
    title: "Calcolatore Percentile di Ricchezza Bitcoin — Classifica On-Chain Globale | BTCCO",
    description: "Scopri in quale percentile mondiale di possessori di Bitcoin si colloca il saldo del tuo portafoglio secondo la distribuzione pubblica on-chain.",
    keywords: ["calcolatore percentile bitcoin","classifica ricchezza bitcoin","top 1 per cento possessori bitcoin","distribuzione wallet on chain btc","dove mi colloco bitcoin"],
  },
  "calcolatore-prezzo-medio-crypto": {
    title: "Calcolatore Prezzo Medio Crypto (PMC) — Break-Even su Acquisti in Calo | BTCCO",
    description: "Calcola il nuovo Prezzo Medio di Carico (PMC) dopo acquisti al ribasso (Average Down) e identifica il livello esatto di Break-Even per uscire in pari.",
    keywords: ["calcolatore prezzo medio crypto","calcolo pmc criptovalute","average down calcolatore","abbassare prezzo medio bitcoin","punto pareggio trade"],
  },
  "calcolatore-mercato-ribassista-bitcoin": {
    title: "Calcolatore Bear Market Bitcoin — Drawdown Storici e Zone di Accumulo | BTCCO",
    description: "Modella i crolli percentuali dei precedenti mercati ribassisti del Bitcoin (-84% / -77%) e individua le aree ottimali di accumulazione ciclica.",
    keywords: ["calcolatore bear market bitcoin","minimo mercato ribassista bitcoin","quanto puo scendere bitcoin","drawdown storico ciclo bitcoin","zona accumulazione bear market"],
  },
  "confronto-commissioni-exchange-crypto": {
    title: "Confronto Commissioni Exchange Crypto — Binance, Young Platform, Coinbase | BTCCO",
    description: "Metti a confronto le commissioni di trading spot, gli ordini maker e taker dei principali exchange italiani e internazionali. Riduci i costi operativi.",
    keywords: ["confronto commissioni exchange crypto","exchange crypto piu economico","commissioni maker taker btc","binance vs young platform commissioni","risparmiare commissioni crypto"],
  },
  "modello-stock-to-flow-bitcoin": {
    title: "Modello Stock-to-Flow Bitcoin (S2F) — Scarsità e Valutazione Teorica | BTCCO",
    description: "Simulatore interattivo del modello Stock-to-Flow (S2F) di PlanB. Confronta il prezzo teorico basato sulla scarsità con la quotazione spot di mercato.",
    keywords: ["modello stock to flow bitcoin","calcolatore s2f btc italia","prezzo teorico scarsita bitcoin","planb stock to flow grafico","modello matematico bitcoin"],
  },
  "calcolatore-pensione-bitcoin": {
    title: "Calcolatore Pensione Bitcoin — Pianifica l'Indipendenza Finanziaria (FIRE) | BTCCO",
    description: "Pianifica la tua libertà finanziaria e il pensionamento anticipato (movimento FIRE) con Bitcoin, simulando tassi di prelievo annui sicuri (SWR).",
    keywords: ["calcolatore pensione bitcoin","andare in pensione con bitcoin","movimento fire criptovalute","tasso prelievo sicuro bitcoin","vivere di rendita bitcoin"],
  },
  "calcolatore-target-profitto-crypto": {
    title: "Calcolatore Target di Profitto Crypto — Piani di Uscita Scaglionati | BTCCO",
    description: "Definisci livelli scaglionati di presa di profitto (Scale-Out Take Profit) e calcola il tuo rapporto rischio/rendimento prima di aprire qualsiasi trade.",
    keywords: ["calcolatore target profitto crypto","calcolo take profit trading","uscite scaglionate crypto","rapporto rischio rendimento trading","strategia presa profitto bitcoin"],
  },
};
