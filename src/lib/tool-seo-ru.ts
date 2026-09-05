import type { Metadata } from "next";
import { getMappingByRuSlug } from "./slug-map";

export interface ToolSEOMetaRu {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataRu(ruSlug: string, meta: ToolSEOMetaRu): Metadata {
  const mapping = getMappingByRuSlug(ruSlug);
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
  const roUrl = mapping ? `${SITE}/ro/instrumente/${mapping.roSlug}` : `${SITE}/ro/instrumente`;
  const idUrl = mapping ? `${SITE}/id/alat/${mapping.idSlug}` : `${SITE}/id/alat`;
  const ruUrl = `${SITE}/ru/instrumenty/${ruSlug}`;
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
      canonical: ruUrl,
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
      url: ruUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "ru_RU",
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

export function buildWebAppSchemaRu(ruSlug: string, meta: ToolSEOMetaRu) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: `${SITE}/ru/instrumenty/${ruSlug}`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "RUB",
    },
    author: {
      "@type": "Person",
      name: "Джавад Джей-Ди (Jawad JD)",
      url: `${SITE}/ru/o-nas`,
      jobTitle: "Веб-разработчик, SEO-эксперт и активный криптотрейдер",
    },
  };
}

export function buildBreadcrumbSchemaRu(ruSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: `${SITE}/ru`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Инструменты",
        item: `${SITE}/ru/instrumenty`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/ru/instrumenty/${ruSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_RU: Record<string, ToolSEOMetaRu> = {
  "kalkulyator-pribyli-bitcoin": {
    title: "Калькулятор Прибыли Bitcoin — Чистая Прибыль и PnL Онлайн | BTCCO",
    description: "Рассчитайте чистую прибыль или убыток (PnL) от сделок с Bitcoin в Рублях (RUB) и USD с полным учетом и вычетом биржевых комиссий мейкера и тейкера.",
    keywords: ["калькулятор прибыли bitcoin","расчет профита криптовалюты","калькулятор pnl bitcoin","прибыль от торговли btc rub","как рассчитать доход биткоин"],
  },
  "kalkulyator-dca-bitcoin": {
    title: "Калькулятор DCA Bitcoin — Симуляция Регулярных Накоплений | BTCCO",
    description: "Симулируйте стратегию регулярных покупок (Dollar Cost Averaging - DCA) в Bitcoin на основе реальных исторических котировок. Сравнение с разовой покупкой.",
    keywords: ["калькулятор dca bitcoin","регулярные накопления bitcoin","dca калькулятор криптовалют","стратегия dca btc","усреднение долларовой стоимости биткоин"],
  },
  "konverter-satoshi-v-rubli": {
    title: "Конвертер Сатоши в Рубли — Живой Курс Satoshi, Bitcoin и RUB | BTCCO",
    description: "Мгновенный конвертер Сатоши в Рубли (RUB), Доллары (USD) и Bitcoin (BTC) по актуальному биржевому курсу с полной таблицей единиц измерения.",
    keywords: ["конвертер сатоши в рубли","сколько стоит 1 сатоши в рублях","сатоши в rub онлайн","курс сатоши к рублю","перевод биткоина в сатоши"],
  },
  "indeks-straha-i-zhadnosti-bitcoin": {
    title: "Индекс Страха и Жадности Bitcoin Сегодня — Настроения Рынка | BTCCO",
    description: "Следите за настроениями крипторынка онлайн: индекс Fear & Greed на сегодня, 30-дневный график динамики и исторические точки покупки при экстремальном страхе.",
    keywords: ["индекс страха и жадности bitcoin","fear and greed index crypto сегодня","настроение крипторынка","когда покупать биткоин","индикатор страха btc"],
  },
  "obratnyj-otschet-halving-bitcoin": {
    title: "Обратный Отсчет до Халвинга Bitcoin 2028 — Блоки и Награды | BTCCO",
    description: "Живой таймер обратного отсчета до 5-го халвинга Bitcoin в 2028 году. Отслеживайте количество оставшихся блоков и динамику снижения награды майнеров.",
    keywords: ["обратный отсчет халвинг bitcoin","когда следующий халвинг биткоина 2028","таймер халвинга btc","награда за блок биткоин","4 летний цикл биткоина"],
  },
  "kalkulyator-dohodnosti-majninga-bitcoin": {
    title: "Калькулятор Доходности Майнинга Bitcoin — Доход ASIC и Розетка | BTCCO",
    description: "Рассчитайте окупаемость и чистую прибыль майнинга Bitcoin на ASIC с учетом хешрейта, энергопотребления (Вт) и стоимости электроэнергии (руб/кВт⋅ч).",
    keywords: ["калькулятор доходности майнинга bitcoin","выгоден ли майнинг btc сейчас","доходность asic майнеров","стоимость розетки для майнинга","окупаемость асика калькулятор"],
  },
  "kalkulyator-roi-kriptovalyut": {
    title: "Калькулятор ROI Криптовалют — Окупаемость Инвестиций и Мультипликатор | BTCCO",
    description: "Рассчитайте коэффициент окупаемости инвестиций (ROI), чистую прибыль после уплаты комиссий и мультипликатор капитала для сделок с криптовалютой.",
    keywords: ["калькулятор roi криптовалют","как рассчитать roi в крипте","мультипликатор прибыли btc","формула roi инвестиций","процент доходности биткоин"],
  },
  "kalkulyator-naloga-na-kriptovalyutu-ndfl": {
    title: "Калькулятор Налога на Криптовалюту в РФ 2026 — НДФЛ 13%/15% | BTCCO",
    description: "Оцените сумму НДФЛ (13% до 2,4 млн руб. и 15% свыше) с дохода от продажи криптовалюты в соответствии с Налоговым кодексом РФ.",
    keywords: ["калькулятор налога на криптовалюту","налог на биткоин в россии","ндфл с криптовалюты 2026","как декларировать доход с крипты","налогообложение цифровой валюты"],
  },
  "chto-esli-by-ya-kupil-bitcoin-ranshe": {
    title: "Что Если бы я Купил Bitcoin Раньше? — Машина Времени Инвестиций | BTCCO",
    description: "Узнайте, сколько стоили бы сегодня 10 000 рублей или $100, вложенные в Bitcoin в 2011–2024 годах. Реальные исторические данные доходности.",
    keywords: ["что если бы я купил bitcoin раньше","сколько стоил биткоин в 2015","машина времени биткоин","1000 долларов в bitcoin в прошлом","историческая доходность btc"],
  },
  "kalkulyator-ceny-likvidacii-kripto": {
    title: "Калькулятор Цены Ликвидации Криптовалюты — Лонг и Шорт Фьючерсы | BTCCO",
    description: "Узнайте точную цену ликвидации и безопасную дистанцию для лонг и шорт позиций с кредитным плечом на Bybit, Binance, OKX и других биржах.",
    keywords: ["калькулятор цены ликвидации крипто","цена ликвидации фьючерсов btc","как избежать ликвидации маржи","изолированная маржа расчет","расстояние до ликвидации"],
  },
  "kalkulyator-dohodnosti-stejkinga-kripto": {
    title: "Калькулятор Доходности Стейкинга Криптовалют — Сложный Процент APY | BTCCO",
    description: "Рассчитайте пассивный доход и начисление сложного процента (APY) от стейкинга Ethereum, Solana, Cardano, Cosmos и других PoS-активов.",
    keywords: ["калькулятор доходности стейкинга крипто","пассивный доход от стейкинга","расчет сложного процента apy стейкинг","стейкинг eth sol rub","доходность валидаторов pos"],
  },
  "kalkulyator-cagr-bitcoin": {
    title: "Калькулятор CAGR Bitcoin — Среднегодовой Темп Роста | BTCCO",
    description: "Измерьте совокупный среднегодовой темп роста (CAGR) Bitcoin и сравните его историческую доходность с золотом, индексом Мосбиржи и S&P 500.",
    keywords: ["калькулятор cagr bitcoin","среднегодовой темп роста btc","средняя годовая доходность биткоин","биткоин против золота и акций","cagr криптовалютных активов"],
  },
  "kalkulyator-razmera-pozicii-i-riska": {
    title: "Калькулятор Размера Позиции и Риска — Риск-Менеджмент и Стоп-Лосс | BTCCO",
    description: "Рассчитайте оптимальный объем позиции в сделке на основе баланса депозита, допустимого риска на сделку и технического стоп-лосса.",
    keywords: ["калькулятор размера позиции и риска","position sizing risk management","как рассчитать объем сделки в крипте","мани менеджмент в трейдинге биткоин","стоп лосс процент от депозита"],
  },
  "kalkulyator-buduschej-stoimosti-bitcoin": {
    title: "Калькулятор Будущей Стоимости Bitcoin — Прогноз Портфеля | BTCCO",
    description: "Спрогнозируйте размер вашего капитала, если цена Bitcoin достигнет $200 000, $500 000 или $1 000 000 за монету в будущем.",
    keywords: ["калькулятор будущей стоимости bitcoin","прогноз цены btc 2030","если биткоин будет стоить 1 миллион","стоимость портфеля биткоин в будущем","целевая цена btc"],
  },
  "kalkulyator-kripto-portfelya": {
    title: "Калькулятор Крипто Портфеля — Распределение Активов и PnL | BTCCO",
    description: "Отслеживайте распределение активов, общую стоимость портфеля и нереализованную прибыль/убыток безопасно без подключения кошельков и API ключей.",
    keywords: ["калькулятор крипто портфеля","трекер портфеля криптовалют","аллокация btc eth альткоины","общая стоимость портфеля крипты","расчет pnl портфеля"],
  },
  "konverter-valyut-bitcoin-rubli": {
    title: "Конвертер Валют Bitcoin в Рубли — Живой Курс BTC/RUB Онлайн | BTCCO",
    description: "Конвертируйте Bitcoin в Рубли (RUB), Доллары (USD) и Евро (EUR) по свежим рыночным котировкам с автоматическим обновлением каждую минуту.",
    keywords: ["конвертер валют bitcoin рубли","1 биткоин в рублях сегодня","курс btc rub онлайн","цена биткоина в рублях","купить биткоин за рубли курс"],
  },
  "konverter-edinic-bitcoin": {
    title: "Конвертер Единиц Bitcoin — BTC, mBTC, Bits и Сатоши | BTCCO",
    description: "Быстрый перевод любых единиц измерения Bitcoin: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Сатоши онлайн.",
    keywords: ["конвертер единиц bitcoin","доли биткоина","что такое сатоши и миллибиткоин","перевод битс в биткоин","таблица единиц btc"],
  },
  "konverter-heshrejta-majninga": {
    title: "Конвертер Хешрейта Майнинга — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Конвертируйте вычислительную мощность оборудования для майнинга между H/s, KH/s, MH/s, GH/s, TH/s, PH/s и EH/s по стандартным формулам.",
    keywords: ["конвертер хешрейта майнинга","единицы измерения хешрейта","перевод th s в eh s","что значит хешрейт в майнинге","калькулятор мощности майнинга"],
  },
  "kalkulyator-komissij-seti-bitcoin": {
    title: "Калькулятор Комиссий Сети Bitcoin (Mempool) — sat/vB Онлайн | BTCCO",
    description: "Получите точные рекомендации по размеру комиссии в sat/vB из мемпула для быстрой, обычной или экономичной отправки Bitcoin без задержек.",
    keywords: ["калькулятор комиссий сети bitcoin","комиссия mempool btc онлайн","рекомендуемый sat vb","сколько стоит перевод биткоин","дешевая комиссия сети btc"],
  },
  "validator-adresov-bitcoin": {
    title: "Валидатор Адресов Bitcoin — Legacy, SegWit Bech32, Taproot | BTCCO",
    description: "Проверьте синтаксис и формат адреса Bitcoin (Base58, SegWit Bech32, Taproot) перед отправкой транзакции, чтобы не потерять средства.",
    keywords: ["валидатор адресов bitcoin","проверка адреса btc на валидность","правильный формат адреса биткоин","валиден ли этот адрес биткоин","проверить адрес taproot segwit"],
  },
  "raduzhnyj-grafik-bitcoin": {
    title: "Радужный График Bitcoin (Rainbow Chart) — Циклы и Зоны Покупки | BTCCO",
    description: "Анализируйте долгосрочные циклы цены Bitcoin и определяйте выгодные зоны накопления с помощью классических логарифмических полос.",
    keywords: ["радужный график bitcoin","rainbow chart btc на русском","лучшая зона покупки биткоина","рыночные циклы криптовалют","оценка справедливой цены btc"],
  },
  "kalkulyator-ath-istoricheskogo-maksimuma-bitcoin": {
    title: "Калькулятор Исторического Максимума (ATH) Bitcoin — Просадка и Рост | BTCCO",
    description: "Рассчитайте процент падения от исторического максимума (ATH) и требуемый процент роста для повторения или обновления рекорда цены.",
    keywords: ["калькулятор ath исторического максимума bitcoin","на сколько упал биткоин от максимума","рекордная цена биткоин all time high","рост до нового ath","скидка на биткоин от пика"],
  },
  "kalkulyator-inflyacii-bitcoin": {
    title: "Калькулятор Инфляции Bitcoin — Снижение Эмиссии vs Девальвация | BTCCO",
    description: "Сравните математически запрограммированное снижение эмиссии новых Bitcoin с темпами обесценивания фиатных валют.",
    keywords: ["калькулятор инфляции bitcoin","уровень инфляции эмиссии btc","защита от инфляции рубля биткоин","монетарная политика 21 миллион монет","покупательная способность биткоина"],
  },
  "kalkulyator-bitcoin-millionera": {
    title: "Калькулятор Bitcoin Миллионера — Сколько BTC Нужно Иметь? | BTCCO",
    description: "Узнайте, сколько монет Bitcoin необходимо накопить, чтобы стать рублевым или долларовым миллионером в будущем при разном курсе.",
    keywords: ["калькулятор bitcoin миллионера","сколько биткоинов нужно чтобы стать богатым","финансовая свобода с btc","как стать миллионером на крипте","цель накопления биткоина"],
  },
  "kalkulyator-celi-nakopleniya-satoshi": {
    title: "Калькулятор Цели Накопления Сатоши — План на 1 Миллион Sats | BTCCO",
    description: "Составьте системный план ежедневных накоплений, чтобы войти в престижный Клуб 1 Миллиона Сатоши (0,01 BTC) или больше.",
    keywords: ["калькулятор цели накопления сатоши","план накопления 1 миллиона сатоши","клуб миллионеров сатоши","stacking sats на русском","ежедневные накопления в биткоинах"],
  },
  "kalkulyator-ceny-posle-halvinga-bitcoin": {
    title: "Калькулятор Цены После Халвинга Bitcoin — Мультипликаторы Циклов | BTCCO",
    description: "Оцените потенциал роста курса через 6, 12 и 18 месяцев после халвинга на основе исторических данных предыдущих бычьих ралли.",
    keywords: ["калькулятор цены после халвинга bitcoin","мультипликатор роста после халвинга btc","пик бычьего рынка криптовалют","эффект дефицита предложения","4 летние циклы биткоин"],
  },
  "kalkulyator-kreditnogo-plecha-i-pnl": {
    title: "Калькулятор Кредитного Плеча и PnL — Маржа, ROE и Риск | BTCCO",
    description: "Рассчитайте потенциальную прибыль, максимальный риск и размер гарантийного обеспечения (маржи) для фьючерсов с плечом от 2x до 100x.",
    keywords: ["калькулятор кредитного плеча и pnl","расчет маржи фьючерсы крипта","roe торговля с плечом bitcoin","калькулятор маржинальной торговли","риск фьючерсов btc"],
  },
  "kalkulyator-komissij-kriptomatov-bitcoin": {
    title: "Калькулятор Комиссий Криптоматов Bitcoin (ATM) — Наценка vs Биржа | BTCCO",
    description: "Рассчитайте реальные комиссии и наценку курсового спреда при покупке Bitcoin за наличные в физических криптоматах (BTM) в сравнении с биржами.",
    keywords: ["калькулятор комиссий криптоматов bitcoin","комиссия atm биткоин","покупка биткоина в терминале за наличные","спред курса в криптоматах","наценка криптоматов vs биржа"],
  },
  "kalkulyator-procentilya-bogatstva-bitcoin": {
    title: "Калькулятор Процентиля Богатства Bitcoin — Ончейн Ранг Кошелька | BTCCO",
    description: "Узнайте, в какой мировой процентиль держателей Bitcoin входит ваш кошелек на основе открытых данных распределения адресов блокчейна.",
    keywords: ["калькулятор процентиля богатства bitcoin","топ 1 процент держателей биткоина","рейтинг баланса кошелька btc","распределение биткоинов в блокчейне","сколько людей богаче меня в btc"],
  },
  "kalkulyator-usredneniya-ceny-kriptovalyuty": {
    title: "Калькулятор Усреднения Цены Криптовалюты — Точка Безубытка | BTCCO",
    description: "Рассчитайте новую средневзвешенную цену покупки и порог безубыточности (Break-Even) при доборе позиций на падении рынка (Buy the Dip).",
    keywords: ["калькулятор усреднения цены криптовалюты","как усреднять позицию в крипте","средняя цена покупки btc","безубыток при усреднении","стратегия добора на просадке"],
  },
  "kalkulyator-dna-medvezhego-rynka-bitcoin": {
    title: "Калькулятор Дна Медвежьего Рынка Bitcoin — Исторические Просадки | BTCCO",
    description: "Анализируйте глубину падений прошлых медвежьих рынков (-84%, -77%) для вычисления вероятного дна текущего цикла и зон поддержки.",
    keywords: ["калькулятор дна медвежьего рынка bitcoin","до какого уровня упадет биткоин","исторические коррекции btc bear market","где дно рынка криптовалют","зона накопления на дне"],
  },
  "sravnenie-komissij-kriptobirzh": {
    title: "Сравнение Комиссий Криптобирж — Мейкер, Тейкер и Спред | BTCCO",
    description: "Сравните торговые комиссии мейкера и тейкера на Bybit, Binance, OKX, BingX, KuCoin и других площадках, чтобы экономить на каждой сделке.",
    keywords: ["сравнение комиссий криптобирж","самая дешевая криптобиржа","комиссии мейкер тейкер btc","тарифы криптобирж сравнение","как снизить комиссию на бирже"],
  },
  "model-stock-to-flow-bitcoin": {
    title: "Модель Stock-to-Flow (S2F) Bitcoin — Дефицит и Оценка PlanB | BTCCO",
    description: "Оцените знаменитую модель дефицита Stock-to-Flow от PlanB и математический прогноз цены Bitcoin на основе соотношения запаса и притока.",
    keywords: ["модель stock to flow bitcoin","s2f btc planb на русском","математическая модель дефицита биткоин","прогноз цены btc по s2f","оценка stock to flow золото и биткоин"],
  },
  "kalkulyator-pensii-i-fire-na-bitcoin": {
    title: "Калькулятор Пенсии и FIRE на Bitcoin — Финансовая Свобода | BTCCO",
    description: "Рассчитайте, сколько Bitcoin вам необходимо для досрочного выхода на пенсию по концепции FIRE с учетом безопасной ставки ежегодного вывода.",
    keywords: ["калькулятор пенсии и fire на bitcoin","финансовая независимость fire с криптой","ранний выход на пенсию с биткоином","сколько btc нужно на пенсию","безопасная ставка вывода капитала"],
  },
  "kalkulyator-celej-tejka-take-profit": {
    title: "Калькулятор Целей Тейк-Профита (Take Profit) — Ступенчатый Тейк | BTCCO",
    description: "Установите ступенчатые цели фиксации прибыли (Тейк-Профит), рассчитайте совокупную доходность и соотношение риск/прибыль для каждой цели.",
    keywords: ["калькулятор целей тейка take profit","как выставлять ступенчатый тейк профит","соотношение риск прибыль в крипте","калькулятор фиксации прибыли биткоин","лесенка тейк профитов"],
  },
};
