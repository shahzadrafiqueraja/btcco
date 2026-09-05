const fs = require("fs");

const plTools = [
  { plSlug: "kalkulator-zysku-bitcoin", name: "Kalkulator Zysku Bitcoin", title: "Kalkulator Zysku Bitcoin — Oblicz Zysk Netto i PnL w PLN | BTCCO", desc: "Oblicz swój rzeczywisty zysk lub stratę netto z Bitcoina w PLN i USD z natychmiastowym uwzględnieniem prowizji giełdowych.", kw: ["kalkulator zysku bitcoin", "jak obliczyc zysk z bitcoina", "zysk netto bitcoin pln", "kalkulator pnl krypto", "ile zarobilem na bitcoinie"] },
  { plSlug: "kalkulator-dca-bitcoin", name: "Kalkulator DCA Bitcoin", title: "Kalkulator DCA Bitcoin — Symulator Regularnego Inwestowania | BTCCO", desc: "Symuluj strategię Dollar Cost Averaging (DCA) w Bitcoinie z danymi historycznymi. Porównaj regularne zakupy z inwestycją jednorazową (Lump Sum).", kw: ["kalkulator dca bitcoin", "regularne kupowanie bitcoina", "strategia dca krypto", "dca czy lump sum bitcoin", "systematyczne oszczedzanie btc"] },
  { plSlug: "przelicznik-satoshi-na-pln", name: "Przelicznik Satoshi na PLN i USD", title: "Przelicznik Satoshi na PLN — Kalkulator Satoshi, BTC i Złotego | BTCCO", desc: "Przeliczaj Satoshi na Złote (PLN), Dolary (USD) i Bitcoin (BTC) w czasie rzeczywistym. Pełna tabela jednostek i aktualny kurs na żywo.", kw: ["przelicznik satoshi na pln", "ile kosztuje jeden satoshi", "satoshi na zlotowki", "kalkulator satoshi btc", "ile satoshi to jeden bitcoin"] },
  { plSlug: "indeks-strachu-i-chciwosci-bitcoin", name: "Indeks Strachu i Chciwości Bitcoin", title: "Indeks Strachu i Chciwości Bitcoin — Fear & Greed Index na Żywo | BTCCO", desc: "Sprawdź nastroje rynkowe na Bitcoinie dzisiaj. 30-dniowy wykres historyczny, analiza wskaźników i optymalne strefy akumulacji.", kw: ["indeks strachu i chciwosci bitcoin", "fear and greed index po polsku", "sentyment rynku krypto dzisiaj", "kiedy kupowac bitcoin", "wskaznik strachu btc"] },
  { plSlug: "odliczanie-do-halvingu-bitcoin", name: "Odliczanie do Halvingu Bitcoin", title: "Odliczanie do Halvingu Bitcoin — Zegar Kolejnego Halvingu 2028 | BTCCO", desc: "Zegar na żywo odliczający czas do 5. halvingu Bitcoina w 2028 roku. Pozostałe bloki, redukcja nagrody górników i analiza cykli 4-letnich.", kw: ["odliczanie do halvingu bitcoin", "kiedy kolejny halving bitcoin", "bitcoin halving 2028 data", "nagroda za blok btc", "cykl 4 letni bitcoin"] },
  { plSlug: "kalkulator-oplacalnosci-kopania-bitcoin", name: "Kalkulator Kopania Bitcoin (Mining)", title: "Kalkulator Kopania Bitcoin — Koszt Prądu i Zysk z Koparki ASIC | BTCCO", desc: "Oblicz opłacalność kopania Bitcoina na dzień i miesiąc z uwzględnieniem hashrate'u, ceny energii w zł/kWh i sprzętu ASIC.", kw: ["kalkulator kopania bitcoin", "czy kopanie bitcoina sie oplaca polska", "koszt pradu mining btc", "ile mozna zarobic na koparce btc", "rentownosc kopania kryptowalut"] },
  { plSlug: "kalkulator-roi-kryptowaluty", name: "Kalkulator ROI Kryptowalut", title: "Kalkulator ROI Kryptowalut — Zwrot z Inwestycji i Mnożnik Zysku | BTCCO", desc: "Oblicz procentowy zwrot z inwestycji (ROI), mnożnik zysku (np. 2x, 5x, 10x) oraz zysk netto po potrąceniu kosztów transakcyjnych.", kw: ["kalkulator roi kryptowaluty", "jak obliczyc zwrot z inwestycji krypto", "mnoznik zysku bitcoin", "procent zysku krypto", "kalkulator stopy zwrotu crypto"] },
  { plSlug: "kalkulator-podatku-od-kryptowalut-polska", name: "Kalkulator Podatku od Kryptowalut (PIT-38)", title: "Kalkulator Podatku od Kryptowalut w Polsce — PIT-38 i Stawka 19% | BTCCO", desc: "Oszacuj podatek od zysków kapitałowych z kryptowalut w Polsce: stawka 19%, koszty uzyskania przychodów i rozliczenie deklaracji PIT-38.", kw: ["kalkulator podatku od kryptowalut polska", "podatek od krypto pit 38", "jak rozliczyc bitcoin w polsce", "koszty uzyskania przychodu krypto", "stawka 19 procent krypto"] },
  { plSlug: "co-gdybym-kupil-bitcoin", name: "Co Gdybym Kupił Bitcoin Wcześniej?", title: "Co Gdybym Kupił Bitcoin Wcześniej? — Historyczny Symulator Zysku | BTCCO", desc: "Sprawdź, ile warta byłaby dzisiaj inwestycja 100 zł lub 1 000 zł w Bitcoin dokonana w latach 2011–2024 na podstawie realnych kursów.", kw: ["co gdybym kupil bitcoin", "historyczny symulator bitcoina", "ile mozna bylo zarobic na btc", "inwestycja w bitcoina w przeszlosci"] },
  { plSlug: "kalkulator-likwidacji-krypto", name: "Kalkulator Ceny Likwidacji Crypto", title: "Kalkulator Likwidacji Crypto — Dokładna Cena Long i Short | BTCCO", desc: "Oblicz dokładną cenę likwidacji dla kontraktów terminowych futures z dźwignią na Binance, Bybit i Bitget. Chroń depozyt zabezpieczający.", kw: ["kalkulator likwidacji crypto", "cena likwidacji dzwignia futures", "izolowany depozyt zabezpieczajacy", "dystans do likwidacji btc", "jak uniknac likwidacji pozycji"] },
  { plSlug: "kalkulator-stakingu-kryptowalut", name: "Kalkulator Stakingu Kryptowalut", title: "Kalkulator Stakingu Kryptowalut — Zysk APY i Procent Składany | BTCCO", desc: "Oszacuj pasywny dochód ze stakingu dla Ethereum, Solany, Cardano i stablecoinów z uwzględnieniem rocznej stopy zwrotu (APY).", kw: ["kalkulator stakingu kryptowalut", "zysk apy staking", "pasywny dochod z krypto", "staking ethereum kalkulator", "ile zarabia staking solana"] },
  { plSlug: "kalkulator-cagr-bitcoin", name: "Kalkulator CAGR Bitcoin", title: "Kalkulator CAGR Bitcoin — Średnioroczna Złożona Stopa Wzrostu | BTCCO", desc: "Oblicz historyczny CAGR Bitcoina w dowolnym horyzoncie czasowym i porównaj ze stopą zwrotu indeksów WIG20, S&P 500 oraz złotem.", kw: ["kalkulator cagr bitcoin", "srednioroczna stopa wzrostu btc", "cagr bitcoin kalkulator", "stopa zwrotu bitcoin vs gielda", "historyczny wzrost bitcoina"] },
  { plSlug: "kalkulator-wielkosci-pozycji-krypto", name: "Kalkulator Wielkości Pozycji Crypto", title: "Kalkulator Wielkości Pozycji Crypto — Zarządzanie Ryzykiem i Stop Loss | BTCCO", desc: "Wyznacz optymalną wielkość zlecenia (Position Sizing) na podstawie salda konta, dopuszczalnego ryzyka (1-2%) i poziomu stop loss.", kw: ["kalkulator wielkosci pozycji krypto", "money management trading bitcoin", "obliczanie stop loss krypto", "zarzadzanie ryzykiem trading", "position sizing kalkulator"] },
  { plSlug: "kalkulator-przyszlej-wartosci-bitcoin", name: "Kalkulator Przyszłej Wartości Bitcoin", title: "Kalkulator Przyszłej Wartości Bitcoin — Prognozy Portfela Krypto | BTCCO", desc: "Prognozuj wartość swojego majątku w Bitcoinie przy założonych scenariuszach cenowych 200 tys., 500 tys. lub 1 miliona dolarów.", kw: ["kalkulator przyszlej wartosci bitcoin", "prognoza ceny bitcoina kalkulator", "ile bedzie warty moj bitcoin", "bitcoin za milion dolarow", "wzrost majatku btc"] },
  { plSlug: "kalkulator-portfela-kryptowalut", name: "Kalkulator Portfela Kryptowalut", title: "Kalkulator Portfela Kryptowalut — Wartość, Alokacja i PnL | BTCCO", desc: "Monitoruj łączną wartość portfela, proporcje alokacji kryptowalut i niezrealizowany zysk/stratę bez konieczności podłączania portfela.", kw: ["kalkulator portfela kryptowalut", "reczny tracker portfela crypto", "alokacja aktywow bitcoin ethereum", "calkowity zysk portfela krypto", "zarzadzanie portfelem crypto"] },
  { plSlug: "przelicznik-bitcoin-na-pln", name: "Przelicznik Bitcoin na PLN i Waluty", title: "Przelicznik Bitcoin na PLN — Aktualny Kurs BTC/PLN w Czasie Rzeczywistym | BTCCO", desc: "Przeliczaj Bitcoin na Złote (PLN), Dolary (USD), Euro (EUR) z kursem giełdowym na żywo aktualizowanym co minutę.", kw: ["przelicznik bitcoin na pln", "kurs bitcoin w zlotowkach dzisiaj", "cena btc pln na zywo", "1 bitcoin ile to zlotych", "kalkulator wymiany btc pln"] },
  { plSlug: "konwerter-jednostek-bitcoin", name: "Konwerter Jednostek Bitcoin", title: "Konwerter Jednostek Bitcoin — BTC, mBTC, µBTC, Bity i Satoshi | BTCCO", desc: "Tabela i konwerter wszystkich jednostek Bitcoina: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi w czasie rzeczywistym.", kw: ["konwerter jednostek bitcoin", "podzial bitcoina", "ile satoshi ma jeden bitcoin", "mbtc na btc", "bity na satoshi tabela"] },
  { plSlug: "konwerter-hashrate-bitcoin", name: "Konwerter Hashrate Bitcoin", title: "Konwerter Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO", desc: "Przeliczaj moc obliczeniową koparek kryptowalut między Kilohash, Megahash, Gigahash, Terahash oraz Exahash na sekundę.", kw: ["konwerter hashrate bitcoin", "th s na eh s przelicznik", "moc obliczeniowa koparki przelicznik", "jednostki hashrate tabela", "terahash bitcoin obliczanie"] },
  { plSlug: "estymator-oplat-transakcyjnych-bitcoin", name: "Estymator Opłat Bitcoin (Mempool)", title: "Estymator Opłat Transakcyjnych Bitcoin — Stawki Mempool (sat/vB) | BTCCO", desc: "Sprawdź aktualne rekomendowane opłaty transakcyjne mempool (sat/vB) dla szybkiego lub taniego transferu w sieci Bitcoin.", kw: ["estymator oplat bitcoin", "oplaty transakcyjne mempool dzisiaj", "stawka sat vb btc", "jak placic mniej za przesyl btc", "czas potwierdzenia transakcji btc"] },
  { plSlug: "walidator-adresu-bitcoin", name: "Walidator Adresu Bitcoin", title: "Walidator Adresu Bitcoin — Sprawdź Legacy, SegWit, Bech32 i Taproot | BTCCO", desc: "Zweryfikuj poprawność składniową dowolnego adresu Bitcoin i zidentyfikuj standard portfela przed wysłaniem środków.", kw: ["walidator adresu bitcoin", "jak sprawdzic czy adres btc jest poprawny", "adres bech32 weryfikacja", "format adresu taproot", "sprawdzanie adresu portfela btc"] },
  { plSlug: "teczowy-wykres-bitcoin", name: "Tęczowy Wykres Bitcoin (Rainbow Chart)", title: "Tęczowy Wykres Bitcoin — Logarytmiczny Rainbow Price Chart | BTCCO", desc: "Słynny wykres tęczowy Bitcoina po polsku. Analizuj logarytmiczne pasma cenowe, aby rozpoznać strefy akumulacji i przegrzania rynku.", kw: ["teczowy wykres bitcoin", "bitcoin rainbow chart po polsku", "regresja logarytmiczna bitcoin", "wskaznik cyklu bitcoina", "czy bitcoin jest przewartosciowany"] },
  { plSlug: "kalkulator-rekordu-ath-bitcoin", name: "Kalkulator Rekordu ATH Bitcoin", title: "Kalkulator Rekordu ATH Bitcoin — Dystans i Wymagany Wzrost | BTCCO", desc: "Zmierz procentowy spadek od historycznego szczytu Bitcoina (ATH) i oblicz wzrost kursu potrzebny do ustanowienia nowego rekordu.", kw: ["kalkulator ath bitcoin", "ile brakuje do ath bitcoin", "wymagany wzrost nowy rekord btc", "historyczny szczyt bitcoin", "drawdown bitcoin"] },
  { plSlug: "kalkulator-inflacji-bitcoin", name: "Kalkulator Inflacji Bitcoin", title: "Kalkulator Inflacji Bitcoin — Matematyczna Rzadkość vs Spadek Wartości Walut | BTCCO", desc: "Porównaj malejącą programistycznie inflację Bitcoina z utratą siły nabywczej Złotego i Dolara z biegiem lat.", kw: ["kalkulator inflacji bitcoin", "tempo emisji bitcoina", "bitcoin ochrona przed inflacja", "spadek wartosci zlotego btc", "twardy pieniadz rzadkosc"] },
  { plSlug: "kalkulator-milionera-bitcoin", name: "Kalkulator Milionera Bitcoin", title: "Kalkulator Milionera Bitcoin — Ile BTC Potrzebujesz, by Mieć Milion? | BTCCO", desc: "Dowiedz się, ile Bitcoinów lub Satoshi musisz zgromadzić dzisiaj, aby w przyszłości osiągnąć majątek o wartości 1 miliona PLN lub USD.", kw: ["kalkulator milionera bitcoin", "ile bitcoinow zeby byc milionerem", "ile satoshi na milion zlotych", "niezaleznosc finansowa bitcoin", "budowanie majatku btc"] },
  { plSlug: "kalkulator-celu-satoshis", name: "Kalkulator Celu Satoshis", title: "Kalkulator Celu Satoshis — Plan Oszczędzania na 1M, 10M lub 21M Sats | BTCCO", desc: "Zaplanuj regularne zakupy, aby dołączyć do Klubu 1 Miliona Satoshi (0,01 BTC) lub dąż do zebrania 21 milionów satoshis.", kw: ["kalkulator celu satoshis", "plan zbierania satoshi", "klub 1 miliona satoshi", "ile czasu zajmie uzbieranie bitcoina", "stacking sats polska"] },
  { plSlug: "kalkulator-ceny-po-halvingu-bitcoin", name: "Kalkulator Ceny Po Halvingu Bitcoin", title: "Kalkulator Ceny Po Halvingu Bitcoin — Mnożniki i Cykle Historyczne | BTCCO", desc: "Prognozuj potencjalne szczyty cenowe Bitcoina po halvingu na podstawie mnożników zarejestrowanych w cyklach 2012, 2016, 2020 i 2024.", kw: ["kalkulator ceny po halvingu", "prognoza ceny halving bitcoin", "mnoznik halvingu btc", "cykl 4 letni btc kalkulator", "szczyt hossy po halvingu"] },
  { plSlug: "kalkulator-dzwigni-finansowej-krypto", name: "Kalkulator Dźwigni Finansowej Krypto", title: "Kalkulator Dźwigni Finansowej Krypto — Depozyt, Koszty Funding i ROE | BTCCO", desc: "Symuluj pozycje z dźwignią od 2x do 100x na kontraktach futures krypto. Oblicz wymagany depozyt, stopę ROE i wpływ opłat funding fee.", kw: ["kalkulator dzwigni finansowej krypto", "obliczanie zysku dzwignia futures", "koszty funding rate krypto", "stopa zwrotu roe trading", "leverage calculator krypto"] },
  { plSlug: "kalkulator-prowizji-bitomatow", name: "Kalkulator Prowizji Bitomatów (ATM)", title: "Kalkulator Prowizji Bitomatów — Bitomat vs Giełda Kryptowalut | BTCCO", desc: "Oblicz rzeczywiste prowizje i ukryte marże kursowe fizycznych bitomatów w Polsce w porównaniu z zakupem bezpośrednio na giełdzie.", kw: ["kalkulator prowizji bitomatow", "ile prowizji pobiera bitomat", "marza kursowa bitomat", "kupowanie bitcoina za gotowke koszt", "bitomat vs gielda"] },
  { plSlug: "kalkulator-percentyla-bogactwa-bitcoin", name: "Kalkulator Percentyla Bogactwa Bitcoin", title: "Kalkulator Percentyla Bogactwa Bitcoin — Globalny Ranking On-Chain | BTCCO", desc: "Sprawdź, w którym globalnym percentylu posiadaczy Bitcoina znajduje się stan Twojego portfela według publicznej dystrybucji blockchain.", kw: ["kalkulator percentyla bitcoin", "ranking bogactwa bitcoin", "top 1 procent posiadaczy bitcoin", "rozklad adresow portfeli btc", "gdzie sie plasuje z bitcoinem"] },
  { plSlug: "kalkulator-usredniania-ceny-krypto", name: "Kalkulator Uśredniania Ceny (Break-Even)", title: "Kalkulator Uśredniania Ceny Krypto (Average Down) — Poziom Break-Even | BTCCO", desc: "Oblicz nową średnią cenę zakupu po dokupieniu aktywów na spadkach (Average Down) i wyznacz dokładny punkt wyjścia na zero.", kw: ["kalkulator usredniania ceny krypto", "average down kalkulator", "obnizanie sredniej ceny zakupu btc", "punkt wyjscia na zero trade", "break even kalkulator krypto"] },
  { plSlug: "kalkulator-dna-bessy-bitcoin", name: "Kalkulator Dołka Bessy Bitcoin", title: "Kalkulator Dołka Bessy Bitcoin — Historyczne Spadki i Strefy Dołka | BTCCO", desc: "Modeluj procentowe spadki z poprzednich rynków niedźwiedzia (-84% / -77%) i wyznaczaj optymalne historyczne strefy akumulacji.", kw: ["kalkulator dolka bessy bitcoin", "ile moze spasc bitcoin w bessie", "historyczny drawdown cyklu bitcoin", "strefa akumulacji krypto zima", "dno bessy btc"] },
  { plSlug: "porownywarka-prowizji-gield-krypto", name: "Porównywarka Prowizji Giełd Krypto", title: "Porównywarka Prowizji Giełd Krypto — Binance, Zonda, Kraken, Coinbase | BTCCO", desc: "Porównaj prowizje transakcyjne spot, opłaty maker i taker na polskich i zagranicznych giełdach kryptowalut. Obniż koszty handlu.", kw: ["porownywarka prowizji gield krypto", "najtansza gielda kryptowalut w polsce", "prowizje maker taker btc", "binance vs zonda prowizje", "jak placic mniejsze prowizje krypto"] },
  { plSlug: "model-stock-to-flow-bitcoin", name: "Model Stock-to-Flow Bitcoin (S2F)", title: "Model Stock-to-Flow Bitcoin (S2F) — Wskaźnik Rzadkości i Wycena | BTCCO", desc: "Interaktywny symulator modelu Stock-to-Flow (S2F) PlanB. Porównaj teoretyczną wycenę opartą na rzadkości z aktualnym kursem spot.", kw: ["model stock to flow bitcoin", "planb s2f kalkulator polska", "teoretyczna cena bitcoina rzadkosc", "wykres stock to flow btc", "model matematyczny bitcoina"] },
  { plSlug: "kalkulator-emerytury-fire-bitcoin", name: "Kalkulator Emerytury i FIRE z Bitcoinem", title: "Kalkulator Emerytury z Bitcoinem — Niezależność Finansowa (FIRE) | BTCCO", desc: "Zaplanuj wolność finansową i wcześniejszą emeryturę (ruch FIRE) z Bitcoinem, symulując bezpieczną roczną stopę wypłat (SWR).", kw: ["kalkulator emerytury bitcoin", "wczesniejsza emerytura z bitcoinem", "ruch fire kryptowaluty polska", "bezpieczna stopa wyplat bitcoin", "zycie z odsetek krypto"] },
  { plSlug: "kalkulator-take-profit-krypto", name: "Kalkulator Celu Zysku (Take Profit)", title: "Kalkulator Take Profit Crypto — Schodkowa Realizacja Zysków | BTCCO", desc: "Zaplanuj wielopoziomowe zlecenia realizacji zysków (Scale-Out Take Profit) i oblicz stosunek zysku do ryzyka przed zawarciem transakcji.", kw: ["kalkulator take profit crypto", "schodkowa realizacja zyskow krypto", "stosunek zysku do ryzyka trading", "gdzie zamykac pozycje bitcoin", "strategia take profit btc"] }
];

