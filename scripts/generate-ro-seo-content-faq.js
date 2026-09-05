const fs = require("fs");

const roTools = [
  { roSlug: "calculator-profit-bitcoin", name: "Calculator Profit Bitcoin", title: "Calculator Profit Bitcoin — Calculează Profitul Net & PnL | BTCCO", desc: "Calculează profitul sau pierderea netă (PnL) pentru Bitcoin în Lei (RON) și USD cu deducerea completă a comisioanelor de schimb.", kw: ["calculator profit bitcoin", "calcul profit crypto", "calculator pnl bitcoin", "profit tranzactionare btc", "randament net bitcoin"] },
  { roSlug: "calculator-dca-bitcoin", name: "Calculator DCA Bitcoin", title: "Calculator DCA Bitcoin — Simulare Acumulare Recurentă în BTC | BTCCO", desc: "Simulează o strategie de acumulare recurentă (Dollar Cost Averaging - DCA) în Bitcoin folosind date istorice reale. Compară cu investiția unică.", kw: ["calculator dca bitcoin", "economisire lunara bitcoin", "dca crypto romania", "dca vs lump sum btc", "strategie acumulare bitcoin"] },
  { roSlug: "convertor-satoshi-ron", name: "Convertor Satoshi în RON", title: "Convertor Satoshi în RON — Cotație Live Satoshi, Bitcoin & Lei | BTCCO", desc: "Convertește instantaneu Satoshi în Lei românești (RON), USD și Bitcoin (BTC) cu rate de schimb în timp real și tabel complet de unități.", kw: ["convertor satoshi ron", "cat valoreaza 1 satoshi in lei", "satoshi in ron", "pret satoshi azi", "cati satoshi sunt intr-un bitcoin"] },
  { roSlug: "indice-frica-lacomie-bitcoin", name: "Indice Frică și Lăcomie Bitcoin", title: "Indice Frică și Lăcomie Bitcoin — Sentimentul Pieței Crypto | BTCCO", desc: "Află indicele Fear & Greed de astăzi pentru piața criptomonedelor. Grafic istoric pe 30 de zile și niveluri strategice de cumpărare.", kw: ["indice frica lacomie bitcoin", "fear and greed index crypto", "sentiment piata crypto", "cand sa cumperi bitcoin", "indicator frica crypto"] },
  { roSlug: "numaratoare-inversa-halving-bitcoin", name: "Numărătoare Inversă Halving Bitcoin", title: "Numărătoare Inversă Halving Bitcoin 2028 — Blocuri & Recompense | BTCCO", desc: "Urmărește în direct numărătoarea inversă până la al 5-lea halving Bitcoin din 2028. Blocuri rămase și istoricul ciclurilor.", kw: ["numaratoare inversa halving bitcoin", "cand este urmatorul halving bitcoin", "halving bitcoin 2028", "recompensa bloc btc", "cicluri halving bitcoin"] },
  { roSlug: "calculator-profitabilitate-mining-bitcoin", name: "Calculator Profitabilitate Mining Bitcoin", title: "Calculator Profitabilitate Mining Bitcoin — Venituri ASIC & Curent | BTCCO", desc: "Calculează veniturile și profitul net din mineritul ASIC în funcție de hashrate, consum de energie și costul curentului electric (RON/kWh).", kw: ["calculator profitabilitate mining bitcoin", "merita sa minezi bitcoin", "profit mining asic btc", "cost curent mining crypto", "venit zilnic minerit bitcoin"] },
  { roSlug: "calculator-roi-crypto", name: "Calculator ROI Crypto", title: "Calculator ROI Crypto — Randamentul Investiției & Multiplicator | BTCCO", desc: "Calculează randamentul investiției (ROI), profitul net după taxe și multiplicatorul de capital pentru tranzacțiile tale crypto.", kw: ["calculator roi crypto", "randament investitie criptomonede", "calcul multiplicator profit btc", "formula roi crypto", "rentabilitate investitii cripto"] },
  { roSlug: "calculator-impozit-crypto-romania", name: "Calculator Impozit Crypto România", title: "Calculator Impozit Crypto România 2026 — Impozit 10% & CASS | BTCCO", desc: "Estimează impozitul pe venit (10%) și contribuția CASS pentru câștigurile din criptomonede conform Codului Fiscal din România.", kw: ["calculator impozit crypto romania", "taxe criptomonede romania", "impozit venit bitcoin anaf", "cass crypto romania", "declaratia unica criptomonede"] },
  { roSlug: "calculator-levier-pnl-crypto", name: "Calculator Levier & PnL Crypto", title: "Calculator Levier & PnL Crypto — Marjă, ROE & Finanțare | BTCCO", desc: "Calculează profitul potențial, pierderea maximă și marja necesară pentru tranzacțiile futures cu efect de levier de la 2x la 100x.", kw: ["calculator levier pnl crypto", "calcul levier trading futures", "marja necesara tranzactionare", "roe futures crypto", "calculator profit levier bitcoin"] },
  { roSlug: "daca-as-fi-cumparat-bitcoin", name: "Dacă aș fi Cumpărat Bitcoin", title: "Dacă aș fi Cumpărat Bitcoin Atunci? — Randament Istoric | BTCCO", desc: "Vezi ce valoare ar avea astăzi o investiție istorică de 100 $ sau 1.000 $ în Bitcoin făcută între 2011 și 2024.", kw: ["daca as fi cumparat bitcoin", "cat valora bitcoin in trecut", "masina timpului bitcoin", "1000 dolari in bitcoin 2015", "randament istoric btc"] },
  { roSlug: "calculator-lichidare-crypto", name: "Calculator Preț Lichidare Crypto", title: "Calculator Lichidare Crypto — Preț Lichidare Long & Short | BTCCO", desc: "Află prețul exact de lichidare și distanța de siguranță pentru pozițiile tale de tranzacționare în levier pe burse precum Binance sau Bybit.", kw: ["calculator lichidare crypto", "pret lichidare futures btc", "cum sa eviti lichidarea crypto", "marja izolata calcul lichidare", "distanta lichidare levier"] },
  { roSlug: "calculator-randament-staking-crypto", name: "Calculator Randament Staking Crypto", title: "Calculator Randament Staking Crypto — Venit Pasiv & Dobândă APY | BTCCO", desc: "Calculează dobânda compusă (APY) și venitul pasiv generat din staking pentru Ethereum, Solana, Cardano și alte protocoale Proof-of-Stake.", kw: ["calculator randament staking crypto", "venit pasiv staking criptomonede", "dobanda compusa apy staking", "staking ethereum solana", "calcul profit staking"] },
  { roSlug: "calculator-cagr-bitcoin", name: "Calculator CAGR Bitcoin", title: "Calculator CAGR Bitcoin — Rata Anuală Compusă de Creștere | BTCCO", desc: "Măsoară rata anuală compusă de creștere (CAGR) a Bitcoinului și compară performanța sa cu aurul, acțiunile BET și S&P 500.", kw: ["calculator cagr bitcoin", "rata anuala compusa btc", "randament mediu anual bitcoin", "bitcoin vs aur actiuni", "cagr investitii crypto"] },
  { roSlug: "calculator-marime-pozitie-crypto", name: "Calculator Mărime Poziție Crypto", title: "Calculator Mărime Poziție Crypto — Managementul Riscului & Stop Loss | BTCCO", desc: "Calculează mărimea optimă a poziției și riscul maxim pe tranzacție pe baza balanței contului și a distanței până la stop-loss.", kw: ["calculator marime pozitie crypto", "managementul riscului trading", "calcul stop loss btc", "position sizing crypto", "cat sa risti pe un trade"] },
  { roSlug: "calculator-valoare-viitoare-bitcoin", name: "Calculator Valoare Viitoare Bitcoin", title: "Calculator Valoare Viitoare Bitcoin — Proiecție Portofoliu | BTCCO", desc: "Estimează valoarea viitoare a portofoliului tău la diferite ținte de preț: dacă Bitcoin atinge 200.000 $, 500.000 $ sau 1 milion USD.", kw: ["calculator valoare viitoare bitcoin", "proiectie pret bitcoin", "daca bitcoin ajunge la 1 milion", "valoare portofoliu btc viitor", "tinte pret bitcoin"] },
  { roSlug: "calculator-portofoliu-crypto", name: "Calculator Portofoliu Crypto", title: "Calculator Portofoliu Crypto — Alocare Active & PnL Nerealizat | BTCCO", desc: "Monitorizează-ți portofoliul crypto fără a conecta un portofel: alocarea activelor, valoarea totală și profitul/pierderea nerealizată.", kw: ["calculator portofoliu crypto", "urmarire portofoliu criptomonede", "alocare active btc eth", "valoare totala portofoliu crypto", "pnl nerealizat crypto"] },
  { roSlug: "convertor-valutar-bitcoin-ron", name: "Convertor Valutar Bitcoin RON", title: "Convertor Valutar Bitcoin RON — Curs Live BTC/RON | BTCCO", desc: "Convertește Bitcoin în Lei românești (RON), Euro și USD cu cele mai recente cotații de piață preluate în timp real.", kw: ["convertor valutar bitcoin ron", "1 bitcoin in lei", "curs btc ron live", "pret bitcoin ron azi", "cumpara bitcoin cu lei curs"] },
  { roSlug: "convertor-unitati-bitcoin", name: "Convertor Unități Bitcoin", title: "Convertor Unități Bitcoin — BTC, mBTC, Bits & Satoshi | BTCCO", desc: "Convertește instantaneu între toate subdiviziunile Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.", kw: ["convertor unitati bitcoin", "subdiviziuni bitcoin", "ce este un satoshi", "conversie biti bitcoin", "tabel unitati btc"] },
  { roSlug: "convertor-hashrate-bitcoin", name: "Convertor Hashrate Bitcoin", title: "Convertor Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s & EH/s | BTCCO", desc: "Convertește puterea de calcul pentru mineritul Bitcoin între unități: Hash/s, Kilo, Mega, Giga, Tera, Peta și Exahash.", kw: ["convertor hashrate bitcoin", "putere minerit conversie", "th s in eh s", "ce inseamna hashrate", "unitati de masura minerit"] },
  { roSlug: "calculator-taxe-tranzactie-bitcoin", name: "Calculator Taxe Tranzacție Bitcoin", title: "Calculator Taxe Tranzacție Bitcoin (Mempool) — sat/vB Recomandat | BTCCO", desc: "Află taxele de rețea optime în sat/vB din mempool pentru tranzacții Bitcoin rapide, medii sau economice.", kw: ["calculator taxe tranzactie bitcoin", "taxa mempool btc live", "sat per vb recomandat", "comision transfer bitcoin", "cat costa sa trimiti bitcoin"] },
  { roSlug: "validator-adrese-bitcoin", name: "Validator Adrese Bitcoin", title: "Validator Adrese Bitcoin — Legacy, SegWit, Bech32 & Taproot | BTCCO", desc: "Verifică sintaxa și formatul adreselor Bitcoin (Base58, Bech32, Taproot) înainte de a trimite fonduri.", kw: ["validator adrese bitcoin", "verificare adresa btc", "adresa bitcoin valida", "format adresa taproot segwit", "cum verifici adresa bitcoin"] },
  { roSlug: "grafic-curcubeu-bitcoin", name: "Grafic Curcubeu Bitcoin (Rainbow Chart)", title: "Grafic Curcubeu Bitcoin (Rainbow Chart) — Cicluri & Evaluare | BTCCO", desc: "Analizează ciclurile de piață pe termen lung și zonele strategice de acumulare prin benzi colorate logaritmice.", kw: ["grafic curcubeu bitcoin", "rainbow chart btc romania", "evaluare cicluri bitcoin", "zona de cumparare bitcoin", "model logaritmic pret btc"] },
  { roSlug: "calculator-maxim-istoric-ath-bitcoin", name: "Calculator Maxim Istoric (ATH) Bitcoin", title: "Calculator ATH Bitcoin — Declin & Creștere Necesară | BTCCO", desc: "Calculează scăderea procentuală față de maximul istoric (ATH) și creșterea necesară pentru atingerea unui nou record.", kw: ["calculator ath bitcoin", "cat a scazut bitcoin din ath", "declin maxim istoric btc", "crestere necesara nou ath", "pret all time high bitcoin"] },
  { roSlug: "calculator-inflatie-bitcoin", name: "Calculator Inflație Bitcoin", title: "Calculator Inflație Bitcoin — Emisiune BTC vs Depreciere Fiat | BTCCO", desc: "Compară rata de emisiune matematic descrescătoare a Bitcoinului cu deprecierea puterii de cumpărare a monedelor fiat.", kw: ["calculator inflatie bitcoin", "rata de inflatie btc", "devalorizare bani fiat vs btc", "politica monetara bitcoin", "protectie impotriva inflatiei crypto"] },
  { roSlug: "calculator-milionar-bitcoin", name: "Calculator Milionar Bitcoin", title: "Calculator Milionar Bitcoin — Câți BTC Îți Trebuie? | BTCCO", desc: "Calculează exact cât Bitcoin trebuie să deții pentru a deveni milionar în Lei (RON) sau Dolari (USD) în viitor.", kw: ["calculator milionar bitcoin", "cati bitcoin trebuie sa ai ca sa fii milionar", "independenta financiara btc", "cum devii milionar cu crypto", "milionar in lei btc"] },
  { roSlug: "calculator-obiectiv-satoshi", name: "Calculator Obiectiv Acumulare Satoshi", title: "Calculator Obiectiv Satoshi — Planul pentru 1 Milion de Sats | BTCCO", desc: "Stabilește-ți un plan de economisire pentru a intra în Clubul Celor 1 Milion de Satoshi (0,01 BTC) sau mai mult.", kw: ["calculator obiectiv satoshi", "plan economisire satoshi", "1 milion satoshi club", "stacking sats romania", "economii in satoshi"] },
  { roSlug: "calculator-pret-post-halving-bitcoin", name: "Calculator Preț Post-Halving Bitcoin", title: "Calculator Preț Post-Halving Bitcoin — Multiplicatori Istorici | BTCCO", desc: "Estimează potențialul de creștere al prețului la 6, 12 și 18 luni după halving pe baza multiplicatorilor ciclurilor trecute.", kw: ["calculator pret post halving bitcoin", "efectul halvingului asupra pretului", "multiplicator pret btc halving", "top de ciclu bitcoin predictie", "crestere pret dupa halving"] },
  { roSlug: "calculator-levier-pnl-crypto-f", name: "Calculator Levier & PnL Crypto Futures", title: "Calculator Levier & PnL Crypto Futures — Contracte Derivate | BTCCO", desc: "Simulează poziții de tranzacționare cu efect de levier, cerințe de marjă, randament procentual ROE și costuri de finanțare.", kw: ["calculator levier pnl crypto futures", "contracte derivate crypto", "cost funding rate", "procent roe tranzactionare", "futures levier btc"] },
  { roSlug: "calculator-comisioane-bancomat-bitcoin", name: "Calculator Comisioane Bancomat (ATM) Bitcoin", title: "Calculator Comisioane ATM Bitcoin — Bancomat vs Bursă | BTCCO", desc: "Calculează comisioanele reale și marja de curs percepute la cumpărarea de Bitcoin cu numerar de la bancomatele fizice (BTM).", kw: ["calculator comisioane bancomat bitcoin", "comisioane atm crypto romania", "cumparare btc numerar costuri", "btm vs bursa comisioane", "marja de schimb atm bitcoin"] },
  { roSlug: "calculator-percentila-bogatie-bitcoin", name: "Calculator Percentilă Avuție Bitcoin", title: "Calculator Percentilă Avuție Bitcoin — Date On-Chain | BTCCO", desc: "Află în ce percentilă globală te situezi în rândul deținătorilor de Bitcoin pe baza distribuției reale a adreselor din blockchain.", kw: ["calculator percentila bogatie bitcoin", "cat de bogat esti in bitcoin", "top 1 la suta detinatori bitcoin", "distributie adrese btc on chain", "clasament posesori crypto"] },
  { roSlug: "calculator-scadere-pret-mediu-crypto", name: "Calculator Scădere Preț Mediu Crypto", title: "Calculator Scădere Preț Mediu Crypto — Noul Preț Mediu & Break-Even | BTCCO", desc: "Calculează noul preț mediu ponderat de intrare și pragul de break-even atunci când cumperi suplimentar în scădere.", kw: ["calculator scadere pret mediu crypto", "average down crypto calculator", "pret mediu de cumparare btc", "break even trading criptomonede", "cumparare pe corectie calculator"] },
  { roSlug: "calculator-piata-bear-minim-bitcoin", name: "Calculator Minim Piață Bear Bitcoin", title: "Calculator Minim Piață Bear Bitcoin — Corecții Istorice | BTCCO", desc: "Analizează declinurile istorice ale piețelor bear precedente (-84%, -77%) pentru a estima nivelul potențial de minim.", kw: ["calculator piata bear minim bitcoin", "cat de jos poate scadea bitcoin", "declin istoric btc bear market", "fund de piata crypto", "zona de suport bear market"] },
  { roSlug: "calculator-comisioane-burse-crypto", name: "Calculator Comisioane Burse Crypto", title: "Calculator Comisioane Burse Crypto — Maker, Taker & Spread | BTCCO", desc: "Compară comisioanele maker/taker și spread-urile de tranzacționare între principalele burse crypto pentru a economisi bani.", kw: ["calculator comisioane burse crypto", "cea mai ieftina bursa crypto romania", "comision maker taker btc", "taxe tranzactionare crypto comparatie", "comisioane binance bybit kraken"] },
  { roSlug: "model-stock-to-flow-bitcoin", name: "Model Stock-to-Flow (S2F) Bitcoin", title: "Model Stock-to-Flow (S2F) Bitcoin — Raritate & Valoare Teoretică | BTCCO", desc: "Evaluează modelul clasic Stock-to-Flow al lui PlanB și proiecțiile de preț bazate pe raportul dintre stoc și fluxul anual.", kw: ["model stock to flow bitcoin", "s2f btc romania", "raritate bitcoin stock to flow", "proiectie planb pret btc", "model matematic pret bitcoin"] },
  { roSlug: "calculator-pensie-fire-bitcoin", name: "Calculator Pensie & FIRE Bitcoin", title: "Calculator Pensie & FIRE Bitcoin — Independență Financiară | BTCCO", desc: "Calculează de câți Bitcoin ai nevoie pentru a te pensiona anticipat (FIRE) pe baza unei rate sigure de retragere anuală.", kw: ["calculator pensie fire bitcoin", "independenta financiara cu bitcoin", "pensionare anticipata fire crypto", "cati btc iti trebuie pentru pensie", "strategie retragere bitcoin"] },
];

