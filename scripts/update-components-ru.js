const fs = require("fs");

// 1. Update Footer.tsx
let footer = fs.readFileSync("src/components/Footer.tsx", "utf-8");

const topToolsRuStr = `const topToolsRu = [
  { slug: "kalkulyator-pribyli-bitcoin", icon: "💰", name: "Калькулятор Прибыли Bitcoin" },
  { slug: "kalkulyator-dca-bitcoin", icon: "📅", name: "Калькулятор DCA Bitcoin" },
  { slug: "konverter-satoshi-v-rubli", icon: "₿", name: "Конвертер Сатоши в Рубли" },
  { slug: "indeks-straha-i-zhadnosti-bitcoin", icon: "😱", name: "Индекс Страха и Жадности" },
  { slug: "obratnyj-otschet-halving-bitcoin", icon: "⏰", name: "Обратный Отсчет до Халвинга" },
  { slug: "kalkulyator-dohodnosti-majninga-bitcoin", icon: "⛏️", name: "Калькулятор Майнинга Bitcoin" },
];\n\n`;

footer = footer.replace("const topToolsId = [", topToolsRuStr + "const topToolsId = [");

footer = footer.replace(
  'const isId = pathname.startsWith("/id");',
  'const isId = pathname.startsWith("/id");\n  const isRu = pathname.startsWith("/ru");'
);

footer = footer.replace(
  'const homeHref = isId ? "/id"',
  'const homeHref = isRu ? "/ru" : isId ? "/id"'
);

footer = footer.replace(
  'const tagline = isId',
  'const tagline = isRu\n    ? "Бесплатные профессиональные инструменты для Bitcoin и криптовалют"\n    : isId'
);

footer = footer.replace(
  'const toolsHeading = isId ? "ALAT"',
  'const toolsHeading = isRu ? "ИНСТРУМЕНТЫ" : isId ? "ALAT"'
);

footer = footer.replace(
  'const companyHeading = isId ? "TENTANG KAMI"',
  'const companyHeading = isRu ? "О НАС" : isId ? "TENTANG KAMI"'
);

footer = footer.replace(
  'const disclaimerHeading = isId ? "PERINGATAN RISIKO"',
  'const disclaimerHeading = isRu ? "ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ" : isId ? "PERINGATAN RISIKO"'
);

const ruCompanyLinks = `  const companyLinks = isRu
    ? [
        { label: "О нас", href: "/ru/o-nas" },
        { label: "Политика конфиденциальности", href: "/ru/politika-konfidencialnosti" },
        { label: "Условия использования", href: "/ru/usloviya-ispolzovaniya" },
      ]
    : isId`;

footer = footer.replace('  const companyLinks = isId', ruCompanyLinks);

footer = footer.replace(
  'isId ? topToolsId :',
  'isRu ? topToolsRu : isId ? topToolsId :'
);

footer = footer.replace(
  'isId ? "/id/alat" :',
  'isRu ? "/ru/instrumenty" : isId ? "/id/alat" :'
);

footer = footer.replace(
  'isId ? "Lihat semua 35+ alat →" :',
  'isRu ? "Все 35+ инструментов →" : isId ? "Lihat semua 35+ alat →" :'
);

footer = footer.replace(
  'isId ? "© 2026 BTCCO.online — Hak Cipta Dilindungi."',
  'isRu ? "© 2026 BTCCO.online — Все права защищены." : isId ? "© 2026 BTCCO.online — Hak Cipta Dilindungi."'
);

footer = footer.replace(
  '{isId ? "Bukan nasihat keuangan"',
  '{isRu ? "Не является финансовой рекомендацией" : isId ? "Bukan nasihat keuangan"'
);

fs.writeFileSync("src/components/Footer.tsx", footer, "utf-8");
console.log("Updated Footer.tsx for Russian!");

// 2. Update BTCPriceTicker.tsx
let ticker = fs.readFileSync("src/components/BTCPriceTicker.tsx", "utf-8");
ticker = ticker.replace(
  '{lang === "id" ? "Live · 1 min cache"',
  '{lang === "ru" ? "Онлайн · Кэш 1 мин" : lang === "id" ? "Live · 1 min cache"'
);
fs.writeFileSync("src/components/BTCPriceTicker.tsx", ticker, "utf-8");
console.log("Updated BTCPriceTicker.tsx for Russian!");

// 3. Update BTCAnalysisDashboard.tsx
let dash = fs.readFileSync("src/components/BTCAnalysisDashboard.tsx", "utf-8");
dash = dash.replace(
  'const isId = lang === "id" || pathname?.startsWith("/id");',
  'const isId = lang === "id" || pathname?.startsWith("/id");\n  const isRu = lang === "ru" || pathname?.startsWith("/ru");'
);

dash = dash.replace(
  'isId\n        ? (score >= 3 ? "SANGAT BELI" : score >= 1 ? "BELI" : score <= -3 ? "SANGAT JUAL" : score <= -1 ? "JUAL" : "NETRAL")',
  'isRu\n        ? (score >= 3 ? "АКТИВНО ПОКУПАТЬ" : score >= 1 ? "ПОКУПАТЬ" : score <= -3 ? "АКТИВНО ПРОДАВАТЬ" : score <= -1 ? "ПРОДАВАТЬ" : "НЕЙТРАЛЬНО")\n        : isId\n        ? (score >= 3 ? "SANGAT BELI" : score >= 1 ? "BELI" : score <= -3 ? "SANGAT JUAL" : score <= -1 ? "JUAL" : "NETRAL")'
);

dash = dash.replace(
  'isId ? "id-ID" :',
  'isRu ? "ru-RU" : isId ? "id-ID" :'
);

dash = dash.replace(
  '{isId ? "Sinyal Pasar Keseluruhan"',
  '{isRu ? "Общий рыночный сигнал" : isId ? "Sinyal Pasar Keseluruhan"'
);

dash = dash.replace(
  '{isId ? "Berdasarkan analisis teknikal dan sentimen pasar"',
  '{isRu ? "На основе технического анализа и рыночных настроений" : isId ? "Berdasarkan analisis teknikal dan sentimen pasar"'
);

dash = dash.replace(
  '{isId ? "Indeks Fear & Greed"',
  '{isRu ? "Индекс страха и жадности" : isId ? "Indeks Fear & Greed"'
);

fs.writeFileSync("src/components/BTCAnalysisDashboard.tsx", dash, "utf-8");
console.log("Updated BTCAnalysisDashboard.tsx for Russian!");
