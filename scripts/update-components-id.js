const fs = require("fs");

// 1. Update Footer.tsx
let footer = fs.readFileSync("src/components/Footer.tsx", "utf-8");

const topToolsIdStr = `const topToolsId = [
  { slug: "kalkulator-keuntungan-bitcoin", icon: "💰", name: "Kalkulator Keuntungan Bitcoin" },
  { slug: "kalkulator-dca-bitcoin", icon: "📅", name: "Kalkulator DCA Bitcoin" },
  { slug: "konverter-satoshi-rupiah", icon: "₿", name: "Konverter Satoshi ke Rupiah" },
  { slug: "indeks-fear-greed-bitcoin", icon: "😱", name: "Indeks Fear & Greed" },
  { slug: "hitung-mundur-halving-bitcoin", icon: "⏰", name: "Hitung Mundur Halving" },
  { slug: "kalkulator-profit-mining-bitcoin", icon: "⛏️", name: "Kalkulator Mining Bitcoin" },
];\n\n`;

footer = footer.replace("const topToolsRo = [", topToolsIdStr + "const topToolsRo = [");

footer = footer.replace(
  'const isRo = pathname.startsWith("/ro");',
  'const isRo = pathname.startsWith("/ro");\n  const isId = pathname.startsWith("/id");'
);

footer = footer.replace(
  'const homeHref = isRo ? "/ro"',
  'const homeHref = isId ? "/id" : isRo ? "/ro"'
);

footer = footer.replace(
  'const tagline = isRo',
  'const tagline = isId\n    ? "Alat Bitcoin dan kripto profesional gratis untuk semua orang"\n    : isRo'
);

footer = footer.replace(
  'const toolsHeading = isRo ? "INSTRUMENTE"',
  'const toolsHeading = isId ? "ALAT" : isRo ? "INSTRUMENTE"'
);

footer = footer.replace(
  'const companyHeading = isRo ? "DESPRE NOI"',
  'const companyHeading = isId ? "TENTANG KAMI" : isRo ? "DESPRE NOI"'
);

footer = footer.replace(
  'const disclaimerHeading = isRo ? "AVERTISMENT LEGAL"',
  'const disclaimerHeading = isId ? "PERINGATAN RISIKO" : isRo ? "AVERTISMENT LEGAL"'
);

const idCompanyLinks = `  const companyLinks = isId
    ? [
        { label: "Tentang Kami", href: "/id/tentang-kami" },
        { label: "Kebijakan Privasi", href: "/id/kebijakan-privasi" },
        { label: "Syarat & Ketentuan", href: "/id/syarat-ketentuan" },
      ]
    : isRo`;

footer = footer.replace('  const companyLinks = isRo', idCompanyLinks);

footer = footer.replace(
  'isRo ? topToolsRo :',
  'isId ? topToolsId : isRo ? topToolsRo :'
);

footer = footer.replace(
  'isRo ? "/ro/instrumente" :',
  'isId ? "/id/alat" : isRo ? "/ro/instrumente" :'
);

footer = footer.replace(
  'isRo ? "Vezi toate cele 35+ instrumente →" :',
  'isId ? "Lihat semua 35+ alat →" : isRo ? "Vezi toate cele 35+ instrumente →" :'
);

footer = footer.replace(
  'isRo ? "© 2026 BTCCO.online — Toate drepturile rezervate."',
  'isId ? "© 2026 BTCCO.online — Hak Cipta Dilindungi." : isRo ? "© 2026 BTCCO.online — Toate drepturile rezervate."'
);

footer = footer.replace(
  '{isRo ? "Nu constituie consultanță financiară"',
  '{isId ? "Bukan nasihat keuangan" : isRo ? "Nu constituie consultanță financiară"'
);

fs.writeFileSync("src/components/Footer.tsx", footer, "utf-8");
console.log("Updated Footer.tsx for Indonesian!");

// 2. Update BTCPriceTicker.tsx
let ticker = fs.readFileSync("src/components/BTCPriceTicker.tsx", "utf-8");
ticker = ticker.replace(
  '{lang === "ro" ? "Live · 1 min cache"',
  '{lang === "id" ? "Live · 1 min cache" : lang === "ro" ? "Live · 1 min cache"'
);
fs.writeFileSync("src/components/BTCPriceTicker.tsx", ticker, "utf-8");
console.log("Updated BTCPriceTicker.tsx for Indonesian!");

// 3. Update BTCAnalysisDashboard.tsx
let dash = fs.readFileSync("src/components/BTCAnalysisDashboard.tsx", "utf-8");
dash = dash.replace(
  'const isRo = lang === "ro" || pathname?.startsWith("/ro");',
  'const isRo = lang === "ro" || pathname?.startsWith("/ro");\n  const isId = lang === "id" || pathname?.startsWith("/id");'
);

dash = dash.replace(
  'isRo\n        ? (score >= 3 ? "CUMPĂRARE PUTERNICĂ" : score >= 1 ? "CUMPĂRARE" : score <= -3 ? "VÂNZARE PUTERNICĂ" : score <= -1 ? "VÂNZARE" : "NEUTRU")',
  'isId\n        ? (score >= 3 ? "SANGAT BELI" : score >= 1 ? "BELI" : score <= -3 ? "SANGAT JUAL" : score <= -1 ? "JUAL" : "NETRAL")\n        : isRo\n        ? (score >= 3 ? "CUMPĂRARE PUTERNICĂ" : score >= 1 ? "CUMPĂRARE" : score <= -3 ? "VÂNZARE PUTERNICĂ" : score <= -1 ? "VÂNZARE" : "NEUTRU")'
);

dash = dash.replace(
  'isRo ? "ro-RO" :',
  'isId ? "id-ID" : isRo ? "ro-RO" :'
);

dash = dash.replace(
  '{isRo ? "Semnal General"',
  '{isId ? "Sinyal Pasar Keseluruhan" : isRo ? "Semnal General"'
);

dash = dash.replace(
  '{isRo ? "Bazat pe analiză tehnică și sentiment"',
  '{isId ? "Berdasarkan analisis teknikal dan sentimen pasar" : isRo ? "Bazat pe analiză tehnică și sentiment"'
);

dash = dash.replace(
  '{isRo ? "Indice Frică & Lăcomie"',
  '{isId ? "Indeks Fear & Greed" : isRo ? "Indice Frică & Lăcomie"'
);

fs.writeFileSync("src/components/BTCAnalysisDashboard.tsx", dash, "utf-8");
console.log("Updated BTCAnalysisDashboard.tsx for Indonesian!");
