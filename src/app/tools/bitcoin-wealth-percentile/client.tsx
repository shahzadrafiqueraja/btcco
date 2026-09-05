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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏆 Bitcoin Wealth Percentile Calculator</h1>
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
                  { label: "Your percentile", value: `${percentile}th percentile` },
                  { label: "You outrank", value: `${percentile}% of all holders` },
                  { label: "Addresses with ≥ your BTC", value: fmt(addresses) },
                  { label: "Total Bitcoin addresses", value: "~50,000,000" },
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
            <span style={{ color: "var(--muted)" }}>Your wealth percentile</span>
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
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Bitcoin Wealth Milestones — Global Rankings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>BTC Amount</th>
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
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

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Wealth Percentile — How Rare Is Your BTC Stack, Really?</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>The Bitcoin community loves talking about being &apos;early.&apos; But early compared to what? Early compared to the billion people who do not yet own a single satoshi? Early compared to the approximately 300-400 million people globally who own some? This tool answers the question mathematically. Where your stack sits in the global distribution is more informative than any price prediction — because the scarcity is fixed and the distribution is measurable right now.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Bitcoin Distribution Reality</h3>
            <p>The raw on-chain data shows approximately 50-55 million addresses holding any BTC balance as of 2026. But this significantly overstates the number of individual owners. Most people use multiple wallets — hardware wallets, software wallets, different exchange accounts. Exchanges like Coinbase and Binance hold Bitcoin for tens of millions of customers under a handful of addresses. The best estimates suggest 300-400 million unique individuals globally own some amount of Bitcoin, which represents roughly 4-5% of the world&apos;s population. Of those, only about 1 million addresses hold 1 BTC or more — that is the whole-coiner threshold, and it represents the top 2% of all Bitcoin addresses with any balance.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Scarcity Math</h3>
            <p>The numbers here are genuinely staggering when you work through them. The maximum supply of Bitcoin is 21 million coins, of which approximately 19.85 million have been mined as of 2026. Of those mined coins, an estimated 1.5-2 million are permanently lost — wallets whose keys were discarded, hard drives thrown away, or simply forgotten (including Satoshi Nakamoto&apos;s own early coins which have never moved). Another 3-4 million are held by institutions and ETFs including BlackRock, Fidelity, and MicroStrategy. That leaves approximately 14-15 million BTC actually accessible to individual holders. Divide that by 8 billion people on Earth and you get 0.00175 BTC per person — less than 175,000 satoshis. That is the mathematical reality of Bitcoin scarcity. Owning even 0.01 BTC (one million satoshis) puts you meaningfully ahead of what the average global citizen could theoretically hold if Bitcoin were perfectly distributed.</p>

            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div style={{ color: "var(--accent)" }}>Bitcoin Scarcity Per Person</div>
              <div className="mt-1" style={{ color: "var(--foreground)" }}>Max Supply: 21,000,000 BTC</div>
              <div style={{ color: "var(--foreground)" }}>Lost/Burned: ~2,000,000 BTC (permanently inaccessible)</div>
              <div style={{ color: "var(--foreground)" }}>Institutional/ETF: ~3,500,000 BTC</div>
              <div style={{ color: "var(--foreground)" }}>Individual Supply: ~14,500,000 BTC</div>
              <div style={{ color: "var(--muted)" }}>÷ 8,000,000,000 people = 0.00181 BTC per person if evenly split</div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Notable Bitcoin Wealth Tiers</h3>
            <p>The crypto community uses informal animal names for different levels of Bitcoin ownership, and while the exact thresholds vary by source, the rough tiers are: Shrimp (under 0.01 BTC) — the vast majority of all holders; Crab (0.01-0.1 BTC) — roughly 2 million addresses; Fish (0.1-1 BTC) — approximately 800,000 addresses; Whole Coiner (1+ BTC) — the famous threshold, roughly 1 million addresses representing the top 2% of all addresses with any balance; Dolphin (10+ BTC) — approximately 100,000 addresses, top 0.2%; Whale (100+ BTC) — around 16,000 addresses, top 0.03% of all addresses. These tiers are not arbitrary. Each step up represents exponentially rarer territory given the fixed supply.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Why These Numbers Will Change</h3>
            <p>The percentile you occupy today will look different in five years for several reasons. As Bitcoin&apos;s price rises, the cost of joining the 1 BTC club rises proportionally — making it harder for new entrants and meaning existing whole coiners become a smaller and smaller fraction of new adopters. ETF adoption is accelerating institutional ownership of Bitcoin on behalf of millions of retail investors, but this Bitcoin is held off-chain and does not show up in address distribution data. Lightning Network and Layer 2 solutions enable satoshi-denominated economies where fractions of a fraction of a Bitcoin become the transactional unit. The distribution snapshot you see today is not static — but the one thing that will never change is the 21 million cap.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What percentage of people own Bitcoin?", a: "Approximately 4-5% of the global population (300-400 million people) owns some Bitcoin as of 2026. In the US, surveys suggest 15-20% of adults have owned crypto. However, most holders own very small amounts — the median Bitcoin holder globally owns less than 0.001 BTC (less than $100 worth at current prices). Owning even 0.1 BTC puts you in the top 2-3% of all Bitcoin holders by quantity." },
              { q: "What is considered a lot of Bitcoin?", a: "Contextually: 1+ BTC puts you in the top 2% of all addresses (a whole coiner). 10+ BTC puts you in the top 0.1% — genuinely elite territory. 100+ BTC is whale status (top 0.01% of addresses). Given 8 billion people and only 21 million BTC maximum supply (with ~2 million already lost), even 0.01 BTC (one million satoshis) is a mathematically rare holding on a global population basis." },
              { q: "Who owns the most Bitcoin?", a: "Largest known Bitcoin holders: Satoshi Nakamoto (~1 million BTC, never moved). US Government (~208,000 BTC seized from criminal cases). MicroStrategy/Strategy (~500,000+ BTC as corporate treasury). BlackRock and Fidelity Bitcoin ETFs (~400,000+ BTC combined and growing). These figures change as markets move. Collectively, institutions and ETFs now hold an estimated 6-8% of all Bitcoin supply." },
              { q: "What percentile am I in if I own 1 Bitcoin?", a: "Owning 1 Bitcoin puts you in approximately the top 2% of all Bitcoin addresses — roughly the 98th percentile of on-chain holders. With approximately 1 million addresses holding 1+ BTC and an estimated 50+ million addresses with any balance, a full Bitcoin holder is genuinely statistically rare. As Bitcoin's price increases, the cost of joining the 1 BTC club rises proportionally, making current whole coiners increasingly rare over time." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Address data is approximate. Multiple addresses may belong to one person. Not financial advice.</p>
      </div>
    </div>
  );
}
