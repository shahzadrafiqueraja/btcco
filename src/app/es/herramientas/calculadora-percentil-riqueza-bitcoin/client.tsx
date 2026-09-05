"use client";

import { useState } from "react";

const MILESTONES = [
  { btc: 0.0001, label: "100 Sats ($9)", percentile: 30, topPct: 70, rarity: "Common", color: "#8b949e" },
  { btc: 0.001, label: "0.001 BTC (~$94)", percentile: 60, topPct: 40, rarity: "Common", color: "#8b949e" },
  { btc: 0.01, label: "0.01 BTC (~$940)", percentile: 80, topPct: 20, rarity: "Uncommon", color: "#3fb950" },
  { btc: 0.1, label: "0.1 BTC (~$9,400)", percentile: 92, topPct: 8, rarity: "Rare", color: "#58a6ff" },
  { btc: 1, label: "1 BTC (~$94,000)", percentile: 98, topPct: 2, rarity: "Epic", color: "#a371f7" },
  { btc: 2.1, label: "2.1 BTC (~$197K)", percentile: 99, topPct: 1, rarity: "Epic+", color: "#f7931a" },
  { btc: 10, label: "10 BTC (~$940K)", percentile: 99.9, topPct: 0.1, rarity: "Legendary", color: "#f7931a" },
  { btc: 100, label: "100 BTC ($9.4M)", percentile: 99.99, topPct: 0.01, rarity: "🐋 Whale", color: "#f85149" },
];

function getPercentile(btc: number): { percentile: number; topPct: number; rarity: string; color: string; addresses: number } {
  const totalAddresses = 50_000_000;
  if (btc <= 0) return { percentile: 0, topPct: 100, rarity: "None", color: "#8b949e", addresses: totalAddresses };
  if (btc < 0.001) return { percentile: 30, topPct: 70, rarity: "Common", color: "#8b949e", addresses: Math.round(totalAddresses * 0.70) };
  if (btc < 0.01) return { percentile: 60, topPct: 40, rarity: "Common", color: "#8b949e", addresses: Math.round(totalAddresses * 0.40) };
  if (btc < 0.1) return { percentile: 80, topPct: 20, rarity: "Uncommon", color: "#3fb950", addresses: Math.round(totalAddresses * 0.20) };
  if (btc < 1) return { percentile: 92, topPct: 8, rarity: "Rare", color: "#58a6ff", addresses: Math.round(totalAddresses * 0.08) };
  if (btc < 2.1) return { percentile: 98, topPct: 2, rarity: "Epic", color: "#a371f7", addresses: Math.round(totalAddresses * 0.02) };
  if (btc < 10) return { percentile: 99, topPct: 1, rarity: "Epic+", color: "#f7931a", addresses: Math.round(totalAddresses * 0.01) };
  if (btc < 100) return { percentile: 99.9, topPct: 0.1, rarity: "Legendary", color: "#f7931a", addresses: Math.round(totalAddresses * 0.001) };
  return { percentile: 99.99, topPct: 0.01, rarity: "🐋 Whale", color: "#f85149", addresses: Math.round(totalAddresses * 0.0001) };
}

