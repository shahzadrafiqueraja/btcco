"use client";

import { useState, useCallback, useEffect } from "react";

// Historical BTC prices (approximate year-start prices)
const BTC_HISTORICAL: Record<number, number> = {
  2010: 0.06,
  2011: 0.30,
  2012: 6.00,
  2013: 13.50,
  2014: 771,
  2015: 314,
  2016: 434,
  2017: 998,
  2018: 13800,
  2019: 3500,
  2020: 7200,
  2021: 29000,
  2022: 46000,
  2023: 16500,
  2024: 42000,
  2025: 94000,
};

const MILESTONES = [
  { label: "Bitcoin Pizza Day 2010", year: 2010, price: 0.0025, note: "10,000 BTC for 2 pizzas" },
  { label: "First $1", year: 2011, price: 1, note: "BTC reached $1 parity" },
  { label: "Mt. Gox Peak 2013", year: 2013, price: 1242, note: "First $1K+ ATH" },
  { label: "Post-Crash 2015", year: 2015, price: 200, note: "Best 2015 buying opportunity" },
  { label: "2017 Bull Start", year: 2017, price: 1000, note: "Start of 2017 bull run" },
  { label: "2020 COVID Crash", year: 2020, price: 4800, note: "March 2020 crash low" },
  { label: "2022 Bear Bottom", year: 2022, price: 15500, note: "FTX collapse bottom" },
  { label: "2024 Pre-Halving", year: 2024, price: 42000, note: "Before April 2024 halving" },
];

export default function WhatIfPage() {
  const [investment, setInvestment] = useState("1000");
  const [buyYear, setBuyYear] = useState(2020);
  const [customPrice, setCustomPrice] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [currentBTC, setCurrentBTC] = useState(95000);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setCurrentBTC(json.bitcoin.usd);
    } catch { /* fallback */ }
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const invest = parseFloat(investment) || 0;
  const buyPrice = useCustom ? (parseFloat(customPrice) || 1) : (BTC_HISTORICAL[buyYear] || 1);
  const btcBought = invest / buyPrice;
  const currentValue = btcBought * currentBTC;
  const profit = currentValue - invest;
  const roi = ((currentValue - invest) / invest) * 100;
  const multiple = currentValue / invest;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  const fmtUsd = (n: number) => `$${fmt(n)}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Реклама</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🔮 Что Если бы я Купил Bitcoin Раньше?</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Узнайте, сколько стоили бы сегодня 10 000 рублей или Lihat berapa nilai investasi Rp 1 juta atau Vezi ce valoare ar avea astăzi o investiție istorică de 100 $ sau 1.000 $ în Bitcoin din 2010 până în prezent.00 pada Bitcoin jika dibeli antara tahun 2011 hingga 2024.00, вложенные в Bitcoin в период с 2011 по 2024 год.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Tu Inversión</h2>
            <div className="space-y-4">
              {/* Investment amount */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>If I had invested (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={investment} onChange={e => setInvestment(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[100, 500, 1000, 5000, 10000].map(v => (
                    <button key={v} onClick={() => setInvestment(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: invest === v ? "var(--accent)" : "var(--card)", color: invest === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Year selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm" style={{ color: "var(--muted)" }}>Year of purchase</label>
                  <label className="flex items-center gap-1 text-xs cursor-pointer" style={{ color: "var(--accent)" }}>
                    <input type="checkbox" checked={useCustom} onChange={e => setUseCustom(e.target.checked)} />
                    Custom price
                  </label>
                </div>
                {useCustom ? (
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={customPrice} onChange={e => setCustomPrice(e.target.value)} placeholder="Введите цену покупки BTC" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3 rounded-lg px-3 py-2 mb-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                      <input type="range" min={2010} max={2025} value={buyYear} onChange={e => setBuyYear(parseInt(e.target.value))} className="flex-1 accent-orange-400" />
                      <span className="font-bold font-mono w-12 text-center" style={{ color: "var(--accent)" }}>{buyYear}</span>
                    </div>
                    <div className="text-sm text-center" style={{ color: "var(--muted)" }}>
                      BTC price in {buyYear}: <strong style={{ color: "var(--foreground)" }}>${buyPrice < 1 ? buyPrice.toFixed(4) : buyPrice.toLocaleString()}</strong>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Today&apos;s BTC price:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold" style={{ color: "var(--foreground)" }}>${currentBTC.toLocaleString()}</span>
                  <button onClick={fetchPrice} style={{ color: "var(--accent)" }}>↻</button>
                </div>
              </div>
            </div>
          </div>

          {/* Result */}
          <div>
            <div className="rounded-xl p-6 mb-4 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Your {fmtUsd(invest)} would now be worth</div>
              <div className="text-5xl font-bold font-mono mb-1" style={{ color: "var(--accent)" }}>{fmtUsd(currentValue)}</div>
              <div className="text-xl font-semibold mb-3" style={{ color: "var(--success)" }}>+{fmtUsd(profit)} прибыли</div>
              <div className="flex justify-around text-sm">
                <div>
                  <div style={{ color: "var(--muted)" }}>ROI</div>
                  <div className="font-bold font-mono text-lg" style={{ color: "var(--success)" }}>+{roi.toLocaleString("en-US", { maximumFractionDigits: 0 })}%</div>
                </div>
                <div>
                  <div style={{ color: "var(--muted)" }}>Multiple</div>
                  <div className="font-bold font-mono text-lg" style={{ color: "var(--foreground)" }}>{multiple.toFixed(1)}x</div>
                </div>
                <div>
                  <div style={{ color: "var(--muted)" }}>BTC owned</div>
                  <div className="font-bold font-mono text-lg" style={{ color: "var(--accent)" }}>₿{btcBought.toFixed(6)}</div>
                </div>
              </div>
            </div>

            {/* At various ATHs */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs font-semibold mb-3" style={{ color: "var(--muted)" }}>YOUR ₿{btcBought.toFixed(6)} AT KEY PRICES</div>
              <div className="space-y-2">
                {[
                  { label: "2017 ATH ($19,891)", price: 19891 },
                  { label: "2021 ATH ($66,974)", price: 66974 },
                  { label: "2025 ATH ($109,026)", price: 109026 },
                  { label: "$200,000 (proyectado)", price: 200000 },
                  { label: "$1,000,000 (moon 🌕)", price: 1000000 },
                ].map(({ label, price }) => (
                  <div key={price} className="flex justify-between text-sm py-1 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: price <= currentBTC ? "var(--muted)" : "var(--success)" }}>{fmtUsd(btcBought * price)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Milestones table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Famous Bitcoin Buying Opportunities — {fmtUsd(invest)} invested</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Date / Event</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Bought</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Value Today</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ROI</th>
                </tr>
              </thead>
              <tbody>
                {MILESTONES.map((m, i) => {
                  const bought = invest / m.price;
                  const val = bought * currentBTC;
                  const r = ((val - invest) / invest) * 100;
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-3">
                        <div className="font-medium" style={{ color: "var(--foreground)" }}>{m.label}</div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{m.note}</div>
                      </td>
                      <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>${m.price < 1 ? m.price.toFixed(4) : m.price.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--accent)" }}>₿{bought.toFixed(4)}</td>
                      <td className="px-4 py-3 text-right font-mono font-semibold" style={{ color: "var(--success)" }}>{fmtUsd(val)}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: "var(--success)" }}>+{r.toLocaleString("en-US", { maximumFractionDigits: 0 })}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Реклама
</div>
</div>
</div>
</div>
  );
}
