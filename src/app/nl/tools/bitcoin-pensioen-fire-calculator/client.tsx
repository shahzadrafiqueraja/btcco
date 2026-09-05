"use client";

import { useState } from "react";

const GROWTH_PRESETS = [
  { label: "Conservative (20%/yr)", rate: 20, color: "#8b949e" },
  { label: "Moderate (40%/yr)", rate: 40, color: "#3fb950" },
  { label: "Historical Avg (80%/yr)", rate: 80, color: "#f7931a" },
  { label: "Bull Case (150%/yr)", rate: 150, color: "#f85149" },
];

const PRICE_PRESETS = [200000, 500000, 1000000, 5000000];

export default function RetirementCalculatorPage() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(55);
  const [monthlyInvest, setMonthlyInvest] = useState("500");
  const [currentHoldings, setCurrentHoldings] = useState("0.1");
  const [growthRate, setGrowthRate] = useState(40);
  const [retirementPrice, setRetirementPrice] = useState(1000000);
  const [currentBtcPrice] = useState(94000);

  const monthly = parseFloat(monthlyInvest) || 0;
  const currentBTC = parseFloat(currentHoldings) || 0;
  const years = Math.max(1, retirementAge - currentAge);
  const r = growthRate / 100;

  // DCA accumulation (monthly, using annual growth converted to monthly)
  const monthlyRate = Math.pow(1 + r, 1 / 12) - 1;
  const months = years * 12;

  // Future BTC price at retirement (using growth rate)
  const futureBTCPrice = currentBtcPrice * Math.pow(1 + r, years);
  const monthlyBTCBought = monthly / currentBtcPrice; // simplified: buying at today's price avg

  // Future value of DCA (in BTC terms, simplified)
  // Total BTC from DCA = monthly USD / avg BTC price (we assume price averages out, simple approximation)
  const totalInvested = monthly * months;
  // More accurate: accumulate BTC monthly at slowly increasing price
  let dcaBTC = 0;
  let priceAtMonth = currentBtcPrice;
  for (let m = 0; m < months; m++) {
    priceAtMonth = currentBtcPrice * Math.pow(1 + r, m / 12);
    dcaBTC += monthly / priceAtMonth;
  }

  const totalBTC = currentBTC + dcaBTC;
  const portfolioValue = totalBTC * retirementPrice;
  const withdrawalMonthly = (portfolioValue * 0.04) / 12; // 4% rule

  // S&P 500 comparison (10% annual)
  const sp500Value = monthly * ((Math.pow(1.1 / 12 + 1, months) - 1) / (1.1 / 12)) + 0; // simplified

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  // Year by year data (simplified)
  const yearlyData = Array.from({ length: Math.min(years, 30) }, (_, i) => {
    const y = i + 1;
    let btcFromDCA = 0;
    let p = currentBtcPrice;
    for (let m = 0; m < y * 12; m++) {
      p = currentBtcPrice * Math.pow(1 + r, m / 12);
      btcFromDCA += monthly / p;
    }
    const totalBtcY = currentBTC + btcFromDCA;
    const priceY = currentBtcPrice * Math.pow(1 + r, y);
    return { year: y, age: currentAge + y, totalBTC: totalBtcY, btcPrice: priceY, value: totalBtcY * retirementPrice };
  });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertentie</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🎯 Calculadora de Jubilación con Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Plan your Bitcoin retirement strategy. Berekenen how much BTC you could accumulate by retirement and what your monthly passive income could be.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Plan</h2>
            <div className="space-y-4">
              {/* Ages */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Edad Actual: <span className="font-bold" style={{ color: "var(--foreground)" }}>{currentAge}</span></label>
                  <input type="range" min={18} max={70} value={currentAge} onChange={e => setCurrentAge(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--accent)" }} />
                </div>
                <div>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Edad de Jubilación: <span className="font-bold" style={{ color: "var(--foreground)" }}>{retirementAge}</span></label>
                  <input type="range" min={currentAge + 1} max={80} value={retirementAge} onChange={e => setRetirementAge(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--accent)" }} />
                </div>
              </div>

              <div className="text-center text-sm py-2 rounded-lg" style={{ background: "rgba(247,147,26,0.08)", color: "var(--accent)" }}>
                ⏳ <strong>{years} years</strong> until retirement
              </div>

              {/* Monthly investment */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Inversión Maandelijks en Bitcoin ($ USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={monthlyInvest} onChange={e => setMonthlyInvest(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[100, 250, 500, 1000, 2500].map(v => (
                    <button key={v} onClick={() => setMonthlyInvest(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: monthly === v ? "var(--accent)" : "var(--card)", color: monthly === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v >= 1000 ? `${v / 1000}K` : v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Current BTC */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current BTC Holdings (optional)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={currentHoldings} onChange={e => setCurrentHoldings(e.target.value)} step="0.001" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Growth rate */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Expected BTC Annual Growth</label>
                <div className="grid grid-cols-2 gap-2">
                  {GROWTH_PRESETS.map(p => (
                    <button key={p.rate} onClick={() => setGrowthRate(p.rate)} className="py-2 rounded-lg text-xs font-medium text-left px-3" style={{ background: growthRate === p.rate ? `${p.color}20` : "var(--background)", border: `1px solid ${growthRate === p.rate ? p.color : "var(--card-border)"}`, color: growthRate === p.rate ? p.color : "var(--muted)" }}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Retirement BTC price */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Assumed BTC Price at Retirement</label>
                <div className="flex flex-wrap gap-2">
                  {PRICE_PRESETS.map(p => (
                    <button key={p} onClick={() => setRetirementPrice(p)} className="text-xs px-2 py-1 rounded" style={{ background: retirementPrice === p ? "var(--accent)" : "var(--card)", color: retirementPrice === p ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${p >= 1000000 ? `${p / 1000000}M` : `${p / 1000}K`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Main result */}
            <div className="rounded-xl p-5 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Retirement Portfolio at {retirementAge}</div>
              <div className="text-5xl font-bold font-mono" style={{ color: "var(--accent)" }}>${fmt(portfolioValue)}</div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>₿{totalBTC.toFixed(4)} @ assumed ${fmt(retirementPrice)}/BTC</div>
            </div>

            {/* Monthly income */}
            <div className="rounded-xl p-4 text-center" style={{ background: "rgba(63,185,80,0.1)", border: "1px solid var(--success)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Ingreso Pasivo Maandelijks (Regla del 4%)</div>
              <div className="text-3xl font-bold font-mono" style={{ color: "var(--success)" }}>${fmt(withdrawalMonthly)}/mo</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>${fmt(withdrawalMonthly * 12)}/year</div>
            </div>

            {/* Key stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Total Invertido", value: `$${fmt(totalInvested)}` },
                  { label: "BTC from DCA", value: `₿${dcaBTC.toFixed(4)}` },
                  { label: "Existing BTC", value: `₿${currentBTC}` },
                  { label: "Total BTC en la Jubilación", value: `₿${totalBTC.toFixed(4)}`, accent: true },
                  { label: "Tasa de Crecimiento Utilizada", value: `${growthRate}%/year` },
                  { label: "Años de Inversión", value: `${years} years` },
                ].map(({ label, value, accent }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: accent ? "var(--accent)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Year by year */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Acumulación Año por Año ($${monthly}/mo @ {growthRate}% growth)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Year</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Age</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Total BTC</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Value @ ${fmt(retirementPrice)}/BTC</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.filter((_, i) => i % (years > 15 ? 3 : 1) === 0 || i === yearlyData.length - 1).map((d, i) => (
                  <tr key={d.year} style={{ background: d.year === years ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2 font-medium" style={{ color: d.year === years ? "var(--accent)" : "var(--foreground)" }}>Year {d.year} {d.year === years ? "🎯 Retirement" : ""}</td>
                    <td className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Age {d.age}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>₿{d.totalBTC.toFixed(4)}</td>
                    <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--success)" }}>${fmt(d.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertentie
</div>
</div>
</div>
</div>
  );
}
