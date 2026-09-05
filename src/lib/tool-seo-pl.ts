import type { Metadata } from "next";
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = `${SITE}/pl/narzedzia/${plSlug}`;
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
    url: `${SITE}/pl/narzedzia/${plSlug}`,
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
      url: `${SITE}/pl/o-nas`,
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
        item: `${SITE}/pl`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Narzędzia",
        item: `${SITE}/pl/narzedzia`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/pl/narzedzia/${plSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_PL: Record<string, ToolSEOMetaPl> = {
  "kalkulator-zysku-bitcoin": {
    title: "Kalkulator Zysku Bitcoin — Oblicz Zysk Netto i PnL w PLN | BTCCO",
    description: "Oblicz swój rzeczywisty zysk lub stratę netto z Bitcoina w PLN i USD z natychmiastowym uwzględnieniem prowizji giełdowych.",
    keywords: ["kalkulator zysku bitcoin","jak obliczyc zysk z bitcoina","zysk netto bitcoin pln","kalkulator pnl krypto","ile zarobilem na bitcoinie"],
  },
  "kalkulator-dca-bitcoin": {
    title: "Kalkulator DCA Bitcoin — Symulator Regularnego Inwestowania | BTCCO",
    description: "Symuluj strategię Dollar Cost Averaging (DCA) w Bitcoinie z danymi historycznymi. Porównaj regularne zakupy z inwestycją jednorazową (Lump Sum).",
    keywords: ["kalkulator dca bitcoin","regularne kupowanie bitcoina","strategia dca krypto","dca czy lump sum bitcoin","systematyczne oszczedzanie btc"],
  },
  "przelicznik-satoshi-na-pln": {
    title: "Przelicznik Satoshi na PLN — Kalkulator Satoshi, BTC i Złotego | BTCCO",
    description: "Przeliczaj Satoshi na Złote (PLN), Dolary (USD) i Bitcoin (BTC) w czasie rzeczywistym. Pełna tabela jednostek i aktualny kurs na żywo.",
    keywords: ["przelicznik satoshi na pln","ile kosztuje jeden satoshi","satoshi na zlotowki","kalkulator satoshi btc","ile satoshi to jeden bitcoin"],
  },
  "indeks-strachu-i-chciwosci-bitcoin": {
    title: "Indeks Strachu i Chciwości Bitcoin — Fear & Greed Index na Żywo | BTCCO",
    description: "Sprawdź nastroje rynkowe na Bitcoinie dzisiaj. 30-dniowy wykres historyczny, analiza wskaźników i optymalne strefy akumulacji.",
    keywords: ["indeks strachu i chciwosci bitcoin","fear and greed index po polsku","sentyment rynku krypto dzisiaj","kiedy kupowac bitcoin","wskaznik strachu btc"],
  },
  "odliczanie-do-halvingu-bitcoin": {
    title: "Odliczanie do Halvingu Bitcoin — Zegar Kolejnego Halvingu 2028 | BTCCO",
    description: "Zegar na żywo odliczający czas do 5. halvingu Bitcoina w 2028 roku. Pozostałe bloki, redukcja nagrody górników i analiza cykli 4-letnich.",
    keywords: ["odliczanie do halvingu bitcoin","kiedy kolejny halving bitcoin","bitcoin halving 2028 data","nagroda za blok btc","cykl 4 letni bitcoin"],
  },
  "kalkulator-oplacalnosci-kopania-bitcoin": {
    title: "Kalkulator Kopania Bitcoin — Koszt Prądu i Zysk z Koparki ASIC | BTCCO",
    description: "Oblicz opłacalność kopania Bitcoina na dzień i miesiąc z uwzględnieniem hashrate'u, ceny energii w zł/kWh i sprzętu ASIC.",
    keywords: ["kalkulator kopania bitcoin","czy kopanie bitcoina sie oplaca polska","koszt pradu mining btc","ile mozna zarobic na koparce btc","rentownosc kopania kryptowalut"],
  },
  "kalkulator-roi-kryptowaluty": {
    title: "Kalkulator ROI Kryptowalut — Zwrot z Inwestycji i Mnożnik Zysku | BTCCO",
    description: "Oblicz procentowy zwrot z inwestycji (ROI), mnożnik zysku (np. 2x, 5x, 10x) oraz zysk netto po potrąceniu kosztów transakcyjnych.",
    keywords: ["kalkulator roi kryptowaluty","jak obliczyc zwrot z inwestycji krypto","mnoznik zysku bitcoin","procent zysku krypto","kalkulator stopy zwrotu crypto"],
  },
  "kalkulator-podatku-od-kryptowalut-polska": {
    title: "Kalkulator Podatku od Kryptowalut w Polsce — PIT-38 i Stawka 19% | BTCCO",
    description: "Oszacuj podatek od zysków kapitałowych z kryptowalut w Polsce: stawka 19%, koszty uzyskania przychodów i rozliczenie deklaracji PIT-38.",
    keywords: ["kalkulator podatku od kryptowalut polska","podatek od krypto pit 38","jak rozliczyc bitcoin w polsce","koszty uzyskania przychodu krypto","stawka 19 procent krypto"],
  },
  "co-gdybym-kupil-bitcoin": {
    title: "Co Gdybym Kupił Bitcoin Wcześniej? — Historyczny Symulator Zysku | BTCCO",
    description: "Sprawdź, ile warta byłaby dzisiaj inwestycja 100 zł lub 1 000 zł w Bitcoin dokonana w latach 2011–2024 na podstawie realnych kursów.",
    keywords: ["co gdybym kupil bitcoin","historyczny symulator bitcoina","ile mozna bylo zarobic na btc","inwestycja w bitcoina w przeszlosci"],
  },
  "kalkulator-likwidacji-krypto": {
    title: "Kalkulator Likwidacji Crypto — Dokładna Cena Long i Short | BTCCO",
    description: "Oblicz dokładną cenę likwidacji dla kontraktów terminowych futures z dźwignią na Binance, Bybit i Bitget. Chroń depozyt zabezpieczający.",
    keywords: ["kalkulator likwidacji crypto","cena likwidacji dzwignia futures","izolowany depozyt zabezpieczajacy","dystans do likwidacji btc","jak uniknac likwidacji pozycji"],
  },
  "kalkulator-stakingu-kryptowalut": {
    title: "Kalkulator Stakingu Kryptowalut — Zysk APY i Procent Składany | BTCCO",
    description: "Oszacuj pasywny dochód ze stakingu dla Ethereum, Solany, Cardano i stablecoinów z uwzględnieniem rocznej stopy zwrotu (APY).",
    keywords: ["kalkulator stakingu kryptowalut","zysk apy staking","pasywny dochod z krypto","staking ethereum kalkulator","ile zarabia staking solana"],
  },
  "kalkulator-cagr-bitcoin": {
    title: "Kalkulator CAGR Bitcoin — Średnioroczna Złożona Stopa Wzrostu | BTCCO",
    description: "Oblicz historyczny CAGR Bitcoina w dowolnym horyzoncie czasowym i porównaj ze stopą zwrotu indeksów WIG20, S&P 500 oraz złotem.",
    keywords: ["kalkulator cagr bitcoin","srednioroczna stopa wzrostu btc","cagr bitcoin kalkulator","stopa zwrotu bitcoin vs gielda","historyczny wzrost bitcoina"],
  },
  "kalkulator-wielkosci-pozycji-krypto": {
    title: "Kalkulator Wielkości Pozycji Crypto — Zarządzanie Ryzykiem i Stop Loss | BTCCO",
    description: "Wyznacz optymalną wielkość zlecenia (Position Sizing) na podstawie salda konta, dopuszczalnego ryzyka (1-2%) i poziomu stop loss.",
    keywords: ["kalkulator wielkosci pozycji krypto","money management trading bitcoin","obliczanie stop loss krypto","zarzadzanie ryzykiem trading","position sizing kalkulator"],
  },
  "kalkulator-przyszlej-wartosci-bitcoin": {
    title: "Kalkulator Przyszłej Wartości Bitcoin — Prognozy Portfela Krypto | BTCCO",
    description: "Prognozuj wartość swojego majątku w Bitcoinie przy założonych scenariuszach cenowych 200 tys., 500 tys. lub 1 miliona dolarów.",
    keywords: ["kalkulator przyszlej wartosci bitcoin","prognoza ceny bitcoina kalkulator","ile bedzie warty moj bitcoin","bitcoin za milion dolarow","wzrost majatku btc"],
  },
  "kalkulator-portfela-kryptowalut": {
    title: "Kalkulator Portfela Kryptowalut — Wartość, Alokacja i PnL | BTCCO",
    description: "Monitoruj łączną wartość portfela, proporcje alokacji kryptowalut i niezrealizowany zysk/stratę bez konieczności podłączania portfela.",
    keywords: ["kalkulator portfela kryptowalut","reczny tracker portfela crypto","alokacja aktywow bitcoin ethereum","calkowity zysk portfela krypto","zarzadzanie portfelem crypto"],
  },
  "przelicznik-bitcoin-na-pln": {
    title: "Przelicznik Bitcoin na PLN — Aktualny Kurs BTC/PLN w Czasie Rzeczywistym | BTCCO",
    description: "Przeliczaj Bitcoin na Złote (PLN), Dolary (USD), Euro (EUR) z kursem giełdowym na żywo aktualizowanym co minutę.",
    keywords: ["przelicznik bitcoin na pln","kurs bitcoin w zlotowkach dzisiaj","cena btc pln na zywo","1 bitcoin ile to zlotych","kalkulator wymiany btc pln"],
  },
  "konwerter-jednostek-bitcoin": {
    title: "Konwerter Jednostek Bitcoin — BTC, mBTC, µBTC, Bity i Satoshi | BTCCO",
    description: "Tabela i konwerter wszystkich jednostek Bitcoina: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi w czasie rzeczywistym.",
    keywords: ["konwerter jednostek bitcoin","podzial bitcoina","ile satoshi ma jeden bitcoin","mbtc na btc","bity na satoshi tabela"],
  },
  "konwerter-hashrate-bitcoin": {
    title: "Konwerter Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Przeliczaj moc obliczeniową koparek kryptowalut między Kilohash, Megahash, Gigahash, Terahash oraz Exahash na sekundę.",
    keywords: ["konwerter hashrate bitcoin","th s na eh s przelicznik","moc obliczeniowa koparki przelicznik","jednostki hashrate tabela","terahash bitcoin obliczanie"],
  },
  "estymator-oplat-transakcyjnych-bitcoin": {
    title: "Estymator Opłat Transakcyjnych Bitcoin — Stawki Mempool (sat/vB) | BTCCO",
    description: "Sprawdź aktualne rekomendowane opłaty transakcyjne mempool (sat/vB) dla szybkiego lub taniego transferu w sieci Bitcoin.",
    keywords: ["estymator oplat bitcoin","oplaty transakcyjne mempool dzisiaj","stawka sat vb btc","jak placic mniej za przesyl btc","czas potwierdzenia transakcji btc"],
  },
  "walidator-adresu-bitcoin": {
    title: "Walidator Adresu Bitcoin — Sprawdź Legacy, SegWit, Bech32 i Taproot | BTCCO",
    description: "Zweryfikuj poprawność składniową dowolnego adresu Bitcoin i zidentyfikuj standard portfela przed wysłaniem środków.",
    keywords: ["walidator adresu bitcoin","jak sprawdzic czy adres btc jest poprawny","adres bech32 weryfikacja","format adresu taproot","sprawdzanie adresu portfela btc"],
  },
  "teczowy-wykres-bitcoin": {
    title: "Tęczowy Wykres Bitcoin — Logarytmiczny Rainbow Price Chart | BTCCO",
    description: "Słynny wykres tęczowy Bitcoina po polsku. Analizuj logarytmiczne pasma cenowe, aby rozpoznać strefy akumulacji i przegrzania rynku.",
    keywords: ["teczowy wykres bitcoin","bitcoin rainbow chart po polsku","regresja logarytmiczna bitcoin","wskaznik cyklu bitcoina","czy bitcoin jest przewartosciowany"],
  },
  "kalkulator-rekordu-ath-bitcoin": {
    title: "Kalkulator Rekordu ATH Bitcoin — Dystans i Wymagany Wzrost | BTCCO",
    description: "Zmierz procentowy spadek od historycznego szczytu Bitcoina (ATH) i oblicz wzrost kursu potrzebny do ustanowienia nowego rekordu.",
    keywords: ["kalkulator ath bitcoin","ile brakuje do ath bitcoin","wymagany wzrost nowy rekord btc","historyczny szczyt bitcoin","drawdown bitcoin"],
  },
  "kalkulator-inflacji-bitcoin": {
    title: "Kalkulator Inflacji Bitcoin — Matematyczna Rzadkość vs Spadek Wartości Walut | BTCCO",
    description: "Porównaj malejącą programistycznie inflację Bitcoina z utratą siły nabywczej Złotego i Dolara z biegiem lat.",
    keywords: ["kalkulator inflacji bitcoin","tempo emisji bitcoina","bitcoin ochrona przed inflacja","spadek wartosci zlotego btc","twardy pieniadz rzadkosc"],
  },
  "kalkulator-milionera-bitcoin": {
    title: "Kalkulator Milionera Bitcoin — Ile BTC Potrzebujesz, by Mieć Milion? | BTCCO",
    description: "Dowiedz się, ile Bitcoinów lub Satoshi musisz zgromadzić dzisiaj, aby w przyszłości osiągnąć majątek o wartości 1 miliona PLN lub USD.",
    keywords: ["kalkulator milionera bitcoin","ile bitcoinow zeby byc milionerem","ile satoshi na milion zlotych","niezaleznosc finansowa bitcoin","budowanie majatku btc"],
  },
  "kalkulator-celu-satoshis": {
    title: "Kalkulator Celu Satoshis — Plan Oszczędzania na 1M, 10M lub 21M Sats | BTCCO",
    description: "Zaplanuj regularne zakupy, aby dołączyć do Klubu 1 Miliona Satoshi (0,01 BTC) lub dąż do zebrania 21 milionów satoshis.",
    keywords: ["kalkulator celu satoshis","plan zbierania satoshi","klub 1 miliona satoshi","ile czasu zajmie uzbieranie bitcoina","stacking sats polska"],
  },
  "kalkulator-ceny-po-halvingu-bitcoin": {
    title: "Kalkulator Ceny Po Halvingu Bitcoin — Mnożniki i Cykle Historyczne | BTCCO",
    description: "Prognozuj potencjalne szczyty cenowe Bitcoina po halvingu na podstawie mnożników zarejestrowanych w cyklach 2012, 2016, 2020 i 2024.",
    keywords: ["kalkulator ceny po halvingu","prognoza ceny halving bitcoin","mnoznik halvingu btc","cykl 4 letni btc kalkulator","szczyt hossy po halvingu"],
  },
  "kalkulator-dzwigni-finansowej-krypto": {
    title: "Kalkulator Dźwigni Finansowej Krypto — Depozyt, Koszty Funding i ROE | BTCCO",
    description: "Symuluj pozycje z dźwignią od 2x do 100x na kontraktach futures krypto. Oblicz wymagany depozyt, stopę ROE i wpływ opłat funding fee.",
    keywords: ["kalkulator dzwigni finansowej krypto","obliczanie zysku dzwignia futures","koszty funding rate krypto","stopa zwrotu roe trading","leverage calculator krypto"],
  },
  "kalkulator-prowizji-bitomatow": {
    title: "Kalkulator Prowizji Bitomatów — Bitomat vs Giełda Kryptowalut | BTCCO",
    description: "Oblicz rzeczywiste prowizje i ukryte marże kursowe fizycznych bitomatów w Polsce w porównaniu z zakupem bezpośrednio na giełdzie.",
    keywords: ["kalkulator prowizji bitomatow","ile prowizji pobiera bitomat","marza kursowa bitomat","kupowanie bitcoina za gotowke koszt","bitomat vs gielda"],
  },
  "kalkulator-percentyla-bogactwa-bitcoin": {
    title: "Kalkulator Percentyla Bogactwa Bitcoin — Globalny Ranking On-Chain | BTCCO",
    description: "Sprawdź, w którym globalnym percentylu posiadaczy Bitcoina znajduje się stan Twojego portfela według publicznej dystrybucji blockchain.",
    keywords: ["kalkulator percentyla bitcoin","ranking bogactwa bitcoin","top 1 procent posiadaczy bitcoin","rozklad adresow portfeli btc","gdzie sie plasuje z bitcoinem"],
  },
  "kalkulator-usredniania-ceny-krypto": {
    title: "Kalkulator Uśredniania Ceny Krypto (Average Down) — Poziom Break-Even | BTCCO",
    description: "Oblicz nową średnią cenę zakupu po dokupieniu aktywów na spadkach (Average Down) i wyznacz dokładny punkt wyjścia na zero.",
    keywords: ["kalkulator usredniania ceny krypto","average down kalkulator","obnizanie sredniej ceny zakupu btc","punkt wyjscia na zero trade","break even kalkulator krypto"],
  },
  "kalkulator-dna-bessy-bitcoin": {
    title: "Kalkulator Dołka Bessy Bitcoin — Historyczne Spadki i Strefy Dołka | BTCCO",
    description: "Modeluj procentowe spadki z poprzednich rynków niedźwiedzia (-84% / -77%) i wyznaczaj optymalne historyczne strefy akumulacji.",
    keywords: ["kalkulator dolka bessy bitcoin","ile moze spasc bitcoin w bessie","historyczny drawdown cyklu bitcoin","strefa akumulacji krypto zima","dno bessy btc"],
  },
  "porownywarka-prowizji-gield-krypto": {
    title: "Porównywarka Prowizji Giełd Krypto — Binance, Zonda, Kraken, Coinbase | BTCCO",
    description: "Porównaj prowizje transakcyjne spot, opłaty maker i taker na polskich i zagranicznych giełdach kryptowalut. Obniż koszty handlu.",
    keywords: ["porownywarka prowizji gield krypto","najtansza gielda kryptowalut w polsce","prowizje maker taker btc","binance vs zonda prowizje","jak placic mniejsze prowizje krypto"],
  },
  "model-stock-to-flow-bitcoin": {
    title: "Model Stock-to-Flow Bitcoin (S2F) — Wskaźnik Rzadkości i Wycena | BTCCO",
    description: "Interaktywny symulator modelu Stock-to-Flow (S2F) PlanB. Porównaj teoretyczną wycenę opartą na rzadkości z aktualnym kursem spot.",
    keywords: ["model stock to flow bitcoin","planb s2f kalkulator polska","teoretyczna cena bitcoina rzadkosc","wykres stock to flow btc","model matematyczny bitcoina"],
  },
  "kalkulator-emerytury-fire-bitcoin": {
    title: "Kalkulator Emerytury z Bitcoinem — Niezależność Finansowa (FIRE) | BTCCO",
    description: "Zaplanuj wolność finansową i wcześniejszą emeryturę (ruch FIRE) z Bitcoinem, symulując bezpieczną roczną stopę wypłat (SWR).",
    keywords: ["kalkulator emerytury bitcoin","wczesniejsza emerytura z bitcoinem","ruch fire kryptowaluty polska","bezpieczna stopa wyplat bitcoin","zycie z odsetek krypto"],
  },
  "kalkulator-take-profit-krypto": {
    title: "Kalkulator Take Profit Crypto — Schodkowa Realizacja Zysków | BTCCO",
    description: "Zaplanuj wielopoziomowe zlecenia realizacji zysków (Scale-Out Take Profit) i oblicz stosunek zysku do ryzyka przed zawarciem transakcji.",
    keywords: ["kalkulator take profit crypto","schodkowa realizacja zyskow krypto","stosunek zysku do ryzyka trading","gdzie zamykac pozycje bitcoin","strategia take profit btc"],
  },
};
