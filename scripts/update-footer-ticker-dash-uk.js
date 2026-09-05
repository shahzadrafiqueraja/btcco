const fs = require("fs");

// 1. Update Footer.tsx
let footer = fs.readFileSync("src/components/Footer.tsx", "utf-8");

const topToolsUkStr = `const topToolsUk = [
  { slug: "kalkulyator-prybutku-bitcoin", icon: "💰", name: "Калькулятор Прибутку Bitcoin" },
  { slug: "kalkulyator-dca-bitcoin", icon: "📅", name: "Калькулятор DCA Bitcoin" },
  { slug: "konverter-satoshi-u-gryvni", icon: "₿", name: "Конвертер Сатоші в Гривні" },
  { slug: "indeks-strakhu-ta-zhadibnosti-bitcoin", icon: "😱", name: "Індекс Страху та Жадібності" },
  { slug: "vidlik-do-khalvingu-bitcoin", icon: "⏰", name: "Зворотний Відлік до Халвінгу" },
  { slug: "kalkulyator-prybutkovosti-mayningu-bitcoin", icon: "⛏️", name: "Калькулятор Майнінгу Bitcoin" },
];\n\n`;

if (!footer.includes("topToolsUk")) {
  footer = footer.replace("const topToolsRu = [", topToolsUkStr + "const topToolsRu = [");

  footer = footer.replace(
    'const isRu = pathname.startsWith("/ru");',
    'const isRu = pathname.startsWith("/ru");\n  const isUk = pathname.startsWith("/uk");'
  );

  footer = footer.replace(
    'const homeHref = isRu ? "/ru"',
    'const homeHref = isUk ? "/uk" : isRu ? "/ru"'
  );

  footer = footer.replace(
    'const tagline = isRu',
    'const tagline = isUk\n    ? "Безкоштовні професійні інструменти для Bitcoin та криптовалют"\n    : isRu'
  );

  footer = footer.replace(
    'const toolsHeading = isRu ? "ИНСТРУМЕНТЫ"',
    'const toolsHeading = isUk ? "ІНСТРУМЕНТИ" : isRu ? "ИНСТРУМЕНТЫ"'
  );

  footer = footer.replace(
    'const companyHeading = isRu ? "О НАС"',
    'const companyHeading = isUk ? "КОМПАНІЯ" : isRu ? "О НАС"'
  );

  footer = footer.replace(
    'const disclaimerHeading = isRu ? "ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ"',
    'const disclaimerHeading = isUk ? "ВІДМОВА ВІД ВІДПОВІДАЛЬНОСТІ" : isRu ? "ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ"'
  );

  const ukCompanyLinks = `  const companyLinks = isUk
    ? [
        { label: "Про нас", href: "/uk/pro-nas" },
        { label: "Політика конфіденційності", href: "/uk/polityka-konfidentsiinosti" },
        { label: "Умови використання", href: "/uk/umovy-vykorystannya" },
      ]
    : isRu`;

  footer = footer.replace('  const companyLinks = isRu', ukCompanyLinks);

  footer = footer.replace(
    'isRu ? topToolsRu :',
    'isUk ? topToolsUk : isRu ? topToolsRu :'
  );

  footer = footer.replace(
    'isRu ? "/ru/instrumenty" :',
    'isUk ? "/uk/instrumenty" : isRu ? "/ru/instrumenty" :'
  );

  footer = footer.replace(
    'isRu ? "Все 35+ инструментов →" :',
    'isUk ? "Всі 35+ інструментів →" : isRu ? "Все 35+ инструментов →" :'
  );

  footer = footer.replace(
    'isRu ? "© 2026 BTCCO.online — Все права защищены."',
    'isUk ? "© 2026 BTCCO.online — Усі права захищені." : isRu ? "© 2026 BTCCO.online — Все права защищены."'
  );

  footer = footer.replace(
    '{isRu ? "Не является финансовой рекомендацией"',
    '{isUk ? "Не є фінансовою порадою" : isRu ? "Не является финансовой рекомендацией"'
  );

  fs.writeFileSync("src/components/Footer.tsx", footer, "utf-8");
  console.log("Updated Footer.tsx for Ukrainian!");
}

// 2. Update BTCPriceTicker.tsx
let ticker = fs.readFileSync("src/components/BTCPriceTicker.tsx", "utf-8");
if (!ticker.includes('lang === "uk"')) {
  ticker = ticker.replace(
    '{lang === "ru" ? "Онлайн · Кэш 1 мин"',
    '{lang === "uk" ? "Онлайн · Кеш 1 хв" : lang === "ru" ? "Онлайн · Кэш 1 мин"'
  );
  fs.writeFileSync("src/components/BTCPriceTicker.tsx", ticker, "utf-8");
  console.log("Updated BTCPriceTicker.tsx for Ukrainian!");
}

// 3. Update BTCAnalysisDashboard.tsx
let dash = fs.readFileSync("src/components/BTCAnalysisDashboard.tsx", "utf-8");
if (!dash.includes("isUk")) {
  dash = dash.replace(
    'const isRu = lang === "ru" || pathname?.startsWith("/ru");',
    'const isRu = lang === "ru" || pathname?.startsWith("/ru");\n  const isUk = lang === "uk" || pathname?.startsWith("/uk");'
  );

  dash = dash.replace(
    'isRu\n        ? (score >= 3 ? "АКТИВНО ПОКУПАТЬ" : score >= 1 ? "ПОКУПАТЬ" : score <= -3 ? "АКТИВНО ПРОДАВАТЬ" : score <= -1 ? "ПРОДАВАТЬ" : "НЕЙТРАЛЬНО")',
    'isUk\n        ? (score >= 3 ? "АКТИВНО КУПУВАТИ" : score >= 1 ? "КУПУВАТИ" : score <= -3 ? "АКТИВНО ПРОДАВАТИ" : score <= -1 ? "ПРОДАВАТИ" : "НЕЙТРАЛЬНО")\n        : isRu\n        ? (score >= 3 ? "АКТИВНО ПОКУПАТЬ" : score >= 1 ? "ПОКУПАТЬ" : score <= -3 ? "АКТИВНО ПРОДАВАТЬ" : score <= -1 ? "ПРОДАВАТЬ" : "НЕЙТРАЛЬНО")'
  );

  dash = dash.replace(
    'isRu ? "ru-RU" :',
    'isUk ? "uk-UA" : isRu ? "ru-RU" :'
  );

  dash = dash.replace(
    '{isRu ? "Общий рыночный сигнал"',
    '{isUk ? "Загальний ринковий сигнал" : isRu ? "Общий рыночный сигнал"'
  );

  dash = dash.replace(
    '{isRu ? "На основе технического анализа и рыночных настроений"',
    '{isUk ? "На основі технічного аналізу та ринкових настроїв" : isRu ? "На основе технического анализа и рыночных настроений"'
  );

  dash = dash.replace(
    '{isRu ? "Индекс страха и жадности"',
    '{isUk ? "Індекс страху та жадібності" : isRu ? "Индекс страха и жадности"'
  );

  fs.writeFileSync("src/components/BTCAnalysisDashboard.tsx", dash, "utf-8");
  console.log("Updated BTCAnalysisDashboard.tsx for Ukrainian!");
}
