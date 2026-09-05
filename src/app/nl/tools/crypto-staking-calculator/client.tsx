"use client";

import { useState } from "react";

type Compound = "daily" | "weekly" | "monthly" | "yearly";

const COINS = [
  { name: "Ethereum (ETH)", apy: 3.8, icon: "⟠" },
  { name: "Solana (SOL)", apy: 6.5, icon: "◎" },
  { name: "Cardano (ADA)", apy: 3.5, icon: "₳" },
  { name: "Polkadot (DOT)", apy: 12, icon: "●" },
  { name: "Cosmos (ATOM)", apy: 18, icon: "⚛" },
  { name: "Avalanche (AVAX)", apy: 8.5, icon: "🔺" },
  { name: "Tron (TRX)", apy: 4.5, icon: "♦" },
  { name: "Custom APY", apy: 10, icon: "⚙️" },
];

const COMPOUND_PERIODS: Record<Compound, { label: string; n: number }> = {
  daily: { label: "Dagelijks", n: 365 },
  weekly: { label: "Wekelijks", n: 52 },
  monthly: { label: "Maandelijks", n: 12 },
  yearly: { label: "Anual", n: 1 },
};

export default function StakingCalculatorPage() {
  const [principal, setPrincipal] = useState("10000");
  const [selectedCoin, setSelectedCoin] = useState(0);
  const [customApy, setCustomApy] = useState("10");
  const [compound, setCompound] = useState<Compound>("monthly");
  const [years, setYears] = useState(3);

  const coin = COINS[selectedCoin];
  const apy = selectedCoin === COINS.length - 1 ? (parseFloat(customApy) || 0) : coin.apy;
  const p = parseFloat(principal) || 0;
  const n = COMPOUND_PERIODS[compound].n;
  const r = apy / 100;
  const t = years;

  // Compound interest: A = P(1 + r/n)^(nt)
  const finalAmount = p * Math.pow(1 + r / n, n * t);
  const totalEarned = finalAmount - p;
  const dailyEarned = totalEarned / (t * 365);
  const monthlyEarned = totalEarned / (t * 12);

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });

  // Year-by-year breakdown
  const yearlyData = Array.from({ length: Math.min(years, 10) }, (_, i) => {
    const y = i + 1;
    const amount = p * Math.pow(1 + r / n, n * y);
    return { year: y, balance: amount, earned: amount - p };
  });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertentie</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏦 Calculadora de Staking Criptomonedas</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Berekenen compound staking rewards for any cryptocurrency. See exactly how much passive income your crypto generates. No sign-up needed.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Staking Setup</h2>
            <div className="space-y-4">
              {/* Principal */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Initial Stake (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[1000, 5000, 10000, 50000].map(v => (
                    <button key={v} onClick={() => setPrincipal(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: p === v ? "var(--accent)" : "var(--card)", color: p === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Coin selector */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Cryptocurrency</label>
                <div className="grid grid-cols-2 gap-2">
                  {COINS.map((c, i) => (
                    <button key={c.name} onClick={() => setSelectedCoin(i)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left" style={{ background: selectedCoin === i ? "rgba(247,147,26,0.15)" : "var(--background)", border: `1px solid ${selectedCoin === i ? "var(--accent)" : "var(--card-border)"}`, color: "var(--foreground)" }}>
                      <span>{c.icon}</span>
                      <span className="flex-1 truncate">{c.name.split(" ")[0]}</span>
                      <span className="text-xs font-bold" style={{ color: selectedCoin === i ? "var(--accent)" : "var(--success)" }}>{c.apy}%</span>
                    </button>
                  ))}
                </div>
                {selectedCoin === COINS.length - 1 && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                      <input type="number" value={customApy} onChange={e => setCustomApy(e.target.value)} placeholder="APY %" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                      <span className="text-sm" style={{ color: "var(--accent)" }}>% APY</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Compound frequency */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Compound Frequency</label>
                <div className="flex gap-2">
                  {(Object.keys(COMPOUND_PERIODS) as Compound[]).map(c => (
                    <button key={c} onClick={() => setCompound(c)} className="flex-1 py-1.5 rounded-lg text-xs font-medium capitalize" style={{ background: compound === c ? "var(--accent)" : "var(--card)", color: compound === c ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {COMPOUND_PERIODS[c].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Staking Duration: <span className="font-bold" style={{ color: "var(--foreground)" }}>{years} year{years > 1 ? "s" : ""}</span></label>
                <input type="range" min={1} max={20} value={years} onChange={e => setYears(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--accent)" }} />
                <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
                  <span>1 year</span><span>10 years</span><span>20 years</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* APY banner */}
            <div className="rounded-xl p-3 flex items-center gap-3" style={{ background: "rgba(63,185,80,0.1)", border: "1px solid var(--success)" }}>
              <span className="text-2xl">{coin.icon}</span>
              <div>
                <div className="font-bold" style={{ color: "var(--foreground)" }}>{selectedCoin === COINS.length - 1 ? "Custom APY" : coin.name}</div>
                <div className="text-sm" style={{ color: "var(--success)" }}>{apy}% APY • {COMPOUND_PERIODS[compound].label} compounding</div>
              </div>
            </div>

            {/* Final amount */}
            <div className="rounded-xl p-5 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>After {years} year{years > 1 ? "s" : ""}</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>${fmt(finalAmount)}</div>
              <div className="text-sm mt-1" style={{ color: "var(--success)" }}>+${fmt(totalEarned)} earned</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>+{(((finalAmount - p) / p) * 100).toFixed(1)}% total return</div>
            </div>

            {/* Breakdown */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2">
                {[
                  { label: "Initial Stake", value: `$${fmt(p)}` },
                  { label: "Total Rewards", value: `+$${fmt(totalEarned)}`, green: true },
                  { label: "Winst Diaria", value: `$${fmt(dailyEarned)}`, green: true },
                  { label: "Winst Maandelijks", value: `$${fmt(monthlyEarned)}`, green: true },
                  { label: "APY", value: `${apy}%` },
                ].map(({ label, value, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b text-sm" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-medium" style={{ color: green ? "var(--success)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Year-by-year table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Year-by-Year Growth</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Year</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Balance</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Total Earned</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Growth</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.map((d, i) => (
                  <tr key={d.year} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2 font-medium" style={{ color: "var(--foreground)" }}>Year {d.year}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${fmt(d.balance)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>+${fmt(d.earned)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>+{((d.earned / p) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertentie</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Staking Calculator — How Much Can You Earn Staking ETH, ADA, SOL &amp; More?</h2>
</div>
</div>
</div>
  );
}
