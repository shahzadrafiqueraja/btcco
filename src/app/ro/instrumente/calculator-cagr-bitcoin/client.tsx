"use client";

import { useState } from "react";

const BTC_YEAR_PRICES: { year: number; price: number }[] = [
  { year: 2011, price: 0.30 },
  { year: 2012, price: 5.27 },
  { year: 2013, price: 13.50 },
  { year: 2014, price: 732 },
  { year: 2015, price: 314 },
  { year: 2016, price: 434 },
  { year: 2017, price: 998 },
  { year: 2018, price: 13800 },
  { year: 2019, price: 3500 },
  { year: 2020, price: 7200 },
  { year: 2021, price: 29000 },
  { year: 2022, price: 46000 },
  { year: 2023, price: 16500 },
  { year: 2024, price: 42000 },
  { year: 2025, price: 94000 },
];

const ASSETS = [
  { name: "S&P 500", cagr: 10.5, icon: "📊" },
  { name: "Gold", cagr: 7.3, icon: "🥇" },
  { name: "Real Estate", cagr: 8.6, icon: "🏠" },
  { name: "US Bonds", cagr: 3.5, icon: "📄" },
  { name: "Inflation (USD)", cagr: 3.7, icon: "💸" },
];

function cagrFormula(startPrice: number, endPrice: number, years: number): number {
  if (years <= 0 || startPrice <= 0) return 0;
  return (Math.pow(endPrice / startPrice, 1 / years) - 1) * 100;
}

export default function CAGRCalculatorPage() {
  const [startYear, setStartYear] = useState(2017);
  const [endYear, setEndYear] = useState(2025);
  const [investment, setInvestment] = useState("1000");
  const [currentBTC] = useState(94000);

  const startData = BTC_YEAR_PRICES.find(p => p.year === startYear);
  const endData = BTC_YEAR_PRICES.find(p => p.year === endYear);

  const startPrice = startData?.price || 1;
  const endPrice = endData?.price || currentBTC;
  const numYears = Math.max(1, endYear - startYear);

  const btcCAGR = cagrFormula(startPrice, endPrice, numYears);
  const invest = parseFloat(investment) || 0;
  const btcValue = invest * Math.pow(1 + btcCAGR / 100, numYears);

  const allYears = BTC_YEAR_PRICES.map(p => p.year);

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📊 Calculadora CAGR de Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculează Bitcoin&apos;s Compound Annual Growth Rate (CAGR) between any two years. Compare BTC performance against stocks, gold, and inflation.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Select Period</h2>
            <div className="space-y-4">
              {/* Start year */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  Start Year — BTC price: <strong style={{ color: "var(--foreground)" }}>${startPrice < 1 ? startPrice.toFixed(4) : startPrice.toLocaleString()}</strong>
                </label>
                <div className="flex flex-wrap gap-2">
                  {allYears.filter(y => y < endYear).map(y => (
                    <button key={y} onClick={() => setStartYear(y)} className="px-3 py-1 rounded-lg text-sm" style={{ background: startYear === y ? "var(--accent)" : "var(--card)", color: startYear === y ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {/* End year */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  End Year — BTC price: <strong style={{ color: "var(--foreground)" }}>${endPrice < 1 ? endPrice.toFixed(4) : endPrice.toLocaleString()}</strong>
                </label>
                <div className="flex flex-wrap gap-2">
                  {allYears.filter(y => y > startYear).map(y => (
                    <button key={y} onClick={() => setEndYear(y)} className="px-3 py-1 rounded-lg text-sm" style={{ background: endYear === y ? "var(--accent)" : "var(--card)", color: endYear === y ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {/* Investment */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Initial Investment (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={investment} onChange={e => setInvestment(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="space-y-4">
            {/* CAGR */}
            <div className="rounded-xl p-6 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Bitcoin CAGR {startYear}–{endYear}</div>
              <div className="text-6xl font-bold font-mono" style={{ color: "var(--accent)" }}>{btcCAGR.toFixed(1)}%</div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>per year, compounded annually</div>
              <div className="text-lg font-semibold mt-3" style={{ color: "var(--foreground)" }}>over {numYears} year{numYears > 1 ? "s" : ""}</div>
            </div>

            {/* Investment result */}
            <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Inversión Inicial", value: `$${invest.toLocaleString()}` },
                  { label: `BTC price in ${startYear}`, value: `$${startPrice < 1 ? startPrice.toFixed(4) : startPrice.toLocaleString()}` },
                  { label: `BTC price in ${endYear}`, value: `$${endPrice.toLocaleString()}` },
                  { label: "Final Value", value: `$${btcValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}`, accent: true },
                  { label: "Profit Total", value: `+$${(btcValue - invest).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, green: true },
                  { label: "Rendimiento Total", value: `+${(((btcValue - invest) / invest) * 100).toLocaleString("en-US", { maximumFractionDigits: 0 })}%`, green: true },
                ].map(({ label, value, accent, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: accent ? "var(--accent)" : green ? "var(--success)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
</div>
</div>
</div>
  );
}
