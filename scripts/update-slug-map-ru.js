const fs = require("fs");

const ruData = {
  "bitcoin-profit-calculator": { ruSlug: "kalkulyator-pribyli-bitcoin", nameRu: "Калькулятор Прибыли Bitcoin", descRu: "Рассчитайте чистую прибыль или убыток (PnL) от торговли Bitcoin с полным вычетом биржевых комиссий." },
  "bitcoin-dca-calculator": { ruSlug: "kalkulyator-dca-bitcoin", nameRu: "Калькулятор DCA Bitcoin", descRu: "Симуляция стратегии регулярных накоплений (Dollar Cost Averaging - DCA) в Bitcoin на основе реальных исторических цен." },
  "satoshi-converter": { ruSlug: "konverter-satoshi-v-rubli", nameRu: "Конвертер Сатоши в Рубли", descRu: "Мгновенный конвертер Сатоши в Рубли (RUB), Доллары (USD) и Bitcoin (BTC) с живыми курсами и таблицей единиц." },
  "fear-greed-index": { ruSlug: "indeks-straha-i-zhadnosti-bitcoin", nameRu: "Индекс Страха и Жадности Bitcoin", descRu: "Отслеживайте настроения крипторынка сегодня с 30-дневным историческим графиком и уровнями для покупки." },
  "bitcoin-halving-countdown": { ruSlug: "obratnyj-otschet-halving-bitcoin", nameRu: "Обратный Отсчет до Халвинга Bitcoin", descRu: "Таймер обратного отсчета в реальном времени до 5-го халвинга Bitcoin в 2028 году на основе данных блокчейна." },
  "mining-profitability-calculator": { ruSlug: "kalkulyator-dohodnosti-majninga-bitcoin", nameRu: "Калькулятор Доходности Майнинга Bitcoin", descRu: "Рассчитайте доход и чистую прибыль майнинга на ASIC с учетом хешрейта, мощности и тарифа на электроэнергию (руб/кВт⋅ч)." },
  "crypto-roi-calculator": { ruSlug: "kalkulyator-roi-kriptovalyut", nameRu: "Калькулятор ROI Криптовалют", descRu: "Рассчитайте окупаемость инвестиций (ROI), чистую прибыль после комиссий и мультипликатор капитала ваших сделок." },
  "crypto-tax-estimator": { ruSlug: "kalkulyator-naloga-na-kriptovalyutu-ndfl", nameRu: "Калькулятор Налога на Криптовалюту (НДФЛ)", descRu: "Оценка НДФЛ (13% / 15%) от дохода с операций с криптовалютой в соответствии с налоговым законодательством." },
  "crypto-liquidation-calculator": { ruSlug: "kalkulyator-ceny-likvidacii-kripto", nameRu: "Калькулятор Цены Ликвидации Криптовалюты", descRu: "Узнайте точную цену ликвидации и безопасное расстояние для лонг и шорт позиций с кредитным плечом на фьючерсах." },
  "what-if-i-bought-bitcoin": { ruSlug: "chto-esli-by-ya-kupil-bitcoin-ranshe", nameRu: "Что Если бы я Купил Bitcoin Раньше?", descRu: "Узнайте, сколько стоили бы сегодня 10 000 рублей или $100, вложенные в Bitcoin в период с 2011 по 2024 год." },
  "crypto-leverage-pnl-calculator": { ruSlug: "kalkulyator-kreditnogo-plecha-i-pnl", nameRu: "Калькулятор Кредитного Плеча и PnL", descRu: "Рассчитайте потенциальную прибыль, максимальный риск и необходимую маржу для фьючерсов с плечом от 2x до 100x." },
  "bitcoin-cagr-calculator": { ruSlug: "kalkulyator-cagr-bitcoin", nameRu: "Калькулятор CAGR Bitcoin", descRu: "Измерьте среднегодовой темп роста (CAGR) Bitcoin и сравните его доходность с золотом, акциями и недвижимостью." },
  "bitcoin-future-value-calculator": { ruSlug: "kalkulyator-buduschej-stoimosti-bitcoin", nameRu: "Калькулятор Будущей Стоимости Bitcoin", descRu: "Спрогнозируйте стоимость вашего портфеля, если цена Bitcoin достигнет $200 000, $500 000 или $1 000 000." },
  "crypto-portfolio-calculator": { ruSlug: "kalkulyator-kripto-portfelya", nameRu: "Калькулятор Крипто Портфеля", descRu: "Отслеживайте распределение активов, общую стоимость портфеля и нереализованный PnL без подключения кошельков." },
  "bitcoin-currency-converter": { ruSlug: "konverter-valyut-bitcoin-rubli", nameRu: "Конвертер Валют Bitcoin в Рубли", descRu: "Конвертируйте Bitcoin в Рубли (RUB), Доллары (USD) и Евро (EUR) по официальным курсам в реальном времени." },
  "crypto-unit-converter": { ruSlug: "konverter-edinic-bitcoin", nameRu: "Конвертер Единиц Bitcoin", descRu: "Мгновенная конвертация всех единиц Bitcoin: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Сатоши." },
  "hash-rate-converter": { ruSlug: "konverter-heshrejta-majninga", nameRu: "Конвертер Хешрейта Майнинга", descRu: "Конвертируйте вычислительную мощность майнинга между H/s, KH/s, MH/s, GH/s, TH/s, PH/s и EH/s." },
  "bitcoin-fee-estimator": { ruSlug: "kalkulyator-komissij-seti-bitcoin", nameRu: "Калькулятор Комиссий Сети Bitcoin (Mempool)", descRu: "Получите рекомендации по комиссии в sat/vB из мемпула для быстрой, стандартной или экономичной транзакции." },
  "bitcoin-address-validator": { ruSlug: "validator-adresov-bitcoin", nameRu: "Валидатор Адресов Bitcoin", descRu: "Проверьте корректность синтаксиса и формата адресов Bitcoin (Legacy, SegWit Bech32, Taproot) перед отправкой средств." },
  "bitcoin-rainbow-chart": { ruSlug: "raduzhnyj-grafik-bitcoin", nameRu: "Радужный График Bitcoin (Rainbow Chart)", descRu: "Анализируйте долгосрочные рыночные циклы и лучшие зоны для накопления Bitcoin с помощью логарифмических полос." },
  "bitcoin-ath-calculator": { ruSlug: "kalkulyator-ath-istoricheskogo-maksimuma-bitcoin", nameRu: "Калькулятор Исторического Максимума (ATH) Bitcoin", descRu: "Рассчитайте процент падения от исторического максимума (ATH) и необходимый рост для достижения нового рекорда." },
  "bitcoin-inflation-calculator": { ruSlug: "kalkulyator-inflyacii-bitcoin", nameRu: "Калькулятор Инфляции Bitcoin", descRu: "Сравните математически снижающуюся эмиссию Bitcoin с обесцениванием покупательной способности фиатных валют." },
  "bitcoin-millionaire-calculator": { ruSlug: "kalkulyator-bitcoin-millionera", nameRu: "Калькулятор Bitcoin Миллионера", descRu: "Узнайте, сколько Bitcoin вам нужно иметь, чтобы стать миллионером в рублях или долларах в будущем." },
  "bitcoin-sats-goal-calculator": { ruSlug: "kalkulyator-celi-nakopleniya-satoshi", nameRu: "Калькулятор Цели Накопления Сатоши", descRu: "Спланируйте ежедневные накопления, чтобы войти в Клуб 1 Миллиона Сатоши (0,01 BTC) или больше." },
  "crypto-average-down-calculator": { ruSlug: "kalkulyator-usredneniya-ceny-kriptovalyuty", nameRu: "Калькулятор Усреднения Цены Криптовалюты", descRu: "Рассчитайте новую среднюю цену входа и порог безубыточности при докупке монет на просадке рынка (Buy the Dip)." },
  "crypto-position-size-calculator": { ruSlug: "kalkulyator-razmera-pozicii-i-riska", nameRu: "Калькулятор Размера Позиции и Риска", descRu: "Рассчитайте оптимальный размер позиции и лимит риска на сделку на основе баланса депозита и стоп-лосса." },
  "crypto-profit-target-calculator": { ruSlug: "kalkulyator-celej-tejka-take-profit", nameRu: "Калькулятор Целей Тейк-Профита (Take Profit)", descRu: "Установите ступенчатые цели фиксации прибыли и рассчитайте совокупный доход и соотношение риск/прибыль." },
  "crypto-exchange-fee-calculator": { ruSlug: "sravnenie-komissij-kriptobirzh", nameRu: "Сравнение Комиссий Криптобирж", descRu: "Сравните торговые комиссии мейкера и тейкера на Bybit, Binance, OKX, BingX и других ведущих криптобиржах." },
  "bitcoin-stock-to-flow": { ruSlug: "model-stock-to-flow-bitcoin", nameRu: "Модель Stock-to-Flow (S2F) Bitcoin", descRu: "Оценка классической модели дефицита Stock-to-Flow от PlanB и долгосрочные прогнозы стоимости Bitcoin." },
  "crypto-staking-calculator": { ruSlug: "kalkulyator-dohodnosti-stejkinga-kripto", nameRu: "Калькулятор Доходности Стейкинга Криптовалют", descRu: "Рассчитайте сложный процент (APY) и пассивный доход от стейкинга Ethereum, Solana, Cardano и других PoS-монет." },
  "bitcoin-atm-fee-calculator": { ruSlug: "kalkulyator-komissij-kriptomatov-bitcoin", nameRu: "Калькулятор Комиссий Криптоматов Bitcoin (ATM)", descRu: "Рассчитайте реальные комиссии и наценку обменного курса при покупке Bitcoin за наличные в физических криптоматах." },
  "bitcoin-bear-market-calculator": { ruSlug: "kalkulyator-dna-medvezhego-rynka-bitcoin", nameRu: "Калькулятор Дна Медвежьего Рынка Bitcoin", descRu: "Анализ исторических коррекций прошлых медвежьих циклов (-84%, -77%) для определения вероятного дна рынка." },
  "bitcoin-halving-price-calculator": { ruSlug: "kalkulyator-ceny-posle-halvinga-bitcoin", nameRu: "Калькулятор Цены После Халвинга Bitcoin", descRu: "Оценка мультипликаторов роста курса через 6, 12 и 18 месяцев после предыдущих халвингов Bitcoin." },
  "bitcoin-wealth-percentile": { ruSlug: "kalkulyator-procentilya-bogatstva-bitcoin", nameRu: "Калькулятор Процентиля Богатства Bitcoin", descRu: "Узнайте свой мировой процентиль среди держателей Bitcoin на основе ончейн-распределения адресов блокчейна." },
  "bitcoin-retirement-calculator": { ruSlug: "kalkulyator-pensii-i-fire-na-bitcoin", nameRu: "Калькулятор Пенсии и FIRE на Bitcoin", descRu: "Рассчитайте, сколько Bitcoin необходимо для раннего выхода на пенсию и финансовой независимости (FIRE)." }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add ruSlug, nameRu, descRu, categoryRu to ToolSlugMapping interface
content = content.replace(
  "  idSlug: string;\n",
  "  idSlug: string;\n  ruSlug: string;\n"
);
content = content.replace(
  "  nameId: string;\n",
  "  nameId: string;\n  nameRu: string;\n"
);
content = content.replace(
  "  descId: string;\n",
  "  descId: string;\n  descRu: string;\n"
);
content = content.replace(
  '  categoryId: "Kalkulator" | "Pasar" | "Konverter" | "Teknis";\n',
  '  categoryId: "Kalkulator" | "Pasar" | "Konverter" | "Teknis";\n  categoryRu: "Калькуляторы" | "Рынок" | "Конвертеры" | "Технический";\n'
);

// 2. Add Russian fields to each tool mapping object
for (const [enSlug, data] of Object.entries(ruData)) {
  const targetRegex = new RegExp(`enSlug: "${enSlug}",[\\s\\S]*?categoryId: "[^"]+",`);
  content = content.replace(targetRegex, (match) => {
    let catRu = "Калькуляторы";
    if (match.includes('category: "market"')) catRu = "Рынок";
    else if (match.includes('category: "converters"')) catRu = "Конвертеры";
    else if (match.includes('category: "technical"')) catRu = "Технический";

    return match
      .replace(/idSlug: "([^"]+)",/, `idSlug: "$1",\n    ruSlug: "${data.ruSlug}",`)
      .replace(/nameId: "([^"]+)",/, `nameId: "$1",\n    nameRu: "${data.nameRu}",`)
      .replace(/descId: "([^"]+)",/, `descId: "$1",\n    descRu: "${data.descRu}",`)
      .replace(/categoryId: "([^"]+)",/, `categoryId: "$1",\n    categoryRu: "${catRu}",`);
  });
}

// 3. Add helper functions for Russian
const ruHelpers = `
export function getMappingByRuSlug(ruSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.ruSlug === ruSlug);
}

export function getRuUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getRuUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/ru/instrumenty/\${m.ruSlug}\` : "/ru/instrumenty";
}

export function getEnUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getItUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getNlUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getPlUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getTrUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getSvUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getRoUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}

export function getIdUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}
`;

content += ruHelpers;

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated slug-map.ts with Russian mappings and 13-way helpers!");