export default function WealthPercentilePage() {
  const [btc, setBtc] = useState("0.1");
  const [btcPrice] = useState(94000);

  const btcAmt = parseFloat(btc) || 0;
  const { percentile, topPct, rarity, color, addresses } = getPercentile(btcAmt);
  const usdValue = btcAmt * btcPrice;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Top Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏆 Calculadora de Percentil de Riqueza en Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Find out how rare your Bitcoin holdings are. See where you rank among all global Bitcoin holders — and how close you are to the next tier.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Input */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>How much Bitcoin do you own?</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-2 rounded-lg px-3 py-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--accent)" }}>₿</span>
                <input type="number" value={btc} onChange={e => setBtc(e.target.value)} step="0.0001" className="flex-1 bg-transparent outline-none font-mono text-2xl" style={{ color: "var(--foreground)" }} />
              </div>
              <input type="range" min={0} max={10} step={0.001} value={Math.min(btcAmt, 10)} onChange={e => setBtc(e.target.value)} className="w-full" style={{ accentColor: color }} />
              <div className="flex flex-wrap gap-2">
                {[0.001, 0.01, 0.1, 0.5, 1, 2.1, 10].map(v => (
                  <button key={v} onClick={() => setBtc(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: btcAmt === v ? "var(--accent)" : "var(--card)", color: btcAmt === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                    ₿{v}
                  </button>
                ))}
              </div>
              {btcAmt > 0 && (
                <div className="text-sm text-center pt-2 border-t" style={{ borderColor: "var(--card-border)", color: "var(--muted)" }}>
                  Current value: <strong style={{ color: "var(--foreground)" }}>${fmt(usdValue)}</strong>
                </div>
              )}
            </div>
          </div>

          {/* Result */}
          <div className="space-y-4">
            {/* Rarity badge */}
            <div className="rounded-xl p-6 text-center" style={{ background: `${color}15`, border: `2px solid ${color}` }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Your Rarity Tier</div>
              <div className="text-4xl font-bold mb-1" style={{ color }}>{rarity}</div>
              <div className="text-5xl font-bold font-mono" style={{ color }}>Top {topPct}%</div>
              <div className="text-sm mt-2" style={{ color: "var(--muted)" }}>You outrank {percentile}% of all Bitcoin holders</div>
            </div>

            {/* Stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Tu Percentil", value: `${percentile}th percentile` },
                  { label: "You outrank", value: `${percentile}% of all holders` },
                  { label: "Addresses with ≥ your BTC", value: fmt(addresses) },
                  { label: "Total de Direcciones de Bitcoin", value: "~50,000,000" },
                  { label: "Your holdings", value: `₿${btcAmt}` },
                  { label: "USD Value", value: `$${fmt(usdValue)}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="rounded-xl p-5 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="flex justify-between text-sm mb-2">
            <span style={{ color: "var(--muted)" }}>Tu percentil de riqueza</span>
            <span className="font-bold" style={{ color }}>{percentile}th percentile</span>
          </div>
          <div className="h-5 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${percentile}%`, background: `linear-gradient(90deg, #8b949e, ${color})` }} />
          </div>
          <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
            <span>Bottom holder</span>
            <span>Top 1%</span>
            <span>🐋 Whale</span>
          </div>
        </div>

        {/* Milestones table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Hitos de Riqueza en Bitcoin — Clasificación Global</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Cantidad de BTC</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>USD Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>You outrank</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Tier</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Addresses above</th>
                </tr>
              </thead>
              <tbody>
                {MILESTONES.map((m, i) => {
                  const isYours = btcAmt >= m.btc && (i === MILESTONES.length - 1 || btcAmt < MILESTONES[i + 1].btc);
                  return (
                    <tr key={m.btc} style={{ background: isYours ? `${m.color}12` : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)", outline: isYours ? `1px solid ${m.color}` : "none" }}>
                      <td className="px-4 py-2 font-medium" style={{ color: m.color }}>₿{m.btc} {isYours ? "◄ You" : ""}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>${fmt(m.btc * btcPrice)}</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: m.color }}>{m.percentile}%</td>
                      <td className="px-4 py-2 text-right font-semibold" style={{ color: m.color }}>{m.rarity}</td>
                      <td className="px-4 py-2 text-right font-mono text-xs" style={{ color: "var(--muted)" }}>{fmt(Math.round(50_000_000 * (m.topPct / 100)))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad</div>
        </div>

        {/* Fun facts */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {[
            { icon: "₿", title: "21 Million Max", desc: "Only 21 million Bitcoin will EVER exist. Minus 3-4M lost forever = ~17M in circulation." },
            { icon: "🌍", title: "8 Billion People", desc: "With 8B people on Earth, there's less than 0.003 BTC available per person if evenly distributed." },
            { icon: "🔒", title: "Lost Forever", desc: "An estimated 3-4 million BTC are permanently lost — forgotten wallets, lost keys, Satoshi's coins." },
          ].map(f => (
            <div key={f.title} className="rounded-xl p-4 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-3xl mb-2">{f.icon}</div>
              <div className="font-semibold mb-1 text-sm" style={{ color: "var(--foreground)" }}>{f.title}</div>
              <div className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{f.desc}</div>
            </div>
          ))}
</div>
</div>
</div>
  );
}
