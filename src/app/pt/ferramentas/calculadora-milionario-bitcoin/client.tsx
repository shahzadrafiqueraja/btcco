"use client";

import { useState, useCallback, useEffect } from "react";

const TARGET_PRICES = [100000, 150000, 200000, 500000, 1000000];

export default function MillionaireCalculatorPage() {
  const [btcPrice, setBtcPrice] = useState(94000);
  const [holdings, setHoldings] = useState("0.1");
  const [netWorthGoal, setNetWorthGoal] = useState(1000000);
  const [loading, setLoading] = useState(false);

  const fetchPrice = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setBtcPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const btcOwned = parseFloat(holdings) || 0;
  const currentValue = btcOwned * btcPrice;
  const btcNeededNow = netWorthGoal / btcPrice;
  const btcStillNeeded = Math.max(0, btcNeededNow - btcOwned);
  const pctOfGoal = btcNeededNow > 0 ? Math.min(100, (btcOwned / btcNeededNow) * 100) : 0;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  const scenarios = TARGET_PRICES.map(price => ({
    price,
    btcNeeded: netWorthGoal / price,
    valueOfHoldings: btcOwned * price,
    alreadyMillionaire: btcOwned * price >= netWorthGoal,
  }));

  const goalLabels: Record<number, string> = {
    100000: "$100K",
    250000: "$250K",
    500000: "$500K",
    1000000: "$1 Million",
    5000000: "$5 Million",
    10000000: "$10 Million",
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidade</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💎 Calculadora de Millonario en Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          How much Bitcoin do you need to become a millionaire? Calcular exactly how many BTC you need at any target price. See how close you already are.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Situation</h2>
            <div className="space-y-4">
              {/* Live price */}
              <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Preço do BTC em Tempo Real</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>${fmt(btcPrice)}</span>
                  <button onClick={fetchPrice} style={{ color: "var(--accent)" }}>{loading ? "..." : "↻"}</button>
                </div>
              </div>

              {/* BTC owned */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>How much BTC do you own?</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={holdings} onChange={e => setHoldings(e.target.value)} step="0.00001" className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[0.001, 0.01, 0.1, 0.5, 1, 2].map(v => (
                    <button key={v} onClick={() => setHoldings(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: btcOwned === v ? "var(--accent)" : "var(--card)", color: btcOwned === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ₿{v}
                    </button>
                  ))}
                </div>
                {btcOwned > 0 && (
                  <div className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                    Currently worth: <strong style={{ color: "var(--foreground)" }}>${currentValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}</strong>
                  </div>
                )}
              </div>

              {/* Wealth goal */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Meta Patrimonial</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(goalLabels).map(([val, label]) => (
                    <button key={val} onClick={() => setNetWorthGoal(parseInt(val))} className="py-2 rounded-lg text-xs font-medium" style={{ background: netWorthGoal === parseInt(val) ? "var(--accent)" : "var(--card)", color: netWorthGoal === parseInt(val) ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Progress */}
            <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="flex justify-between text-sm mb-2">
                <span style={{ color: "var(--muted)" }}>Progress to {goalLabels[netWorthGoal]}</span>
                <span className="font-bold" style={{ color: pctOfGoal >= 100 ? "var(--success)" : "var(--accent)" }}>{pctOfGoal.toFixed(1)}%</span>
              </div>
              <div className="h-4 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pctOfGoal}%`, background: pctOfGoal >= 100 ? "var(--success)" : "linear-gradient(90deg, var(--accent), #ffcc44)" }} />
              </div>
              <div className="flex justify-between text-xs mt-2" style={{ color: "var(--muted)" }}>
                <span>₿{btcOwned} owned</span>
                <span>Need ₿{btcNeededNow.toFixed(4)} @ today&apos;s price</span>
              </div>
            </div>

            {/* BTC needed now */}
            <div className="rounded-xl p-5 text-center" style={{ background: pctOfGoal >= 100 ? "rgba(63,185,80,0.1)" : "rgba(247,147,26,0.08)", border: `2px solid ${pctOfGoal >= 100 ? "var(--success)" : "var(--accent)"}` }}>
              {pctOfGoal >= 100 ? (
                <>
                  <div className="text-4xl mb-2">🎉</div>
                  <div className="text-2xl font-bold" style={{ color: "var(--success)" }}>You&apos;re already there!</div>
                  <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>Your ₿{btcOwned} is worth ${fmt(currentValue)} today</div>
                </>
              ) : (
                <>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>BTC still needed (at today&apos;s price)</div>
                  <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>₿{btcStillNeeded.toFixed(4)}</div>
                  <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>${(btcStillNeeded * btcPrice).toLocaleString("en-US", { maximumFractionDigits: 0 })} more to invest</div>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "BTC needed @ today", value: `₿${btcNeededNow.toFixed(6)}` },
                  { label: "BTC you own", value: `₿${btcOwned}` },
                  { label: "Gap", value: btcStillNeeded > 0 ? `₿${btcStillNeeded.toFixed(6)}` : "0 — Goal reached! 🎉", green: btcStillNeeded <= 0 },
                  { label: "Tu Valor Actual", value: `$${fmt(currentValue)}` },
                  { label: "Meta", value: `$${fmt(netWorthGoal)}` },
                ].map(({ label, value, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: green ? "var(--success)" : "var(--accent)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BTC needed at future prices */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              How many BTC to reach {goalLabels[netWorthGoal]} at different Bitcoin prices?
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>BTC Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Needed</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Your ₿{btcOwned} Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {/* Current price row */}
                <tr style={{ background: "rgba(247,147,26,0.08)", borderBottom: "1px solid var(--card-border)" }}>
                  <td className="px-4 py-2 font-bold" style={{ color: "var(--accent)" }}>${fmt(btcPrice)} ◄ today</td>
                  <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>₿{btcNeededNow.toFixed(4)}</td>
                  <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${fmt(currentValue)}</td>
                  <td className="px-4 py-2 text-right text-xs font-bold" style={{ color: pctOfGoal >= 100 ? "var(--success)" : "var(--danger)" }}>
                    {pctOfGoal >= 100 ? "✅ Done!" : `${pctOfGoal.toFixed(1)}% there`}
                  </td>
                </tr>
                {scenarios.map((s, i) => (
                  <tr key={s.price} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2" style={{ color: "var(--foreground)" }}>${fmt(s.price)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>₿{s.btcNeeded.toFixed(4)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: s.alreadyMillionaire ? "var(--success)" : "var(--foreground)" }}>
                      ${fmt(s.valueOfHoldings)}
                    </td>
                    <td className="px-4 py-2 text-right text-xs font-bold" style={{ color: s.alreadyMillionaire ? "var(--success)" : "var(--muted)" }}>
                      {s.alreadyMillionaire ? "✅ Done!" : `₿${Math.max(0, s.btcNeeded - btcOwned).toFixed(4)} more`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidade</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Millionaire Calculator — How Much BTC Do You Need at Different Price Targets?</h2>
</div>
</div>
</div>
  );
}
