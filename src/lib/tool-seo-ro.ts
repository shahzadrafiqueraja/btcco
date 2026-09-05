import type { Metadata } from "next";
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;
  const trUrl = mapping ? `${SITE}/tr/araclar/${mapping.trSlug}` : `${SITE}/tr/araclar`;
  const svUrl = mapping ? `${SITE}/sv/verktyg/${mapping.svSlug}` : `${SITE}/sv/verktyg`;
  const roUrl = `${SITE}/ro/instrumente/${roSlug}`;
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
    url: `${SITE}/ro/instrumente/${roSlug}`,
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
      url: `${SITE}/ro/despre-noi`,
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
        item: `${SITE}/ro`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Instrumente",
        item: `${SITE}/ro/instrumente`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/ro/instrumente/${roSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_RO: Record<string, ToolSEOMetaRo> = {
  "calculator-profit-bitcoin": {
    title: "Calculator Profit Bitcoin — Calculează Profitul Net & PnL | BTCCO",
    description: "Calculează profitul sau pierderea netă (PnL) pentru Bitcoin în Lei (RON) și USD cu deducerea completă a comisioanelor de schimb.",
    keywords: ["calculator profit bitcoin","calcul profit crypto","calculator pnl bitcoin","profit tranzactionare btc","randament net bitcoin"],
  },
  "calculator-dca-bitcoin": {
    title: "Calculator DCA Bitcoin — Simulare Acumulare Recurentă în BTC | BTCCO",
    description: "Simulează o strategie de acumulare recurentă (Dollar Cost Averaging - DCA) în Bitcoin folosind date istorice reale. Compară cu investiția unică.",
    keywords: ["calculator dca bitcoin","economisire lunara bitcoin","dca crypto romania","dca vs lump sum btc","strategie acumulare bitcoin"],
  },
  "convertor-satoshi-ron": {
    title: "Convertor Satoshi în RON — Cotație Live Satoshi, Bitcoin & Lei | BTCCO",
    description: "Convertește instantaneu Satoshi în Lei românești (RON), USD și Bitcoin (BTC) cu rate de schimb în timp real și tabel complet de unități.",
    keywords: ["convertor satoshi ron","cat valoreaza 1 satoshi in lei","satoshi in ron","pret satoshi azi","cati satoshi sunt intr-un bitcoin"],
  },
  "indice-frica-lacomie-bitcoin": {
    title: "Indice Frică și Lăcomie Bitcoin — Sentimentul Pieței Crypto | BTCCO",
    description: "Află indicele Fear & Greed de astăzi pentru piața criptomonedelor. Grafic istoric pe 30 de zile și niveluri strategice de cumpărare.",
    keywords: ["indice frica lacomie bitcoin","fear and greed index crypto","sentiment piata crypto","cand sa cumperi bitcoin","indicator frica crypto"],
  },
  "numaratoare-inversa-halving-bitcoin": {
    title: "Numărătoare Inversă Halving Bitcoin 2028 — Blocuri & Recompense | BTCCO",
    description: "Urmărește în direct numărătoarea inversă până la al 5-lea halving Bitcoin din 2028. Blocuri rămase și istoricul ciclurilor.",
    keywords: ["numaratoare inversa halving bitcoin","cand este urmatorul halving bitcoin","halving bitcoin 2028","recompensa bloc btc","cicluri halving bitcoin"],
  },
  "calculator-profitabilitate-mining-bitcoin": {
    title: "Calculator Profitabilitate Mining Bitcoin — Venituri ASIC & Curent | BTCCO",
    description: "Calculează veniturile și profitul net din mineritul ASIC în funcție de hashrate, consum de energie și costul curentului electric (RON/kWh).",
    keywords: ["calculator profitabilitate mining bitcoin","merita sa minezi bitcoin","profit mining asic btc","cost curent mining crypto","venit zilnic minerit bitcoin"],
  },
  "calculator-roi-crypto": {
    title: "Calculator ROI Crypto — Randamentul Investiției & Multiplicator | BTCCO",
    description: "Calculează randamentul investiției (ROI), profitul net după taxe și multiplicatorul de capital pentru tranzacțiile tale crypto.",
    keywords: ["calculator roi crypto","randament investitie criptomonede","calcul multiplicator profit btc","formula roi crypto","rentabilitate investitii cripto"],
  },
  "calculator-impozit-crypto-romania": {
    title: "Calculator Impozit Crypto România 2026 — Impozit 10% & CASS | BTCCO",
    description: "Estimează impozitul pe venit (10%) și contribuția CASS pentru câștigurile din criptomonede conform Codului Fiscal din România.",
    keywords: ["calculator impozit crypto romania","taxe criptomonede romania","impozit venit bitcoin anaf","cass crypto romania","declaratia unica criptomonede"],
  },
  "calculator-levier-pnl-crypto": {
    title: "Calculator Levier & PnL Crypto — Marjă, ROE & Finanțare | BTCCO",
    description: "Calculează profitul potențial, pierderea maximă și marja necesară pentru tranzacțiile futures cu efect de levier de la 2x la 100x.",
    keywords: ["calculator levier pnl crypto","calcul levier trading futures","marja necesara tranzactionare","roe futures crypto","calculator profit levier bitcoin"],
  },
  "daca-as-fi-cumparat-bitcoin": {
    title: "Dacă aș fi Cumpărat Bitcoin Atunci? — Randament Istoric | BTCCO",
    description: "Vezi ce valoare ar avea astăzi o investiție istorică de 100 $ sau 1.000 $ în Bitcoin făcută între 2011 și 2024.",
    keywords: ["daca as fi cumparat bitcoin","cat valora bitcoin in trecut","masina timpului bitcoin","1000 dolari in bitcoin 2015","randament istoric btc"],
  },
  "calculator-lichidare-crypto": {
    title: "Calculator Lichidare Crypto — Preț Lichidare Long & Short | BTCCO",
    description: "Află prețul exact de lichidare și distanța de siguranță pentru pozițiile tale de tranzacționare în levier pe burse precum Binance sau Bybit.",
    keywords: ["calculator lichidare crypto","pret lichidare futures btc","cum sa eviti lichidarea crypto","marja izolata calcul lichidare","distanta lichidare levier"],
  },
  "calculator-randament-staking-crypto": {
    title: "Calculator Randament Staking Crypto — Venit Pasiv & Dobândă APY | BTCCO",
    description: "Calculează dobânda compusă (APY) și venitul pasiv generat din staking pentru Ethereum, Solana, Cardano și alte protocoale Proof-of-Stake.",
    keywords: ["calculator randament staking crypto","venit pasiv staking criptomonede","dobanda compusa apy staking","staking ethereum solana","calcul profit staking"],
  },
  "calculator-cagr-bitcoin": {
    title: "Calculator CAGR Bitcoin — Rata Anuală Compusă de Creștere | BTCCO",
    description: "Măsoară rata anuală compusă de creștere (CAGR) a Bitcoinului și compară performanța sa cu aurul, acțiunile BET și S&P 500.",
    keywords: ["calculator cagr bitcoin","rata anuala compusa btc","randament mediu anual bitcoin","bitcoin vs aur actiuni","cagr investitii crypto"],
  },
  "calculator-marime-pozitie-crypto": {
    title: "Calculator Mărime Poziție Crypto — Managementul Riscului & Stop Loss | BTCCO",
    description: "Calculează mărimea optimă a poziției și riscul maxim pe tranzacție pe baza balanței contului și a distanței până la stop-loss.",
    keywords: ["calculator marime pozitie crypto","managementul riscului trading","calcul stop loss btc","position sizing crypto","cat sa risti pe un trade"],
  },
  "calculator-valoare-viitoare-bitcoin": {
    title: "Calculator Valoare Viitoare Bitcoin — Proiecție Portofoliu | BTCCO",
    description: "Estimează valoarea viitoare a portofoliului tău la diferite ținte de preț: dacă Bitcoin atinge 200.000 $, 500.000 $ sau 1 milion USD.",
    keywords: ["calculator valoare viitoare bitcoin","proiectie pret bitcoin","daca bitcoin ajunge la 1 milion","valoare portofoliu btc viitor","tinte pret bitcoin"],
  },
  "calculator-portofoliu-crypto": {
    title: "Calculator Portofoliu Crypto — Alocare Active & PnL Nerealizat | BTCCO",
    description: "Monitorizează-ți portofoliul crypto fără a conecta un portofel: alocarea activelor, valoarea totală și profitul/pierderea nerealizată.",
    keywords: ["calculator portofoliu crypto","urmarire portofoliu criptomonede","alocare active btc eth","valoare totala portofoliu crypto","pnl nerealizat crypto"],
  },
  "convertor-valutar-bitcoin-ron": {
    title: "Convertor Valutar Bitcoin RON — Curs Live BTC/RON | BTCCO",
    description: "Convertește Bitcoin în Lei românești (RON), Euro și USD cu cele mai recente cotații de piață preluate în timp real.",
    keywords: ["convertor valutar bitcoin ron","1 bitcoin in lei","curs btc ron live","pret bitcoin ron azi","cumpara bitcoin cu lei curs"],
  },
  "convertor-unitati-bitcoin": {
    title: "Convertor Unități Bitcoin — BTC, mBTC, Bits & Satoshi | BTCCO",
    description: "Convertește instantaneu între toate subdiviziunile Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.",
    keywords: ["convertor unitati bitcoin","subdiviziuni bitcoin","ce este un satoshi","conversie biti bitcoin","tabel unitati btc"],
  },
  "convertor-hashrate-bitcoin": {
    title: "Convertor Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s & EH/s | BTCCO",
    description: "Convertește puterea de calcul pentru mineritul Bitcoin între unități: Hash/s, Kilo, Mega, Giga, Tera, Peta și Exahash.",
    keywords: ["convertor hashrate bitcoin","putere minerit conversie","th s in eh s","ce inseamna hashrate","unitati de masura minerit"],
  },
  "calculator-taxe-tranzactie-bitcoin": {
    title: "Calculator Taxe Tranzacție Bitcoin (Mempool) — sat/vB Recomandat | BTCCO",
    description: "Află taxele de rețea optime în sat/vB din mempool pentru tranzacții Bitcoin rapide, medii sau economice.",
    keywords: ["calculator taxe tranzactie bitcoin","taxa mempool btc live","sat per vb recomandat","comision transfer bitcoin","cat costa sa trimiti bitcoin"],
  },
  "validator-adrese-bitcoin": {
    title: "Validator Adrese Bitcoin — Legacy, SegWit, Bech32 & Taproot | BTCCO",
    description: "Verifică sintaxa și formatul adreselor Bitcoin (Base58, Bech32, Taproot) înainte de a trimite fonduri.",
    keywords: ["validator adrese bitcoin","verificare adresa btc","adresa bitcoin valida","format adresa taproot segwit","cum verifici adresa bitcoin"],
  },
  "grafic-curcubeu-bitcoin": {
    title: "Grafic Curcubeu Bitcoin (Rainbow Chart) — Cicluri & Evaluare | BTCCO",
    description: "Analizează ciclurile de piață pe termen lung și zonele strategice de acumulare prin benzi colorate logaritmice.",
    keywords: ["grafic curcubeu bitcoin","rainbow chart btc romania","evaluare cicluri bitcoin","zona de cumparare bitcoin","model logaritmic pret btc"],
  },
  "calculator-maxim-istoric-ath-bitcoin": {
    title: "Calculator ATH Bitcoin — Declin & Creștere Necesară | BTCCO",
    description: "Calculează scăderea procentuală față de maximul istoric (ATH) și creșterea necesară pentru atingerea unui nou record.",
    keywords: ["calculator ath bitcoin","cat a scazut bitcoin din ath","declin maxim istoric btc","crestere necesara nou ath","pret all time high bitcoin"],
  },
  "calculator-inflatie-bitcoin": {
    title: "Calculator Inflație Bitcoin — Emisiune BTC vs Depreciere Fiat | BTCCO",
    description: "Compară rata de emisiune matematic descrescătoare a Bitcoinului cu deprecierea puterii de cumpărare a monedelor fiat.",
    keywords: ["calculator inflatie bitcoin","rata de inflatie btc","devalorizare bani fiat vs btc","politica monetara bitcoin","protectie impotriva inflatiei crypto"],
  },
  "calculator-milionar-bitcoin": {
    title: "Calculator Milionar Bitcoin — Câți BTC Îți Trebuie? | BTCCO",
    description: "Calculează exact cât Bitcoin trebuie să deții pentru a deveni milionar în Lei (RON) sau Dolari (USD) în viitor.",
    keywords: ["calculator milionar bitcoin","cati bitcoin trebuie sa ai ca sa fii milionar","independenta financiara btc","cum devii milionar cu crypto","milionar in lei btc"],
  },
  "calculator-obiectiv-satoshi": {
    title: "Calculator Obiectiv Satoshi — Planul pentru 1 Milion de Sats | BTCCO",
    description: "Stabilește-ți un plan de economisire pentru a intra în Clubul Celor 1 Milion de Satoshi (0,01 BTC) sau mai mult.",
    keywords: ["calculator obiectiv satoshi","plan economisire satoshi","1 milion satoshi club","stacking sats romania","economii in satoshi"],
  },
  "calculator-pret-post-halving-bitcoin": {
    title: "Calculator Preț Post-Halving Bitcoin — Multiplicatori Istorici | BTCCO",
    description: "Estimează potențialul de creștere al prețului la 6, 12 și 18 luni după halving pe baza multiplicatorilor ciclurilor trecute.",
    keywords: ["calculator pret post halving bitcoin","efectul halvingului asupra pretului","multiplicator pret btc halving","top de ciclu bitcoin predictie","crestere pret dupa halving"],
  },
  "calculator-tinta-profit-take-profit": {
    title: "Calculator Țintă de Profit Crypto — Nivel Take Profit & Randament | BTCCO",
    description: "Calculează exact prețul de ieșire și nivelul de Take Profit necesar pentru a-ți atinge obiectivul financiar pe orice criptomonedă.",
    keywords: ["calculator tinta profit crypto","calculator take profit bitcoin","pret iesire tranzactie crypto","calcul tinta profit btc","strategie take profit crypto"],
  },
  "calculator-comisioane-bancomat-bitcoin": {
    title: "Calculator Comisioane ATM Bitcoin — Bancomat vs Bursă | BTCCO",
    description: "Calculează comisioanele reale și marja de curs percepute la cumpărarea de Bitcoin cu numerar de la bancomatele fizice (BTM).",
    keywords: ["calculator comisioane bancomat bitcoin","comisioane atm crypto romania","cumparare btc numerar costuri","btm vs bursa comisioane","marja de schimb atm bitcoin"],
  },
  "calculator-percentila-bogatie-bitcoin": {
    title: "Calculator Percentilă Avuție Bitcoin — Date On-Chain | BTCCO",
    description: "Află în ce percentilă globală te situezi în rândul deținătorilor de Bitcoin pe baza distribuției reale a adreselor din blockchain.",
    keywords: ["calculator percentila bogatie bitcoin","cat de bogat esti in bitcoin","top 1 la suta detinatori bitcoin","distributie adrese btc on chain","clasament posesori crypto"],
  },
  "calculator-scadere-pret-mediu-crypto": {
    title: "Calculator Scădere Preț Mediu Crypto — Noul Preț Mediu & Break-Even | BTCCO",
    description: "Calculează noul preț mediu ponderat de intrare și pragul de break-even atunci când cumperi suplimentar în scădere.",
    keywords: ["calculator scadere pret mediu crypto","average down crypto calculator","pret mediu de cumparare btc","break even trading criptomonede","cumparare pe corectie calculator"],
  },
  "calculator-piata-bear-minim-bitcoin": {
    title: "Calculator Minim Piață Bear Bitcoin — Corecții Istorice | BTCCO",
    description: "Analizează declinurile istorice ale piețelor bear precedente (-84%, -77%) pentru a estima nivelul potențial de minim.",
    keywords: ["calculator piata bear minim bitcoin","cat de jos poate scadea bitcoin","declin istoric btc bear market","fund de piata crypto","zona de suport bear market"],
  },
  "calculator-comisioane-burse-crypto": {
    title: "Calculator Comisioane Burse Crypto — Maker, Taker & Spread | BTCCO",
    description: "Compară comisioanele maker/taker și spread-urile de tranzacționare între principalele burse crypto pentru a economisi bani.",
    keywords: ["calculator comisioane burse crypto","cea mai ieftina bursa crypto romania","comision maker taker btc","taxe tranzactionare crypto comparatie","comisioane binance bybit kraken"],
  },
  "model-stock-to-flow-bitcoin": {
    title: "Model Stock-to-Flow (S2F) Bitcoin — Raritate & Valoare Teoretică | BTCCO",
    description: "Evaluează modelul clasic Stock-to-Flow al lui PlanB și proiecțiile de preț bazate pe raportul dintre stoc și fluxul anual.",
    keywords: ["model stock to flow bitcoin","s2f btc romania","raritate bitcoin stock to flow","proiectie planb pret btc","model matematic pret bitcoin"],
  },
  "calculator-pensie-fire-bitcoin": {
    title: "Calculator Pensie & FIRE Bitcoin — Independență Financiară | BTCCO",
    description: "Calculează de câți Bitcoin ai nevoie pentru a te pensiona anticipat (FIRE) pe baza unei rate sigure de retragere anuală.",
    keywords: ["calculator pensie fire bitcoin","independenta financiara cu bitcoin","pensionare anticipata fire crypto","cati btc iti trebuie pentru pensie","strategie retragere bitcoin"],
  },
};
