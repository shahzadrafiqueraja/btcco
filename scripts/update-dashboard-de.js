const fs = require("fs");

let code = fs.readFileSync("src/components/BTCAnalysisDashboard.tsx", "utf-8");

// Replace getOverallSignal, rsiLabel, fgLabel definitions to accept isDe
code = code.replace(
  "function getOverallSignal(rsi: number, fg: number, ch24: number, ch7: number, isEs: boolean) {",
  "function getOverallSignal(rsi: number, fg: number, ch24: number, ch7: number, isEs: boolean, isDe: boolean) {"
);

code = code.replace(
  `if (score >= 4)  return { label: isEs ? "COMPRA FUERTE" : "STRONG BUY",  short: isEs ? "Compra Fuerte" : "Strong Buy",  color: "#39d353", bg: "rgba(57,211,83,0.12)",   icon: "🚀", bars: 5 };`,
  `if (score >= 4)  return { label: isEs ? "COMPRA FUERTE" : isDe ? "STARKER KAUF" : "STRONG BUY",  short: isEs ? "Compra Fuerte" : isDe ? "Starker Kauf" : "Strong Buy",  color: "#39d353", bg: "rgba(57,211,83,0.12)",   icon: "🚀", bars: 5 };`
);

code = code.replace(
  `if (score >= 2)  return { label: isEs ? "COMPRA" : "BUY",          short: isEs ? "Alcista" : "Bullish",     color: "#3fb950", bg: "rgba(63,185,80,0.10)",  icon: "📈", bars: 4 };`,
  `if (score >= 2)  return { label: isEs ? "COMPRA" : isDe ? "KAUF" : "BUY",          short: isEs ? "Alcista" : isDe ? "Kauf" : "Bullish",     color: "#3fb950", bg: "rgba(63,185,80,0.10)",  icon: "📈", bars: 4 };`
);

code = code.replace(
  `if (score >= -2) return { label: isEs ? "VENTA" : "SELL",          short: isEs ? "Bajista" : "Bearish",     color: "#f85149", bg: "rgba(248,81,73,0.10)",  icon: "📉", bars: 2 };`,
  `if (score >= -2) return { label: isEs ? "VENTA" : isDe ? "VERKAUF" : "SELL",          short: isEs ? "Bajista" : isDe ? "Verkauf" : "Bearish",     color: "#f85149", bg: "rgba(248,81,73,0.10)",  icon: "📉", bars: 2 };`
);

code = code.replace(
  `return               { label: isEs ? "VENTA FUERTE" : "STRONG SELL",  short: isEs ? "Venta Fuerte" : "Strong Sell", color: "#c93c37", bg: "rgba(201,60,55,0.12)",  icon: "🔻", bars: 1 };`,
  `return               { label: isEs ? "VENTA FUERTE" : isDe ? "STARKER VERKAUF" : "STRONG SELL",  short: isEs ? "Venta Fuerte" : isDe ? "Starker Verkauf" : "Strong Sell", color: "#c93c37", bg: "rgba(201,60,55,0.12)",  icon: "🔻", bars: 1 };`
);

code = code.replace(
  "function rsiLabel(rsi: number, isEs: boolean): { text: string; color: string } {",
  "function rsiLabel(rsi: number, isEs: boolean, isDe: boolean): { text: string; color: string } {"
);

code = code.replace(
  `if (rsi < 30) return { text: isEs ? "Sobrevendido — Señal alcista" : "Oversold — Bullish signal", color: "#3fb950" };`,
  `if (rsi < 30) return { text: isEs ? "Sobrevendido — Señal alcista" : isDe ? "Überverkauft — Kaufsignal" : "Oversold — Bullish signal", color: "#3fb950" };`
);
code = code.replace(
  `if (rsi < 45) return { text: isEs ? "Ligeramente sobrevendido" : "Slightly oversold", color: "#8bc34a" };`,
  `if (rsi < 45) return { text: isEs ? "Ligeramente sobrevendido" : isDe ? "Leicht überverkauft" : "Slightly oversold", color: "#8bc34a" };`
);
code = code.replace(
  `if (rsi < 55) return { text: isEs ? "Zona neutral" : "Neutral zone", color: "#f7931a" };`,
  `if (rsi < 55) return { text: isEs ? "Zona neutral" : isDe ? "Neutrale Zone" : "Neutral zone", color: "#f7931a" };`
);
code = code.replace(
  `if (rsi < 70) return { text: isEs ? "Ligeramente sobrecomprado" : "Slightly overbought", color: "#ff9800" };`,
  `if (rsi < 70) return { text: isEs ? "Ligeramente sobrecomprado" : isDe ? "Leicht überkauft" : "Slightly overbought", color: "#ff9800" };`
);
code = code.replace(
  `return { text: isEs ? "Sobrecomprado — Precaución" : "Overbought — Caution", color: "#f85149" };`,
  `return { text: isEs ? "Sobrecomprado — Precaución" : isDe ? "Überkauft — Vorsicht" : "Overbought — Caution", color: "#f85149" };`
);

