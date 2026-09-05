const fs = require("fs");

const ukData = {
  "bitcoin-profit-calculator": { ukSlug: "kalkulyator-prybutku-bitcoin", nameUk: "Калькулятор Прибутку Bitcoin", descUk: "Розрахуйте чистий прибуток або збиток (PnL) від торгівлі Bitcoin з урахуванням біржових комісій та ROI." },
  "bitcoin-dca-calculator": { ukSlug: "kalkulyator-dca-bitcoin", nameUk: "Калькулятор DCA Bitcoin", descUk: "Симуляція стратегії регулярного інвестування (DCA) у Bitcoin на основі офіційних історичних цін." },
  "satoshi-converter": { ukSlug: "konverter-satoshi-u-gryvni", nameUk: "Конвертер Сатоші в Гривні", descUk: "Миттєвий конвертер Сатоші в Гривні (UAH), Долари (USD) та Bitcoin (BTC) з курсами у реальному часі." },
  "fear-greed-index": { ukSlug: "indeks-strakhu-ta-zhadibnosti-bitcoin", nameUk: "Індекс Страху та Жадібності Bitcoin", descUk: "Відстежуйте щоденний індекс страху та жадібності крипторинку з історичним графіком та сигналами купівлі." },
  "bitcoin-halving-countdown": { ukSlug: "vidlik-do-khalvingu-bitcoin", nameUk: "Зворотний Відлік до Халвінгу Bitcoin", descUk: "Таймер зворотного відліку в реальному часі до 5-го халвінгу Bitcoin у 2028 році з оцінкою блоку та нагороди." },
  "mining-profitability-calculator": { ukSlug: "kalkulyator-prybutkovosti-mayningu-bitcoin", nameUk: "Калькулятор Прибутковості Майнінгу Bitcoin", descUk: "Розрахуйте дохід та чистий прибуток майнінгу на ASIC з урахуванням хешрейту, потужності та тарифу на електроенергію." },
  "crypto-roi-calculator": { ukSlug: "kalkulyator-roi-kryptovalyut", nameUk: "Калькулятор ROI Криптовалют", descUk: "Розрахуйте рентабельність інвестицій (ROI), чистий прибуток після комісій та мультиплікатор капіталу." },
  "crypto-tax-estimator": { ukSlug: "kalkulyator-podatkiv-na-kryptovalyutu", nameUk: "Калькулятор Податків на Криптовалюту", descUk: "Оцінка податкових зобов'язань на доходи від операцій з криптовалютою згідно з актуальним законодавством." },
  "crypto-liquidation-calculator": { ukSlug: "kalkulyator-tsiny-likvidatsiyi-krypto", nameUk: "Калькулятор Ціни Ліквідації Криптовалют", descUk: "Дізнайтеся точну ціну ліквідації та безпечну відстань для лонг і шорт позицій з кредитним плечем на ф'ючерсах." },
  "what-if-i-bought-bitcoin": { ukSlug: "shcho-yakby-ya-kupyv-bitcoin-ranishe", nameUk: "Що Якби я Купив Bitcoin Раніше?", descUk: "Дізнайтеся, скільки коштували б сьогодні 1 000 гривень або $100, інвестовані в Bitcoin у минулі роки." },
  "crypto-leverage-pnl-calculator": { ukSlug: "kalkulyator-kredytnoho-plecha-ta-pnl", nameUk: "Калькулятор Кредитного Плеча та PnL", descUk: "Розрахуйте потенційний прибуток, ризик та необхідну маржу для ф'ючерсних угод з плечем від 2x до 125x." },
  "bitcoin-cagr-calculator": { ukSlug: "kalkulyator-cagr-bitcoin", nameUk: "Калькулятор CAGR Bitcoin", descUk: "Виміряйте середньорічний темп зростання (CAGR) Bitcoin та порівняйте його прибутковість з іншими активами." },
  "bitcoin-future-value-calculator": { ukSlug: "kalkulyator-maybutnoyi-vartosti-bitcoin", nameUk: "Калькулятор Майбутньої Вартості Bitcoin", descUk: "Спрогнозуйте вартість вашого портфеля, якщо ціна Bitcoin досягне $200 000, $500 000 або $1 000 000." },
  "crypto-portfolio-calculator": { ukSlug: "kalkulyator-kryptoportfelya", nameUk: "Калькулятор Криптопортфеля", descUk: "Відстежуйте розподіл активів, загальну вартість портфеля та нереалізований PnL без підключення гаманців." },
  "bitcoin-currency-converter": { ukSlug: "konverter-valyut-bitcoin-u-gryvni", nameUk: "Конвертер Валют Bitcoin у Гривні", descUk: "Конвертуйте Bitcoin у Гривні (UAH), Долари (USD) та Євро (EUR) за офіційними курсами в реальному часі." },
  "crypto-unit-converter": { ukSlug: "konverter-odynyts-bitcoin", nameUk: "Конвертер Одиниць Bitcoin", descUk: "Миттєва конвертація всіх одиниць Bitcoin: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Сатоші." },
  "hash-rate-converter": { ukSlug: "konverter-kheshreyta-mayningu", nameUk: "Конвертер Хешрейту Майнінгу", descUk: "Конвертуйте обчислювальну потужність майнінгу між H/s, KH/s, MH/s, GH/s, TH/s, PH/s та EH/s." },
  "bitcoin-fee-estimator": { ukSlug: "kalkulyator-komisiy-merezhi-bitcoin", nameUk: "Калькулятор Комісій Мережі Bitcoin (Mempool)", descUk: "Отримайте актуальні рекомендації комісій у sat/vB з мемпулу для швидкої, стандартної чи економної транзакції." },
  "bitcoin-address-validator": { ukSlug: "validator-adres-bitcoin", nameUk: "Валідатор Адрес Bitcoin", descUk: "Перевірте коректність синтаксису та формату адрес Bitcoin (Legacy, SegWit Bech32, Taproot) перед надсиланням." },
  "bitcoin-rainbow-chart": { ukSlug: "rayduzhnyy-hrafik-bitcoin", nameUk: "Райдужний Графік Bitcoin (Rainbow Chart)", descUk: "Аналізуйте довгострокові ринкові цикли та найкращі зони для накопичення Bitcoin за логарифмічною регресією." },
  "bitcoin-ath-calculator": { ukSlug: "kalkulyator-ath-istorychnoho-maksymumu-bitcoin", nameUk: "Калькулятор ATH Bitcoin", descUk: "Розрахуйте відсоток просідання від історичного максимуму (ATH) та необхідне зростання для нового рекорду." },
  "bitcoin-inflation-calculator": { ukSlug: "kalkulyator-inflyatsiyi-bitcoin", nameUk: "Калькулятор Інфляції Bitcoin", descUk: "Порівняйте запрограмоване зниження емісії Bitcoin із знеціненням купівельної спроможності фіатних валют." },
  "bitcoin-millionaire-calculator": { ukSlug: "kalkulyator-bitcoin-milyonera", nameUk: "Калькулятор Bitcoin Мільйонера", descUk: "Дізнайтеся, скільки Bitcoin потрібно мати, щоб стати мільйонером у гривнях або доларах у майбутньому." },
  "bitcoin-sats-goal-calculator": { ukSlug: "kalkulyator-tsili-nakopychennya-satoshi", nameUk: "Калькулятор Мети Накопичення Сатоші", descUk: "Сплануйте щоденні накопичення (Stacking Sats), щоб увійти до Клубу 1 Мільйона Сатоші або більше." },
  "crypto-average-down-calculator": { ukSlug: "kalkulyator-userednennya-tsiny-krypto", nameUk: "Калькулятор Усереднення Ціни Криптовалюти", descUk: "Розрахуйте нову середню ціну входу та точку беззбитковості при докупці монет на просіданні ринку (Buy the Dip)." },
  "crypto-position-size-calculator": { ukSlug: "kalkulyator-rozmiru-pozytsiyi-ta-ryzyku", nameUk: "Калькулятор Розміру Позиції та Ризику", descUk: "Розрахуйте оптимальний розмір торгової позиції та ліміт ризику на угоду на основі капіталу та стоп-лосу." },
  "crypto-profit-target-calculator": { ukSlug: "kalkulyator-tsiley-fiksatsiyi-prybutku", nameUk: "Калькулятор Цілей Тейк-Профіту (Take Profit)", descUk: "Встановіть багаторівневі цілі фіксації прибутку та розрахуйте сукупний дохід і співвідношення ризик/прибуток." },
  "crypto-exchange-fee-calculator": { ukSlug: "porivnyannya-komisiy-kryptobirzh", nameUk: "Порівняння Комісій Криптобірж", descUk: "Порівняйте торгові комісії мейкера і тейкера на Binance, Bybit, OKX, WhiteBIT та інших провідних біржах." },
  "bitcoin-stock-to-flow": { ukSlug: "model-stock-to-flow-bitcoin", nameUk: "Модель Stock-to-Flow (S2F) Bitcoin", descUk: "Оцінка класичної моделі дефіцитності Stock-to-Flow від PlanB та довгострокові прогнози вартості Bitcoin." },
  "crypto-staking-calculator": { ukSlug: "kalkulyator-dokhidnosti-steykingu-krypto", nameUk: "Калькулятор Дохідності Стейкінгу Криптовалют", descUk: "Розрахуйте складний відсоток (APY) та пасивний дохід від стейкінгу Ethereum, Solana та інших PoS-монет." },
  "bitcoin-atm-fee-calculator": { ukSlug: "kalkulyator-komisiy-kryptomativ-bitcoin", nameUk: "Калькулятор Комісій Криптоматів Bitcoin (ATM)", descUk: "Розрахуйте реальні комісії та націнку обмінного курсу під час купівлі Bitcoin за готівку у криптоматах." },
  "bitcoin-bear-market-calculator": { ukSlug: "kalkulyator-dna-vedmezhoho-rynku-bitcoin", nameUk: "Калькулятор Дна Ведмежого Ринку Bitcoin", descUk: "Аналіз історичних корекцій минулих ведмежих циклів (-84%, -77%) для визначення ймовірного дна ринку." },
  "bitcoin-halving-price-calculator": { ukSlug: "kalkulyator-tsiny-pislya-khalvingu-bitcoin", nameUk: "Калькулятор Ціни Після Халвінгу Bitcoin", descUk: "Оцінка мультиплікаторів зростання курсу через 6, 12 та 18 місяців після попередніх халвінгів Bitcoin." },
  "bitcoin-wealth-percentile": { ukSlug: "kalkulyator-protsentylu-bahatstva-bitcoin", nameUk: "Калькулятор Процентиля Багатства Bitcoin", descUk: "Дізнайтеся свій світовий процентиль серед власників Bitcoin на основі ончейн-розподілу адрес блокчейну." },
  "bitcoin-retirement-calculator": { ukSlug: "kalkulyator-pensiyi-ta-fire-na-bitcoin", nameUk: "Калькулятор Пенсії та FIRE на Bitcoin", descUk: "Розрахуйте, скільки Bitcoin необхідно для раннього виходу на пенсію та фінансової незалежності (FIRE)." }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add ukSlug, nameUk, descUk, categoryUk to ToolSlugMapping interface
content = content.replace(
  "  ruSlug: string;\n",
  "  ruSlug: string;\n  ukSlug: string;\n"
);
content = content.replace(
  "  nameRu: string;\n",
  "  nameRu: string;\n  nameUk: string;\n"
);
content = content.replace(
  "  descRu: string;\n",
  "  descRu: string;\n  descUk: string;\n"
);
content = content.replace(
  '  categoryRu: "Калькуляторы" | "Рынок" | "Конвертеры" | "Технический";\n',
  '  categoryRu: "Калькуляторы" | "Рынок" | "Конвертеры" | "Технический";\n  categoryUk: "Калькулятори" | "Ринок" | "Конвертери" | "Технічні";\n'
);

// 2. Add uk fields to each item in SLUG_MAP
const catUkMap = {
  calculators: "Калькулятори",
  market: "Ринок",
  converters: "Конвертери",
  technical: "Технічні"
};

for (const [enSlug, data] of Object.entries(ukData)) {
  const marker = `enSlug: "${enSlug}",`;
  const idx = content.indexOf(marker);
  if (idx === -1) {
    console.error(`Could not find marker for ${enSlug}`);
    continue;
  }

  const nextMarker = content.indexOf("enSlug:", idx + marker.length);
  const itemSnippet = content.substring(idx, nextMarker !== -1 ? nextMarker : idx + 3500);

  const ruSlugMatch = itemSnippet.match(/ruSlug: "[^"]+",\n/);
  if (ruSlugMatch) {
    content = content.replace(
      ruSlugMatch[0],
      `${ruSlugMatch[0]}    ukSlug: "${data.ukSlug}",\n`
    );
  }

  const nameRuMatch = itemSnippet.match(/nameRu: "[^"]+",\n/);
  if (nameRuMatch) {
    content = content.replace(
      nameRuMatch[0],
      `${nameRuMatch[0]}    nameUk: "${data.nameUk}",\n`
    );
  }

  const descRuMatch = itemSnippet.match(/descRu: "[^"]+",\n/);
  if (descRuMatch) {
    content = content.replace(
      descRuMatch[0],
      `${descRuMatch[0]}    descUk: "${data.descUk}",\n`
    );
  }

  const catRuMatch = itemSnippet.match(/categoryRu: "[^"]+",\n/);
  if (catRuMatch) {
    const origCatMatch = itemSnippet.match(/category: "(calculators|market|converters|technical)"/);
    const catUk = catUkMap[origCatMatch ? origCatMatch[1] : "calculators"];
    content = content.replace(
      catRuMatch[0],
      `${catRuMatch[0]}    categoryUk: "${catUk}",\n`
    );
  }
}

// 3. Add getMappingByUkSlug and 14-way helpers
const langs = [
  { code: "en", base: "/tools", slugKey: "enSlug" },
  { code: "es", base: "/es/herramientas", slugKey: "esSlug" },
  { code: "de", base: "/de/werkzeuge", slugKey: "deSlug" },
  { code: "fr", base: "/fr/outils", slugKey: "frSlug" },
  { code: "pt", base: "/pt/ferramentas", slugKey: "ptSlug" },
  { code: "it", base: "/it/strumenti", slugKey: "itSlug" },
  { code: "nl", base: "/nl/tools", slugKey: "nlSlug" },
  { code: "pl", base: "/pl/narzedzia", slugKey: "plSlug" },
  { code: "tr", base: "/tr/araclar", slugKey: "trSlug" },
  { code: "sv", base: "/sv/verktyg", slugKey: "svSlug" },
  { code: "ro", base: "/ro/instrumente", slugKey: "roSlug" },
  { code: "id", base: "/id/alat", slugKey: "idSlug" },
  { code: "ru", base: "/ru/instrumenty", slugKey: "ruSlug" }
];

let helpersCode = `
export function getMappingByUkSlug(ukSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.ukSlug === ukSlug);
}
`;

for (const lang of langs) {
  const capitalized = lang.code.charAt(0).toUpperCase() + lang.code.slice(1);
  helpersCode += `
export function getUkUrlFor${capitalized}Slug(${lang.code}Slug: string): string {
  const m = getMappingBy${capitalized}Slug(${lang.code}Slug);
  return m ? \`/uk/instrumenty/\${m.ukSlug}\` : "/uk/instrumenty";
}
`;
}

for (const lang of langs) {
  const capitalized = lang.code.charAt(0).toUpperCase() + lang.code.slice(1);
  helpersCode += `
export function get${capitalized}UrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? \`${lang.base}/\${m.${lang.slugKey}}\` : "${lang.base}";
}
`;
}

content += helpersCode;

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated src/lib/slug-map.ts with Ukrainian mapping and 14-way helpers!");
