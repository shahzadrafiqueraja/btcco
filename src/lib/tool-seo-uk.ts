// Ukrainian SEO Metadata Registry for all 35 Tools with 14-Way Symmetrical Hreflang Clusters
import type { Metadata } from "next";
import { getMappingByUkSlug } from "./slug-map";

export interface ToolSEOMetaUk {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataUk(ukSlug: string, meta: ToolSEOMetaUk): Metadata {
  const mapping = getMappingByUkSlug(ukSlug);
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
  const ruUrl = mapping ? `${SITE}/ru/instrumenty/${mapping.ruSlug}` : `${SITE}/ru/instrumenty`;
  const ukUrl = `${SITE}/uk/instrumenty/${ukSlug}`;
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
      canonical: ukUrl,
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
      url: ukUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "uk_UA",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export function buildWebAppSchemaUk(ukSlug: string, toolName: string, desc: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${toolName} — BTCCO`,
    url: `${SITE}/uk/instrumenty/${ukSlug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: desc,
  };
}

export function buildBreadcrumbSchemaUk(ukSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Головна",
        item: `${SITE}/uk`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Інструменти",
        item: `${SITE}/uk/instrumenty`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/uk/instrumenty/${ukSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_UK: Record<string, ToolSEOMetaUk> = {
  "kalkulyator-prybutku-bitcoin": {
    title: "Калькулятор Прибутку Bitcoin — Чистий Прибуток та PnL Онлайн | BTCCO",
    description: "Розрахуйте чистий прибуток або збиток (PnL) від угод з Bitcoin у Гривнях (UAH) та USD з повним урахуванням біржових комісій мейкера і тейкера.",
    keywords: ["калькулятор прибутку bitcoin","розрахунок профіту криптовалюти","калькулятор pnl bitcoin","прибуток від торгівлі btc uah","як розрахувати дохід біткоїн"],
  },
  "kalkulyator-dca-bitcoin": {
    title: "Калькулятор DCA Bitcoin — Симуляція Регулярних Накопичень | BTCCO",
    description: "Симулюйте стратегію регулярних покупок (Dollar Cost Averaging - DCA) у Bitcoin на основі реальних історичних котирувань. Порівняння з разовою купівлею.",
    keywords: ["калькулятор dca bitcoin","регулярні накопичення bitcoin","dca калькулятор криптовалют","стратегія dca btc","усереднення доларової вартості біткоїн"],
  },
  "konverter-satoshi-u-gryvni": {
    title: "Конвертер Сатоші в Гривні — Живий Курс Satoshi, Bitcoin та UAH | BTCCO",
    description: "Миттєвий конвертер Сатоші в Гривні (UAH), Долари (USD) та Bitcoin (BTC) за актуальним біржовим курсом з повною таблицею одиниць вимірювання.",
    keywords: ["конвертер сатоші в гривні","скільки коштує 1 сатоші у гривнях","сатоші в uah онлайн","курс сатоші до гривні","переведення біткоїна в сатоші"],
  },
  "indeks-strakhu-ta-zhadibnosti-bitcoin": {
    title: "Індекс Страху та Жадібності Bitcoin Сьогодні — Настрої Ринку | BTCCO",
    description: "Слідкуйте за настроями крипторинку онлайн: індекс Fear & Greed на сьогодні, 30-денний графік динаміки та історичні точки купівлі при екстремальному страху.",
    keywords: ["індекс страху та жадібності bitcoin","fear and greed index crypto сьогодні","настрій крипторинку","коли купувати біткоїн","індикатор страху btc"],
  },
  "vidlik-do-khalvingu-bitcoin": {
    title: "Зворотний Відлік до Халвінгу Bitcoin 2028 — Блоки та Нагороди | BTCCO",
    description: "Живий таймер зворотного відліку до 5-го халвінгу Bitcoin у 2028 році. Відстежуйте кількість блоків, що залишилися, та динаміку зниження нагороди майнерів.",
    keywords: ["зворотний відлік халвінг bitcoin","коли наступний халвінг біткоїна 2028","таймер халвінгу btc","нагорода за блок біткоїн","4 річний цикл біткоїна"],
  },
  "kalkulyator-prybutkovosti-mayningu-bitcoin": {
    title: "Калькулятор Прибутковості Майнінгу Bitcoin — Дохід ASIC та Розетка | BTCCO",
    description: "Розрахуйте окупність та чистий прибуток майнінгу Bitcoin на ASIC з урахуванням хешрейту, енергоспоживання (Вт) та вартості електроенергії (грн/кВт⋅год).",
    keywords: ["калькулятор прибутковості майнінгу bitcoin","чи вигідний майнінг btc зараз","прибутковість asic майнерів","вартість розетки для майнінгу","окупність асіка калькулятор"],
  },
  "kalkulyator-roi-kryptovalyut": {
    title: "Калькулятор ROI Криптовалют — Окупність Інвестицій та Мультиплікатор | BTCCO",
    description: "Розрахуйте коефіцієнт окупності інвестицій (ROI), чистий прибуток після сплати комісій та мультиплікатор капіталу для угод з криптовалютою.",
    keywords: ["калькулятор roi криптовалют","як розрахувати roi в крипті","мультиплікатор прибутку btc","формула roi інвестицій","відсоток дохідності біткоїн"],
  },
  "kalkulyator-podatkiv-na-kryptovalyutu": {
    title: "Калькулятор Податків на Криптовалюту в Україні 2026 | BTCCO",
    description: "Оцініть суму податку на доходи фізичних осіб (ПДФО 18% + військовий збір) з прибутку від операцій з криптовалютою згідно з актуальним законодавством.",
    keywords: ["калькулятор податків на криптовалюту","податок на біткоїн в україні","пдфо з криптовалюти 2026","як декларувати дохід з крипти","оподаткування цифрових активів"],
  },
  "shcho-yakby-ya-kupyv-bitcoin-ranishe": {
    title: "Що Якби я Купив Bitcoin Раніше? — Машина Часу Інвестицій | BTCCO",
    description: "Дізнайтеся, скільки коштували б сьогодні 1 000 гривень або $100, вкладені в Bitcoin у 2011–2024 роках. Реальні історичні дані дохідності.",
    keywords: ["що якби я купив bitcoin раніше","скільки коштував біткоїн у 2015","машина часу біткоїн","1000 доларів у bitcoin у минулому","історична дохідність btc"],
  },
  "kalkulyator-tsiny-likvidatsiyi-krypto": {
    title: "Калькулятор Ціни Ліквідації Криптовалют — Лонг і Шорт Ф'ючерси | BTCCO",
    description: "Дізнайтеся точну ціну ліквідації та безпечну дистанцію для лонг і шорт позицій з кредитним плечем на Binance, Bybit, OKX та WhiteBIT.",
    keywords: ["калькулятор ціни ліквідації крипто","ціна ліквідації ф'ючерсів btc","як уникнути ліквідації маржі","ізольована маржа розрахунок","відстань до ліквідації"],
  },
  "kalkulyator-dokhidnosti-steykingu-krypto": {
    title: "Калькулятор Дохідності Стейкінгу Криптовалют — Складний Відсоток APY | BTCCO",
    description: "Розрахуйте винагороди за стейкінг криптовалют з урахуванням складного відсотка (APY/APR), регулярного автореінвестування та комісії валідатора.",
    keywords: ["калькулятор дохідності стейкінгу крипто","пасивний дохід від стейкінгу eth sol","складний відсоток apy криптовалюта","розрахунок прибутку від валідатора","чи вигідний стейкінг зараз"],
  },
  "kalkulyator-cagr-bitcoin": {
    title: "Калькулятор CAGR Bitcoin — Середньорічний Темп Зростання | BTCCO",
    description: "Виміряйте середньорічний темп зростання (CAGR) Bitcoin за 1, 3, 5 і 10 років та порівняйте його ефективність з золотом, S&P 500 та нерухомістю.",
    keywords: ["калькулятор cagr bitcoin","середньорічне зростання біткоїна","cagr криптовалют розрахунок","дохідність btc проти sp500","складний річний відсоток bitcoin"],
  },
  "kalkulyator-rozmiru-pozytsiyi-ta-ryzyku": {
    title: "Калькулятор Розміру Позиції та Ризику — Ризик-Менеджмент 1–2% | BTCCO",
    description: "Розрахуйте математично вивірений розмір торгової позиції на основі вашого торгового балансу, допустимого ризику (1–2%) та відстані до стоп-лосу.",
    keywords: ["калькулятор розміру позиції та ризику","ризик менеджмент у криптотрейдингу","розрахунок обсягу угоди біткоїн","розмір позиції зі стоп лосом","формула ризику на угоду"],
  },
  "kalkulyator-maybutnoyi-vartosti-bitcoin": {
    title: "Калькулятор Майбутньої Вартості Bitcoin — Прогноз Накопичень | BTCCO",
    description: "Спрогнозуйте вартість ваших накопичень у Bitcoin через 5, 10 або 20 років при різних річних сценаріях зростання курсу (від консервативного до бичачого).",
    keywords: ["калькулятор майбутньої вартості bitcoin","прогноз ціни біткоїна 2030","скільки коштуватиме bitcoin в майбутньому","майбутня вартість btc калькулятор","складний відсоток біткоїн"],
  },
  "kalkulyator-kryptoportfelya": {
    title: "Калькулятор Криптопортфеля — Розподіл Активів та Баланс | BTCCO",
    description: "Зручний калькулятор для моніторингу криптопортфеля: розрахуйте сукупну вартість, відсоткові частки активів та нереалізований PnL без ризику витоку ключів.",
    keywords: ["калькулятор криптопортфеля","облік прибутку криптовалют","відстеження балансу bitcoin","розподіл активів у крипті","диверсифікація портфеля btc"],
  },
  "konverter-valyut-bitcoin-u-gryvni": {
    title: "Конвертер Валют Bitcoin у Гривні — Офіційний Курс BTC/UAH | BTCCO",
    description: "Миттєва конвертація між Bitcoin (BTC), Гривнею (UAH), Доларом США (USD) та Євро (EUR) за живими курсами криптовалютних бірж.",
    keywords: ["конвертер валют bitcoin у гривні","курс біткоїна до гривні сьогодні","перевести btc у uah","калькулятор біткоїн гривня","скільки коштує біткоїн у гривнях"],
  },
  "konverter-odynyts-bitcoin": {
    title: "Конвертер Одиниць Bitcoin — Сатоші, Біти, mBTC та BTC | BTCCO",
    description: "Швидкий та зручний конвертер усіх номіналів мережі Bitcoin: сатоші (sat), біти (bits), мікробіткоїни (μBTC), міллібіткоїни (mBTC) та цілі BTC.",
    keywords: ["конвертер одиниць bitcoin","скільки сатоші в біткоїні","перевести сатоші в біти","mbtc в btc калькулятор","номінали біткоїн одиниць"],
  },
  "konverter-kheshreyta-mayningu": {
    title: "Конвертер Хешрейту Майнінгу — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Конвертер обчислювальної потужності майнінгу: миттєве переведення між H/s, KH/s, MH/s, GH/s, TH/s, PH/s та EH/s для оцінки обладнання.",
    keywords: ["конвертер хешрейту майнінгу","переведення th/s в eh/s","таблиця одиниць хешрейту","обчислювальна потужність bitcoin","майнінг хешрейт калькулятор"],
  },
  "kalkulyator-komisiy-merezhi-bitcoin": {
    title: "Калькулятор Комісій Мережі Bitcoin — Онлайн Оцінка Mempool | BTCCO",
    description: "Дізнайтеся актуальні рекомендовані комісії мережі Bitcoin у sat/vB та доларах для пріоритетного, стандартного чи економного підтвердження у блоці.",
    keywords: ["калькулятор комісій мережі bitcoin","комісія мемпул біткоїн зараз","sat vb в долари калькулятор","вартість транзакції bitcoin","як зменшити комісію btc"],
  },
  "validator-adres-bitcoin": {
    title: "Валідатор Адрес Bitcoin — Перевірка Legacy, SegWit та Taproot | BTCCO",
    description: "Безкоштовна онлайн перевірка синтаксису адреси Bitcoin: розпізнає формати Legacy (1...), SegWit P2SH (3...), Native SegWit Bech32 (bc1q...) та Taproot (bc1p...).",
    keywords: ["валідатор адрес bitcoin","перевірка правильності адреси біткоїн","формат адреси btc перевірити","валідність bech32 taproot","помилка адреси bitcoin"],
  },
  "rayduzhnyy-hrafik-bitcoin": {
    title: "Райдужний Графік Bitcoin (Rainbow Chart) — Індикатор Циклів | BTCCO",
    description: "Інтерактивний райдужний графік Bitcoin (Rainbow Chart) на базі логарифмічної регресії. Довгостроковий орієнтир фаз ринку: від 'Розпродаж' до 'Бульбашка'.",
    keywords: ["райдужний графік bitcoin","rainbow chart btc українською","логарифмічна регресія біткоїн","фази циклу біткоїна","коли досягне піку bitcoin"],
  },
  "kalkulyator-ath-istorychnoho-maksymumu-bitcoin": {
    title: "Калькулятор ATH Bitcoin — Просідання від Піку та Відновлення | BTCCO",
    description: "Розрахуйте, на скільки відсотків ціна Bitcoin впала від історичного максимуму (All-Time High) та скільки відсотків зростання потрібно для оновлення рекорду.",
    keywords: ["калькулятор ath bitcoin","історичний максимум біткоїна","просідання від піку btc","скільки відсотків до ath bitcoin","відновлення курсу криптовалют"],
  },
  "kalkulyator-inflyatsiyi-bitcoin": {
    title: "Калькулятор Інфляції Bitcoin — Дефляційна Модель vs Фіат | BTCCO",
    description: "Порівняйте дефляційну монетарну політику та обмежену емісію Bitcoin із знеціненням купівельної спроможності гривні, долара та євро.",
    keywords: ["калькулятор інфляції bitcoin","рівень інфляції біткоїна 2026","купівельна спроможність btc","знецінення фіату проти біткоїн","дефляційна модель btc"],
  },
  "kalkulyator-bitcoin-milyonera": {
    title: "Калькулятор Bitcoin Мільйонера — Скільки BTC Потрібно для Багатства | BTCCO",
    description: "Дізнайтеся, скільки часток або цілих монет Bitcoin вам потрібно мати сьогодні, щоб ваш капітал сягнув 1 мільйона гривень або доларів при цілі курсу $250k–$1M.",
    keywords: ["калькулятор bitcoin мільйонера","скільки біткоїнів потрібно щоб розбагатіти","як стати мільйонером на bitcoin","ціль накопичення btc","1 мільйон доларів у криптовалюті"],
  },
  "kalkulyator-tsili-nakopychennya-satoshi": {
    title: "Калькулятор Мети Накопичення Сатоші — План Stacking Sats | BTCCO",
    description: "Складіть дисциплінований щоденний або щомісячний план накопичення сатоші, щоб гарантовано накопичити 1 000 000, 10 000 000 або цілий 1 BTC.",
    keywords: ["калькулятор мети накопичення сатоші","stacking sats стратегія","план купівлі сатоші щодня","як накопичити 1 біткоїн","клуб мільйонерів сатоші"],
  },
  "kalkulyator-tsiny-pislya-khalvingu-bitcoin": {
    title: "Калькулятор Ціни Після Халвінгу Bitcoin — Моделювання Мультиплікаторів | BTCCO",
    description: "Розрахуйте прогнозований курс Bitcoin через 6, 12 та 18 місяців після халвінгу на основі відносних мультиплікаторів зростання 2012, 2016 та 2020 років.",
    keywords: ["калькулятор ціни після халвінгу bitcoin","зростання біткоїна після халвінгу","історичні цикли зростання btc","мультиплікатор ціни біткоїна","прогноз курсу біткоїна після 2024"],
  },
  "kalkulyator-kredytnoho-plecha-ta-pnl": {
    title: "Калькулятор Кредитного Плеча та PnL — Маржа, ROE та Ризик | BTCCO",
    description: "Розрахуйте потенційний прибуток, максимальний ризик та розмір гарантійного забезпечення (маржі) для ф'ючерсів з плечем від 2x до 125x.",
    keywords: ["калькулятор кредитного плеча та pnl","розрахунок маржі ф'ючерси крипта","roe торгівля з плечем bitcoin","калькулятор маржинальної торгівлі","ризик ф'ючерсів btc"],
  },
  "kalkulyator-komisiy-kryptomativ-bitcoin": {
    title: "Калькулятор Комісій Криптоматів Bitcoin (ATM) — Реальна Націнка | BTCCO",
    description: "Розрахуйте приховані комісії та спред курсу у фізичних криптоматах (Bitcoin ATM) порівняно з біржовою ціною купівлі та продажу монет.",
    keywords: ["калькулятор комісій криптоматів bitcoin","яка комісія в біткоїн банкоматі","bitcoin atm комісія прихована","купити біткоїн за готівку калькулятор","курс btc у криптоматах"],
  },
  "kalkulyator-protsentylu-bahatstva-bitcoin": {
    title: "Калькулятор Процентиля Багатства Bitcoin — Ваш Світовий Ранг | BTCCO",
    description: "Введіть кількість ваших монет і дізнайтеся, до якого відсотка найбагатших власників Bitcoin у світі ви належите за ончейн-даними розподілу адрес.",
    keywords: ["калькулятор процентилю багатства bitcoin","який відсоток людей має 1 біткоїн","ончейн розподіл біткоїн адрес","багатство у криптовалюті ранг","топ власників bitcoin статистика"],
  },
  "kalkulyator-userednennya-tsiny-krypto": {
    title: "Калькулятор Усереднення Ціни Криптовалюти — Buy the Dip | BTCCO",
    description: "Розрахуйте нову середню ціну входу в позицію та точку беззбитковості (breakeven) після додаткової купівлі криптовалюти на просіданні ринку.",
    keywords: ["калькулятор усереднення ціни криптовалюти","як усереднювати позицію в крипті","середня ціна купівлі біткоїна","стратегія buy the dip btc","точка беззбитковості криптовалюта"],
  },
  "kalkulyator-dna-vedmezhoho-rynku-bitcoin": {
    title: "Калькулятор Дна Ведмежого Ринку Bitcoin — Моделювання Просідань | BTCCO",
    description: "Аналізуйте глибину минулих ведмежих ринків (-84% у 2018, -77% у 2022) та розраховуйте ймовірні рівні розвороту і цінового дна поточного циклу.",
    keywords: ["калькулятор дна ведмежого ринку bitcoin","де дно біткоїна розрахунок","історичні падіння btc","просідання ведмежого ринку крипти","як визначити дно біткоїн"],
  },
  "porivnyannya-komisiy-kryptobirzh": {
    title: "Порівняння Комісій Криптобірж 2026 — Binance, Bybit, WhiteBIT | BTCCO",
    description: "Порівняйте торгові комісії мейкера і тейкера на провідних спотових та ф'ючерсних біржах: Binance, Bybit, WhiteBIT, OKX, Kraken та Huobi.",
    keywords: ["порівняння комісій криптобірж","комісія бінанс та байбіт","де найнижча комісія на криптобіржі","комісія whitebit спот ф'ючерси","тариф мейкера і тейкера крипта"],
  },
  "model-stock-to-flow-bitcoin": {
    title: "Модель Stock-to-Flow (S2F) Bitcoin — Оцінка Дефіцитності Монет | BTCCO",
    description: "Інтерактивний аналіз математичної моделі Stock-to-Flow від PlanB: зв'язок між халвінгами, зменшенням інфляції пропозиції та ціновими трендами Bitcoin.",
    keywords: ["модель stock to flow bitcoin","s2f біткоїн модель графік","оцінка дефіцитності btc","план b stock to flow прогноз","співвідношення запасів до видобутку btc"],
  },
  "kalkulyator-pensiyi-ta-fire-na-bitcoin": {
    title: "Калькулятор Пенсії та FIRE на Bitcoin — Фінансова Незалежність | BTCCO",
    description: "Розрахуйте, скільки Bitcoin потрібно для дострокового виходу на пенсію за правилом безпечного вилучення 4% (рух FIRE) та повного забезпечення життя.",
    keywords: ["калькулятор пенсії та fire на bitcoin","рання пенсія на криптовалюті","фінансова незалежність bitcoin fire","правило 4 відсотків біткоїн","жити на відсотки з bitcoin"],
  },
  "kalkulyator-tsiley-fiksatsiyi-prybutku": {
    title: "Калькулятор Цілей Тейк-Профіту (Take Profit) — Драбинка Продажу | BTCCO",
    description: "Складіть стратегію поступового закриття прибуткової позиції (Take Profit драбинкою): розрахуйте зважену ціну продажу та загальний зафіксований прибуток.",
    keywords: ["калькулятор цілей тейк-профіту","як фіксувати прибуток у крипті","стратегія закриття позиції сходинками","зважена ціна тейк профіту","take profit драбинка btc"],
  },
};