code = code.replace(
  "function fgLabel(fg: number, isEs: boolean): { text: string; color: string } {",
  "function fgLabel(fg: number, isEs: boolean, isDe: boolean): { text: string; color: string } {"
);

code = code.replace(
  `if (fg <= 20) return { text: isEs ? "Miedo Extremo" : "Extreme Fear", color: "#3fb950" };`,
  `if (fg <= 20) return { text: isEs ? "Miedo Extremo" : isDe ? "Extreme Angst" : "Extreme Fear", color: "#3fb950" };`
);
code = code.replace(
  `if (fg <= 40) return { text: isEs ? "Miedo" : "Fear", color: "#8bc34a" };`,
  `if (fg <= 40) return { text: isEs ? "Miedo" : isDe ? "Angst" : "Fear", color: "#8bc34a" };`
);
code = code.replace(
  `if (fg <= 75) return { text: isEs ? "Codicia" : "Greed", color: "#ff9800" };`,
  `if (fg <= 75) return { text: isEs ? "Codicia" : isDe ? "Gier" : "Greed", color: "#ff9800" };`
);
code = code.replace(
  `return { text: isEs ? "Codicia Extrema" : "Extreme Greed", color: "#f85149" };`,
  `return { text: isEs ? "Codicia Extrema" : isDe ? "Extreme Gier" : "Extreme Greed", color: "#f85149" };`
);

// In component:
code = code.replace(
  "const isEs = lang === \"es\" || pathname.startsWith(\"/es\");",
  "const isEs = lang === \"es\" || pathname.startsWith(\"/es\");\n  const isDe = lang === \"de\" || pathname.startsWith(\"/de\");"
);

code = code.replace(
  "const overall = getOverallSignal(rsi, fg, change24h, change7d, isEs);",
  "const overall = getOverallSignal(rsi, fg, change24h, change7d, isEs, isDe);"
);
code = code.replace(
  "const rsiInfo = rsiLabel(rsi, isEs);",
  "const rsiInfo = rsiLabel(rsi, isEs, isDe);"
);
code = code.replace(
  "const fgInfo  = fgLabel(fg, isEs);",
  "const fgInfo  = fgLabel(fg, isEs, isDe);"
);

// Title & badge
code = code.replace(
  `{isEs ? "PANEL DE ANÁLISIS DE MERCADO DE BITCOIN" : "BITCOIN MARKET ANALYSIS DASHBOARD"}`,
  `{isEs ? "PANEL DE ANÁLISIS DE MERCADO DE BITCOIN" : isDe ? "BITCOIN MARKTANALYSE-DASHBOARD" : "BITCOIN MARKET ANALYSIS DASHBOARD"}`
);

// Disclaimer
code = code.replace(
  `{isEs ? "Análisis cuantitativo automatizado con fines informativos únicamente. No constituye asesoramiento financiero ni recomendación de inversión." : "Automated quantitative analysis for informational purposes only. Not financial advice."}`,
  `{isEs ? "Análisis cuantitativo automatizado con fines informativos únicamente. No constituye asesoramiento financiero ni recomendación de inversión." : isDe ? "Automatisierte quantitative Analyse nur zu Informationszwecken. Keine Anlageberatung oder Finanzempfehlung." : "Automated quantitative analysis for informational purposes only. Not financial advice."}`
);

fs.writeFileSync("src/components/BTCAnalysisDashboard.tsx", code, "utf-8");
console.log("Updated BTCAnalysisDashboard.tsx with German language support!");