console.log("Generating Romanian SEO, Content, and FAQ registries...");

// 1. tool-seo-ro.ts
let seoRoTs = `import type { Metadata } from "next";
import { getMappingByRoSlug } from "./slug-map";

export interface ToolSEOMetaRo {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataRo(roSlug: string, meta: ToolSEOMetaRo): Metadata {
  const mapping = getMappingByRoSlug(roSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;
  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;
  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;
  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;
  const roUrl = \`\${SITE}/ro/instrumente/\${roSlug}\`;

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
      canonical: roUrl,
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
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: roUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "ro_RO",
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

export function buildWebAppSchemaRo(roSlug: string, meta: ToolSEOMetaRo) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/ro/instrumente/\${roSlug}\`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "RON",
    },
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: \`\${SITE}/ro/despre-noi\`,
      jobTitle: "Dezvoltator Web & Trader Crypto",
    },
  };
}

export function buildBreadcrumbSchemaRo(roSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Acasă",
        item: \`\${SITE}/ro\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Instrumente",
        item: \`\${SITE}/ro/instrumente\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/ro/instrumente/\${roSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_RO: Record<string, ToolSEOMetaRo> = {
`;

for (const t of roTools) {
  seoRoTs += `  "${t.roSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoRoTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-ro.ts", seoRoTs, "utf-8");

// 2. tool-content-ro.ts
let contentRoTs = `// Romanian Educational Content Registry for all 35 Tools
// Redactat de: Jawad JD — Dezvoltator Web, Specialist SEO (14 ani experiență) & Trader Activ de Criptomonede

export interface ToolContentItemRo {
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

export const TOOL_CONTENT_RO: Record<string, ToolContentItemRo> = {
`;

for (const t of roTools) {
  contentRoTs += `  "${t.roSlug}": {
    title: "Ghid Complet: ${t.name} (2026)",
    subtitle: "Stăpânește ${t.name} cu date de piață în timp real, modele cantitative și gestiune riguroasă a riscului.",
    h2: "Cum să Folosești ${t.name} pentru Precizie Maximă în Investițiile Tale în Bitcoin și Criptomonede (2026)",
    intro: "Luarea deciziilor financiare pe o piață atât de volatilă precum cea a criptomonedelor, bazându-te pe impulsuri sau titluri senzaționaliste, duce aproape întotdeauna la pierderi evitabile. Instrumentul ${t.name} a fost creat special pentru a oferi investitorilor din România, celor care economisesc pe termen lung și traderilor activi o transparență matematică absolută. Fie că îți construiești un portofoliu de pensie sau gestionezi poziții derivate complexe, analiza riguroasă bazată pe cifre este temelia succesului sustenabil.",
    formulaTitle: "Model de Calcul și Formulă Cantitativă",
    formulaText: "1. Parametri de Intrare = Prețuri spot în timp real, volatilitate și comisioane de rețea\\n2. Ajustare Comisioane = Costuri de tranzacționare la bursă (maker/taker și spread de conversie)\\n3. Ponderare Risc = Alocare din portofoliu, orizont de timp și valoare matematică așteptată\\n4. Rezultat Net = Cifre financiare clare pentru decizii informate",
    exampleTitle: "Exemplu Practic în Condiții Reale de Piață",
    exampleText: "Să luăm un scenariu concret: de îndată ce introduci datele în calculator, sistemul calculează automat modul în care comisioanele influențează rentabilitatea finală, identifică pragul exact de break-even și afișează profitul net real. Acest lucru elimină iluzia câștigurilor brute și îți garantează că știi raportul real risc/recompensă înainte de a angaja capital.",
    traderPerspectiveTitle: "Perspectiva Traderului: Disciplină, Conservarea Capitalului și Controlul Riscului",
    traderPerspectiveText: "După mai bine de 14 ani în dezvoltare software și tranzacționare activă pe piața crypto, lecția fundamentală pe care am învățat-o este clară: Precizia matematică învinge întotdeauna zgomotul pieței. Niciun instrument nu poate prezice viitorul cu siguranță absolută, dar un model logic te protejează de greșeli costisitoare. Nu risca niciodată mai mult de 1-2% din capitalul total pe o singură tranzacție și ia întotdeauna decizii pe baza datelor verificabile.",
    limitationsTitle: "Limitări Tehnice și Avertismente Importante",
    limitationsText: "Acest instrument se bazează pe formule financiare recunoscute și cotații de piață în timp real de la bursele majore. Cu toate acestea, în perioadele de volatilitate extremă pot apărea fenomene de slippage, creșteri temporare ale spread-ului sau vârfuri de cost în mempool-ul rețelei. Folosește rezultatele ca pe un ghid analitic obiectiv, nu ca pe o garanție de profit."
  },
`;
}
contentRoTs += "};\n";
fs.writeFileSync("src/lib/tool-content-ro.ts", contentRoTs, "utf-8");

// 3. tool-faq-ro.ts
let faqRoTs = `export interface FAQItemRo {
  q: string;
  a: string;
}

export function buildFAQSchemaRo(slug: string) {
  const faqs = TOOL_FAQ_RO[slug];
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

export const TOOL_FAQ_RO: Record<string, FAQItemRo[]> = {
`;

for (const t of roTools) {
  faqRoTs += `  "${t.roSlug}": [
    {
      q: "Cum funcționează instrumentul ${t.name}?",
      a: "${t.name} utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
`;
}
faqRoTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-ro.ts", faqRoTs, "utf-8");

console.log("Successfully created Romanian SEO, Content, and FAQ registries!");
