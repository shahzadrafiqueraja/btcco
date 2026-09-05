"use client";

import { useState } from "react";

// S2F historical data
const S2F_HISTORY = [
  { period: "Pre-2012", s2f: 11, modelPrice: 0.5, actualPrice: 6, halving: "1st halving (Nov 2012)" },
  { period: "2012-2016", s2f: 22, modelPrice: 11, actualPrice: 650, halving: "2nd halving (Jul 2016)" },
  { period: "2016-2020", s2f: 54, modelPrice: 368, actualPrice: 8500, halving: "3rd halving (May 2020)" },
  { period: "2020-2024", s2f: 111, modelPrice: 55000, actualPrice: 68789, halving: "4th halving (Apr 2024)" },
  { period: "2024-2028", s2f: 227, modelPrice: 288000, actualPrice: null, halving: "5th halving (Apr 2028)" },
  { period: "2028-2032", s2f: 450, modelPrice: 1000000, actualPrice: null, halving: "6th halving (~2032)" },
];

// PlanB's S2F formula: ln(price) = 3.31819 * ln(S2F) + 14.9
function s2fModelPrice(s2f: number): number {
  return Math.exp(3.31819 * Math.log(s2f) + 14.9);
}

// Current supply and production
const CURRENT_SUPPLY = 19_850_000;
const ANNUAL_PRODUCTION_POST_4TH = 328500; // 3.125 BTC/block * 144 * 365 ≈ 164,250 per 6 months... 
// Actually: 3.125 * 144 * 365 = 164,250 BTC/year
const ANNUAL_PRODUCTION = 164250;
const CURRENT_S2F = CURRENT_SUPPLY / ANNUAL_PRODUCTION;

export default function StockToFlowPage() {
  const [holdings, setHoldings] = useState("0.1");
  const [currentPrice] = useState(94000);

  const btc = parseFloat(holdings) || 0;
  const modelPriceNow = s2fModelPrice(CURRENT_S2F);
  const modelValue = btc * modelPriceNow;
  const currentValue = btc * currentPrice;
  const premiumDiscount = ((currentPrice - modelPriceNow) / modelPriceNow) * 100;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🔮 Bitcoin Stock-to-Flow (S2F) Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calcular Bitcoin&apos;s fair value using the Stock-to-Flow model by PlanB. See historical accuracy and projected prices for each halving cycle.</p>

        {/* Current S2F stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {[
            { label: "Current S2F Ratio", value: CURRENT_S2F.toFixed(1), sub: `${fmt(CURRENT_SUPPLY)} BTC supply / ${fmt(ANNUAL_PRODUCTION)} annual`, color: "var(--accent)" },
            { label: "Precio del Modelo S2F", value: `$${fmt(modelPriceNow)}`, sub: "PlanB formula output", color: "var(--foreground)" },
            { label: "Current vs Model", value: `${premiumDiscount > 0 ? "+" : ""}${premiumDiscount.toFixed(0)}%`, sub: currentPrice < modelPriceNow ? "📉 Below model (undervalued?)" : "📈 Above model (overvalued?)", color: premiumDiscount < 0 ? "var(--success)" : "var(--danger)" },
          ].map(s => (
            <div key={s.label} className="rounded-xl p-4 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>{s.label}</div>
              <div className="text-2xl font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Portfolio calc */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Tu Portafolio al Precio S2F</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Tus Tenencias de BTC</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={holdings} onChange={e => setHoldings(e.target.value)} step="0.0001" className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Valor Actual", value: `$${fmt(currentValue)}` },
                  { label: "S2F model value (now)", value: `$${fmt(modelValue)}`, accent: true },
                  { label: "2028 cycle S2F value", value: `$${fmt(btc * s2fModelPrice(227))}`, green: true },
                  { label: "2032 cycle S2F value", value: `$${fmt(btc * s2fModelPrice(450))}`, green: true },
                ].map(({ label, value, accent, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-bold" style={{ color: accent ? "var(--accent)" : green ? "var(--success)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next halving countdown info */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Halving Schedule &amp; S2F Evolution</h2>
            <div className="space-y-3">
              {[
                { halving: "5th (Apr 2028)", newS2F: 227, reward: "1.5625 BTC", modelP: s2fModelPrice(227), current: false },
                { halving: "6th (~2032)", newS2F: 450, reward: "0.78125 BTC", modelP: s2fModelPrice(450), current: false },
                { halving: "7th (~2036)", newS2F: 890, reward: "0.39 BTC", modelP: s2fModelPrice(890), current: false },
              ].map(h => (
                <div key={h.halving} className="rounded-lg p-3 text-sm" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold" style={{ color: "var(--foreground)" }}>{h.halving}</span>
                    <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>S2F: {h.newS2F}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--muted)" }}>Block reward: {h.reward}</span>
                    <span className="font-bold" style={{ color: "var(--success)" }}>${fmt(h.modelP)} model</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Historical accuracy table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Modelo S2F vs Precio Real de Bitcoin — Precisión Histórica</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Cycle</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>S2F Ratio</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Precio del Modelo</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Actual ATH</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {S2F_HISTORY.map((row, i) => {
                  const accuracy = row.actualPrice
                    ? ((row.actualPrice - row.modelPrice) / row.modelPrice) * 100
                    : null;
                  return (
                    <tr key={row.period} style={{ background: row.actualPrice === null ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-3">
                        <div className="font-medium" style={{ color: row.actualPrice === null ? "var(--accent)" : "var(--foreground)" }}>{row.period}</div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{row.halving}</div>
                      </td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{row.s2f}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${fmt(row.modelPrice)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>
                        {row.actualPrice ? `$${fmt(row.actualPrice)}` : "Future"}
                      </td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: accuracy === null ? "var(--muted)" : Math.abs(accuracy) < 50 ? "var(--success)" : "var(--danger)" }}>
                        {accuracy === null ? "Pending" : `${accuracy > 0 ? "+" : ""}${accuracy.toFixed(0)}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad
</div>
</div>
</div>
</div>
  );
}
