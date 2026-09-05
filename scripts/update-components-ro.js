const fs = require("fs");

// 1. Update Footer.tsx
let footer = fs.readFileSync("src/components/Footer.tsx", "utf-8");

const topToolsRoStr = `const topToolsRo = [
  { slug: "calculator-profit-bitcoin", icon: "💰", name: "Calculator Profit Bitcoin" },
  { slug: "calculator-dca-bitcoin", icon: "📅", name: "Calculator DCA Bitcoin" },
  { slug: "convertor-satoshi-ron", icon: "₿", name: "Convertor Satoshi în RON" },
  { slug: "indice-frica-lacomie-bitcoin", icon: "😱", name: "Indice Frică & Lăcomie" },
  { slug: "numaratoare-inversa-halving-bitcoin", icon: "⏰", name: "Numărătoare Inversă Halving" },
  { slug: "calculator-profitabilitate-mining-bitcoin", icon: "⛏️", name: "Calculator Mining Bitcoin" },
];\n\n`;

footer = footer.replace("const topToolsSv = [", topToolsRoStr + "const topToolsSv = [");

footer = footer.replace(
  'const isSv = pathname.startsWith("/sv");',
  'const isSv = pathname.startsWith("/sv");\n  const isRo = pathname.startsWith("/ro");'
);

footer = footer.replace(
  'const homeHref = isSv ? "/sv"',
  'const homeHref = isRo ? "/ro" : isSv ? "/sv"'
);

footer = footer.replace(
  'const tagline = isSv\n    ? "Gratis professionella Bitcoin- och kryptoverktyg för alla"',
  'const tagline = isRo\n    ? "Instrumente gratuite și profesionale de Bitcoin și crypto pentru toată lumea"\n    : isSv\n    ? "Gratis professionella Bitcoin- och kryptoverktyg för alla"'
);

footer = footer.replace(
  'const toolsHeading = isSv ? "VERKTYG"',
  'const toolsHeading = isRo ? "INSTRUMENTE" : isSv ? "VERKTYG"'
);

footer = footer.replace(
  'const companyHeading = isSv ? "OM OSS"',
  'const companyHeading = isRo ? "DESPRE NOI" : isSv ? "OM OSS"'
);

footer = footer.replace(
  'const disclaimerHeading = isSv ? "FRISKRIVNING"',
  'const disclaimerHeading = isRo ? "AVERTISMENT LEGAL" : isSv ? "FRISKRIVNING"'
);

const roCompanyLinks = `  const companyLinks = isRo
    ? [
        { label: "Despre noi", href: "/ro/despre-noi" },
        { label: "Politica de confidențialitate", href: "/ro/politica-de-confidentialitate" },
        { label: "Termeni și condiții", href: "/ro/termeni-si-conditii" },
      ]
    : isSv`;

footer = footer.replace('  const companyLinks = isSv', roCompanyLinks);

footer = footer.replace(
  'isSv ? topToolsSv :',
  'isRo ? topToolsRo : isSv ? topToolsSv :'
);

footer = footer.replace(
  'isSv ? "/sv/verktyg" :',
  'isRo ? "/ro/instrumente" : isSv ? "/sv/verktyg" :'
);

footer = footer.replace(
  'isSv ? "Se alla 35+ verktyg →" :',
  'isRo ? "Vezi toate cele 35+ instrumente →" : isSv ? "Se alla 35+ verktyg →" :'
);

footer = footer.replace(
  'isSv ? "© 2026 BTCCO.online — Alla rättigheter förbehållna."',
  'isRo ? "© 2026 BTCCO.online — Toate drepturile rezervate." : isSv ? "© 2026 BTCCO.online — Alla rättigheter förbehållna."'
);

footer = footer.replace(
  '{isSv ? "Inte finansiell rådgivning"',
  '{isRo ? "Nu constituie consultanță financiară" : isSv ? "Inte finansiell rådgivning"'
);

fs.writeFileSync("src/components/Footer.tsx", footer, "utf-8");
console.log("Updated Footer.tsx for Romanian!");

// 2. Update BTCPriceTicker.tsx
let ticker = fs.readFileSync("src/components/BTCPriceTicker.tsx", "utf-8");
ticker = ticker.replace(
  '{lang === "sv" ? "Live · 1 min cache"',
  '{lang === "ro" ? "Live · 1 min cache" : lang === "sv" ? "Live · 1 min cache"'
);
fs.writeFileSync("src/components/BTCPriceTicker.tsx", ticker, "utf-8");
console.log("Updated BTCPriceTicker.tsx for Romanian!");

// 3. Update BTCAnalysisDashboard.tsx
let dash = fs.readFileSync("src/components/BTCAnalysisDashboard.tsx", "utf-8");
dash = dash.replace(
  'const isSv = lang === "sv" || pathname?.startsWith("/sv");',
  'const isSv = lang === "sv" || pathname?.startsWith("/sv");\n  const isRo = lang === "ro" || pathname?.startsWith("/ro");'
);

dash = dash.replace(
  'isSv\n        ? (score >= 3 ? "STARK KÖP" : score >= 1 ? "KÖP" : score <= -3 ? "STARK SÄLJ" : score <= -1 ? "SÄLJ" : "NEUTRAL")',
  'isRo\n        ? (score >= 3 ? "CUMPĂRARE PUTERNICĂ" : score >= 1 ? "CUMPĂRARE" : score <= -3 ? "VÂNZARE PUTERNICĂ" : score <= -1 ? "VÂNZARE" : "NEUTRU")\n        : isSv\n        ? (score >= 3 ? "STARK KÖP" : score >= 1 ? "KÖP" : score <= -3 ? "STARK SÄLJ" : score <= -1 ? "SÄLJ" : "NEUTRAL")'
);

dash = dash.replace(
  'isSv ? "sv-SE" :',
  'isRo ? "ro-RO" : isSv ? "sv-SE" :'
);

dash = dash.replace(
  '{isSv ? "Övergripande signal"',
  '{isRo ? "Semnal General" : isSv ? "Övergripande signal"'
);

dash = dash.replace(
  '{isSv ? "Baserat på teknisk analys och sentiment"',
  '{isRo ? "Bazat pe analiză tehnică și sentiment" : isSv ? "Baserat på teknisk analys och sentiment"'
);

dash = dash.replace(
  '{isSv ? "Fear & Greed Index"',
  '{isRo ? "Indice Frică & Lăcomie" : isSv ? "Fear & Greed Index"'
);

fs.writeFileSync("src/components/BTCAnalysisDashboard.tsx", dash, "utf-8");
console.log("Updated BTCAnalysisDashboard.tsx for Romanian!");