// 1. tool-seo-pl.ts
let seoPlTs = `import type { Metadata } from "next";
import { getMappingByPlSlug } from "@/lib/slug-map";

export type ToolSEOMetaPl = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataPl(plSlug: string, meta: ToolSEOMetaPl): Metadata {
  const mapping = getMappingByPlSlug(plSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;
  const plUrl = \`\${SITE}/pl/narzedzia/\${plSlug}\`;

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
      canonical: plUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        de: deUrl,
        fr: frUrl,
        pt: ptUrl,
        it: itUrl,
        nl: nlUrl,
        pl: plUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: plUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "pl_PL",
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

export function buildWebAppSchemaPl(plSlug: string, meta: ToolSEOMetaPl) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/pl/narzedzia/\${plSlug}\`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PLN",
    },
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: \`\${SITE}/pl/o-nas\`,
      jobTitle: "Programista Web & Trader Krypto",
    },
  };
}

export function buildBreadcrumbSchemaPl(plSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Strona główna",
        item: \`\${SITE}/pl\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Narzędzia",
        item: \`\${SITE}/pl/narzedzia\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/pl/narzedzia/\${plSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_PL: Record<string, ToolSEOMetaPl> = {
`;

for (const t of plTools) {
  seoPlTs += `  "${t.plSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoPlTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-pl.ts", seoPlTs, "utf-8");

// 2. tool-content-pl.ts
let contentPlTs = `// Polish Educational Content Registry for all 35 Tools
// Opracowane przez: Jawad JD — Programista Web, Ekspert SEO (14 lat doświadczenia) & Aktywny Trader Krypto

export interface ToolContentItemPl {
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

export const TOOL_CONTENT_PL: Record<string, ToolContentItemPl> = {
`;

for (const t of plTools) {
  contentPlTs += `  "${t.plSlug}": {
    title: "Kompletny Przewodnik: ${t.name} (Edycja 2026)",
    subtitle: "Opanuj korzystanie z narzędzia ${t.name} dzięki rynkowym kursom w czasie rzeczywistym, modelom ilościowym i dyscyplinie zarządzania ryzykiem.",
    h2: "Jak skutecznie wykorzystać ${t.name} w strategii inwestycyjnej na Bitcoinie i kryptowalutach (Przewodnik 2026)",
    intro: "Na dynamicznym rynku Bitcoina i aktywów cyfrowych podejmowanie decyzji finansowych wyłącznie w oparciu o emocje lub niezweryfikowane przypuszczenia wiąże się ze znacznym ryzykiem. Narzędzie ${t.name} zostało zaprojektowane, aby zapewnić polskim inwestorom, osobom oszczędzającym oraz aktywnym traderom w pełni przejrzysty, błyskawiczny i precyzyjny model analityczny. Niezależnie od tego, czy budujesz długoterminowy majątek, czy zarządzasz bieżącymi pozycjami tradingowymi, ścisła dyscyplina liczb jest podstawą trwałego sukcesu rynkowego.",
    formulaTitle: "Metodologia Obliczeniowa i Model Ilościowy",
    formulaText: "1. Parametry Wejściowe = Aktualne ceny rynkowe (Kurs spot, zmienność oraz opłaty sieciowe)\\n2. Przetwarzanie Algorytmiczne = Precyzyjne odliczenie prowizji giełdowych (stawki maker/taker, spready i koszty transakcyjne)\\n3. Ważenie Ryzyka = Normalizacja według wielkości kapitału, horyzontu inwestycyjnego i wartości oczekiwanej\\n4. Wynik Netto = Rzeczywiste wartości finansowe umożliwiające podejmowanie racjonalnych decyzji",
    exampleTitle: "Praktyczny Przykład Obliczeniowy w Realnych Warunkach Rynkowych",
    exampleText: "Przeprowadźmy symulację w obecnych realiach rynkowych: po wprowadzeniu swoich danych do kalkulatora system natychmiast wylicza skumulowany wpływ prowizji transakcyjnych, poziom wyjścia na zero (Break-Even) oraz ostateczny zysk netto. Taka przejrzystość zapobiega częstemu błędowi przeszacowywania zysków brutto i pozwala zweryfikować stosunek zysku do ryzyka przed zaangażowaniem kapitału.",
    traderPerspectiveTitle: "Perspektywa Tradera: Żelazna Dyscyplina i Ochrona Kapitału",
    traderPerspectiveText: "W ciągu ponad 14 lat pracy przy tworzeniu oprogramowania i aktywnym handlu na rynku krypto nauczyłem się jednej kluczowej zasady: chłodna kalkulacja matematyczna zawsze wygrywa z rynkowym szumem. Żadne narzędzie nie przewidzi przyszłości ze stuprocentową pewnością, lecz ustrukturyzowany model zapobiega podejmowaniu niepotrzebnego ryzyka. Nigdy nie ryzykuj więcej niż 1%–2% całkowitego kapitału na pojedynczą transakcję i opieraj decyzje na sprawdzonych wyliczeniach.",
    limitationsTitle: "Ograniczenia Techniczne i Istotne Zastrzeżenia",
    limitationsText: "Niniejszy kalkulator wykorzystuje sprawdzone formuły matematyczne i finansowe. Niemniej jednak w okresach gwałtownej zmienności rynkowej mogą występować poślizgi cenowe (slippage), rozszerzenie spreadów oraz skoki opłat transakcyjnych w sieci Bitcoin. Wyniki traktuj jako profesjonalne wsparcie analityczne, a nie jako gwarancję przyszłych zysków."
  },
`;
}
contentPlTs += "};\n";
fs.writeFileSync("src/lib/tool-content-pl.ts", contentPlTs, "utf-8");

// 3. tool-faq-pl.ts
let faqPlTs = `export interface FAQItemPl {
  q: string;
  a: string;
}

export function buildFAQSchemaPl(slug: string) {
  const faqs = TOOL_FAQ_PL[slug];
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

export const TOOL_FAQ_PL: Record<string, FAQItemPl[]> = {
`;

for (const t of plTools) {
  faqPlTs += `  "${t.plSlug}": [
    {
      q: "Jak działa narzędzie ${t.name}?",
      a: "Narzędzie ${t.name} opiera się na sprawdzonych modelach matematycznych zintegrowanych z kursami rynkowymi odświeżanymi w czasie rzeczywistym. Precyzyjnie uwzględnia prowizje handlowe i koszty sieciowe, dostarczając wiarygodnych danych netto do Twojej analizy."
    },
    {
      q: "Czy wyliczenia kalkulatora stanowią doradztwo finansowe?",
      a: "Nie. Wszystkie kalkulatory i materiały edukacyjne na platformie służą celom wyłącznie informacyjnym i edukacyjnym. Rynek kryptowalut charakteryzuje się wysoką zmiennością. Zawsze przeprowadzaj własną analizę (DYOR) i konsultuj decyzje z licencjonowanym doradcą."
    },
    {
      q: "Czy wprowadzane przeze mnie dane lub kwoty są gdziekolwiek zapisywane?",
      a: "Nie. Wszelkie operacje obliczeniowe odbywają się lokalnie w Twojej przeglądarce internetowej. Żadne kwoty, dane majątkowe ani adresy portfeli nie są przesyłane ani przechowywane na naszych serwerach."
    },
    {
      q: "Jak często aktualizowane są kursy walut i kryptowalut?",
      a: "Notowania Bitcoina i pozostałych aktywów pobierane są z wiodących agregatorów rynkowych i odświeżają się automatycznie co minutę, zapewniając najwyższą precyzję symulacji."
    }
  ],
`;
}
faqPlTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-pl.ts", faqPlTs, "utf-8");

console.log("Created Polish SEO, Content and FAQ registries!");