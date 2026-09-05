"use client";

import { useState } from "react";

const BEAR_MARKETS = [
  { cycle: "2011", ath: 31, bottom: 2, drop: 94, recoveryMonths: 13, athDate: "Jun 2011", bottomDate: "Nov 2011", recoveryDate: "Dec 2012" },
  { cycle: "2013-15", ath: 1242, bottom: 175, drop: 86, recoveryMonths: 26, athDate: "Dec 2013", bottomDate: "Jan 2015", recoveryDate: "Feb 2017" },
  { cycle: "2017-18", ath: 19891, bottom: 3122, drop: 84, recoveryMonths: 36, athDate: "Dec 2017", bottomDate: "Dec 2018", recoveryDate: "Dec 2020" },
  { cycle: "2021-22", ath: 68789, bottom: 15599, drop: 77, recoveryMonths: 26, athDate: "Nov 2021", bottomDate: "Nov 2022", recoveryDate: "Jan 2024" },
];

const AVG_DROP = 85;

const SCENARIOS = [
  { label: "Mild (-30%)", drop: 30, color: "#f7931a" },
  { label: "Moderate (-50%)", drop: 50, color: "#e8852a" },
  { label: "Historical Avg (-85%)", drop: 85, color: "#f85149" },
  { label: "2011 Worst Case (-94%)", drop: 94, color: "#ff0000" },
];

export default function BearMarketPage() {
  const [currentPrice, setCurrentPrice] = useState("94000");
  const [holdings, setHoldings] = useState("0.1");
  const [customDrop, setCustomDrop] = useState(80);
  const [dipBuyAmount, setDipBuyAmount] = useState("1000");

  const price = parseFloat(currentPrice) || 94000;
  const btc = parseFloat(holdings) || 0;
  const currentValue = btc * price;
  const dipBuy = parseFloat(dipBuyAmount) || 0;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  const allScenarios = [
    ...SCENARIOS,
    { label: `Custom (-${customDrop}%)`, drop: customDrop, color: "#a371f7" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🐻 Calculadora de Mercado Bajista de Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>¿Hasta dónde podría caer Bitcoin en el próximo mercado bajista? Simula suelos potenciales basados en correcciones históricas de ciclo y evalúa el impacto en tu cartera.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Setup</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current Precio de BTC (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={currentPrice} onChange={e => setCurrentPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Your BTC Holdings</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={holdings} onChange={e => setHoldings(e.target.value)} step="0.001" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
                {btc > 0 && <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>Current value: ${fmt(currentValue)}</div>}
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Custom drop %: <span className="font-bold" style={{ color: "var(--danger)" }}>-{customDrop}%</span></label>
                <input type="range" min={10} max={95} value={customDrop} onChange={e => setCustomDrop(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--danger)" }} />
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>If BTC dips, I&apos;ll buy ($)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={dipBuyAmount} onChange={e => setDipBuyAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick scenario cards */}
          <div className="space-y-3">
            {allScenarios.map(s => {
              const bottom = price * (1 - s.drop / 100);
              const portfolioValue = btc * bottom;
              const loss = currentValue - portfolioValue;
              const dipBTC = dipBuy > 0 ? dipBuy / bottom : 0;
              return (
                <div key={s.label} className="rounded-xl p-4" style={{ background: "var(--card)", border: `1px solid ${s.color}40` }}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-semibold text-sm" style={{ color: s.color }}>{s.label}</div>
                    <div className="text-right">
                      <div className="font-mono font-bold" style={{ color: s.color }}>${fmt(bottom)}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>BTC bottom</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div style={{ color: "var(--muted)" }}>Tu Portafolio</div>
                      <div className="font-semibold" style={{ color: "var(--danger)" }}>${fmt(portfolioValue)}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)" }}>Pérdida</div>
                      <div className="font-semibold" style={{ color: "var(--danger)" }}>-${fmt(loss)}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)" }}>BTC from ${dipBuy}</div>
                      <div className="font-semibold" style={{ color: "var(--success)" }}>₿{dipBTC.toFixed(4)}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Historical bears */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
</div>
</div>
</div>
  );
}
