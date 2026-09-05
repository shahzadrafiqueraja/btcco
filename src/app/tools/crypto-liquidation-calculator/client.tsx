"use client";

import { useState } from "react";

type Direction = "long" | "short";

function calcLiquidation(entry: number, leverage: number, direction: Direction): number {
  // Simplified liquidation formula (isolated margin, no fees)
  // Long: liq = entry * (1 - 1/leverage + maintenanceMargin)
  // Short: liq = entry * (1 + 1/leverage - maintenanceMargin)
  const mm = 0.005; // 0.5% maintenance margin (typical)
  if (direction === "long") {
    return entry * (1 - 1 / leverage + mm);
  } else {
    return entry * (1 + 1 / leverage - mm);
  }
}

const LEVERAGES = [2, 3, 5, 10, 20, 25, 50, 75, 100, 125];
const COINS = ["BTC", "ETH", "SOL", "BNB", "XRP", "DOGE", "AVAX", "ADA"];

export default function LiquidationCalculatorPage() {
  const [entry, setEntry] = useState("65000");
  const [leverage, setLeverage] = useState(10);
  const [direction, setDirection] = useState<Direction>("long");
  const [balance, setBalance] = useState("1000");
  const [posSize, setPosSize] = useState("10000");
  const [coin, setCoin] = useState("BTC");

  const entryPrice = parseFloat(entry) || 0;
  const bal = parseFloat(balance) || 0;
  const pos = parseFloat(posSize) || 0;

  const liqPrice = entryPrice > 0 ? calcLiquidation(entryPrice, leverage, direction) : 0;
  const liqDistance = entryPrice > 0 ? Math.abs(((liqPrice - entryPrice) / entryPrice) * 100) : 0;
  const marginUsed = pos / leverage;
  const maxLoss = marginUsed; // isolated margin: you lose your margin
  const liqPct = bal > 0 ? (maxLoss / bal) * 100 : 0;

  // Scenarios table
  const scenarios = [3, 5, 10, 20, 50, 100].map(lev => ({
    leverage: lev,
    liqPrice: calcLiquidation(entryPrice, lev, direction),
    liqDist: Math.abs(((calcLiquidation(entryPrice, lev, direction) - entryPrice) / entryPrice) * 100),
    margin: pos / lev,
  }));

  const isRisky = leverage >= 20;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💧 Crypto Liquidation Calculator</h1>
        <p className="mb-2" style={{ color: "var(--muted)" }}>Calculate your futures liquidation price before entering a trade. Used by professional traders — free forever.</p>
        <div className="mb-6 inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full" style={{ background: "rgba(248,81,73,0.1)", color: "var(--danger)", border: "1px solid rgba(248,81,73,0.3)" }}>
          ⚠️ Futures trading is extremely risky. Most retail traders lose money.
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Trade Setup</h2>
            <div className="space-y-4">
              {/* Coin */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Coin</label>
                <div className="flex flex-wrap gap-2">
                  {COINS.map(c => (
                    <button key={c} onClick={() => setCoin(c)} className="px-3 py-1 rounded-lg text-sm font-medium" style={{ background: coin === c ? "var(--accent)" : "var(--card)", color: coin === c ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direction */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Direction</label>
                <div className="flex gap-2">
                  <button onClick={() => setDirection("long")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "long" ? "var(--success)" : "var(--card)", color: direction === "long" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                    ▲ Long
                  </button>
                  <button onClick={() => setDirection("short")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "short" ? "var(--danger)" : "var(--card)", color: direction === "short" ? "#fff" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                    ▼ Short
                  </button>
                </div>
              </div>

              {/* Entry price */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Entry Price (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={entry} onChange={e => setEntry(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Leverage */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Leverage: <span className="font-bold" style={{ color: isRisky ? "var(--danger)" : "var(--accent)" }}>{leverage}x {isRisky ? "⚠️ HIGH RISK" : ""}</span></label>
                <input type="range" min={1} max={125} value={leverage} onChange={e => setLeverage(parseInt(e.target.value))} className="w-full mb-2" style={{ accentColor: isRisky ? "var(--danger)" : "var(--accent)" }} />
                <div className="flex flex-wrap gap-1">
                  {LEVERAGES.map(l => (
                    <button key={l} onClick={() => setLeverage(l)} className="text-xs px-2 py-0.5 rounded" style={{ background: leverage === l ? (l >= 20 ? "var(--danger)" : "var(--accent)") : "var(--card)", color: leverage === l ? (l >= 20 ? "#fff" : "#000") : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      {l}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Position size */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Position Size (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={posSize} onChange={e => setPosSize(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Balance */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Account Balance (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={balance} onChange={e => setBalance(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Liquidation price */}
            <div className="rounded-xl p-6 text-center" style={{ background: "rgba(248,81,73,0.1)", border: "2px solid var(--danger)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Liquidation Price ({direction})</div>
              <div className="text-5xl font-bold font-mono mb-1" style={{ color: "var(--danger)" }}>
                ${liqPrice.toLocaleString("en-US", { maximumFractionDigits: 2 })}
              </div>
              <div className="text-sm" style={{ color: "var(--muted)" }}>
                {liqDistance.toFixed(2)}% away from entry
              </div>
            </div>

            {/* Risk breakdown */}
            <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-3">
                {[
                  { label: "Entry Price", value: `$${parseFloat(entry).toLocaleString()}` },
                  { label: "Leverage", value: `${leverage}x`, red: leverage >= 20 },
                  { label: "Margin Required", value: `$${marginUsed.toFixed(2)}` },
                  { label: "Max Loss (isolated)", value: `-$${marginUsed.toFixed(2)}`, red: true },
                  { label: "% of Balance at Risk", value: `${liqPct.toFixed(1)}%`, red: liqPct > 20 },
                ].map(({ label, value, red }) => (
                  <div key={label} className="flex justify-between py-1 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span className="text-sm" style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold text-sm" style={{ color: red ? "var(--danger)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual price bar */}
            {entryPrice > 0 && (
              <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
                <div className="text-xs mb-2 font-medium" style={{ color: "var(--muted)" }}>PRICE DISTANCE TO LIQUIDATION</div>
                <div className="relative h-6 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                  <div className="absolute inset-0 rounded-full" style={{ width: `${Math.min(100, 100 - liqDistance)}%`, background: liqDistance < 10 ? "var(--danger)" : liqDistance < 25 ? "var(--accent)" : "var(--success)" }} />
                </div>
                <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
                  <span style={{ color: "var(--danger)" }}>Liquidated</span>
                  <span>{liqDistance.toFixed(1)}% safe zone</span>
                  <span style={{ color: "var(--success)" }}>Your entry</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Leverage comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Liquidation Price at Different Leverage Levels</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Leverage</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Liq. Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Distance</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Margin Needed</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s, i) => (
                  <tr key={s.leverage} className="border-b" style={{ background: s.leverage === leverage ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderColor: "var(--card-border)" }}>
                    <td className="px-4 py-2 font-bold" style={{ color: s.leverage >= 20 ? "var(--danger)" : s.leverage === leverage ? "var(--accent)" : "var(--foreground)" }}>
                      {s.leverage}x {s.leverage === leverage ? "◄" : ""}
                    </td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>${s.liqPrice.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: s.liqDist < 10 ? "var(--danger)" : s.liqDist < 25 ? "var(--accent)" : "var(--success)" }}>{s.liqDist.toFixed(1)}%</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${s.margin.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Liquidation Calculator — How to Find Your Exact Liquidation Price</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Liquidation is the single most important concept to understand before touching futures trading — and the one most beginners learn the hard way. I&apos;ve seen accounts go from $5,000 to zero in under 60 seconds during a volatile Bitcoin wick. Liquidation occurs when your leveraged position&apos;s unrealized losses eat through your margin (the collateral you posted), and the exchange automatically closes your position to prevent your account from going negative. With isolated margin, you lose only that trade&apos;s margin. With cross margin, the exchange can drain your entire account balance. Knowing your exact liquidation price <em>before</em> you enter a trade is not optional — it&apos;s the bare minimum of responsible futures trading.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Liquidation Price Formula</h3>
            <p>The simplified formula for isolated margin (ignoring maintenance margin for clarity) is:</p>
            <div className="rounded-lg p-4 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div>Long liquidation  = Entry Price × (1 − 1/Leverage)</div>
              <div style={{ marginTop: 4 }}>Short liquidation = Entry Price × (1 + 1/Leverage)</div>
            </div>
            <p>Real examples using a <strong style={{ color: "var(--foreground)" }}>$90,000 BTC entry with 10x leverage</strong>:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong style={{ color: "var(--foreground)" }}>Long position:</strong> $90,000 × (1 − 0.1) = $90,000 × 0.9 = <strong style={{ color: "var(--foreground)" }}>$81,000 liquidation</strong> — a 10% drop wipes your margin</li>
              <li><strong style={{ color: "var(--foreground)" }}>Short position:</strong> $90,000 × (1 + 0.1) = $90,000 × 1.1 = <strong style={{ color: "var(--foreground)" }}>$99,000 liquidation</strong> — a 10% rally wipes your margin</li>
            </ul>
            <p>In practice, exchanges add a <strong style={{ color: "var(--foreground)" }}>maintenance margin</strong> (typically 0.5%) which means your actual liquidation happens slightly before the simplified formula suggests. This is why our calculator includes a 0.5% maintenance margin adjustment — matching real exchange behavior on Binance and Bybit.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Most Common Leverage Mistakes I See</h3>
            <p>After years of trading and watching countless traders blow their accounts, the patterns are predictable. The most common mistake is <strong style={{ color: "var(--foreground)" }}>using 20–100x leverage without understanding that you&apos;re one bad wick away from zero</strong>. At 100x leverage, a 1% move against you liquidates your position. Bitcoin regularly moves 3–5% in a single hourly candle during high volatility periods. 100x on Bitcoin is not leverage — it&apos;s a lottery ticket with negative expected value.</p>
            <p>The second mistake is <strong style={{ color: "var(--foreground)" }}>not accounting for funding rates</strong>. On perpetual futures, when long positions dominate, longs pay shorts a funding rate every 8 hours (typically 0.01–0.1% per 8 hours, but can spike to 0.3%+ during mania phases). Over days or weeks, funding can silently push your position closer to liquidation even if price hasn&apos;t moved against you. The third mistake is adding margin to a losing leveraged position — the &quot;hoping it recovers&quot; trap that almost always ends in total liquidation rather than a managed loss.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Safe Leverage Guidelines</h3>
            <p>Here&apos;s how I think about leverage for different experience levels. <strong style={{ color: "var(--foreground)" }}>Beginners should use 2–3x maximum</strong> — at 2x leverage, BTC needs to drop 50% to liquidate a long, giving you enormous room for error while still providing amplified upside. <strong style={{ color: "var(--foreground)" }}>Experienced traders</strong> might use 5–10x with tight stop-losses set well above the liquidation price. <strong style={{ color: "var(--foreground)" }}>Professional traders</strong> use higher leverage but with strict risk rules: never risk more than 1–2% of total account capital on a single leveraged trade. If your account is $10,000, a single trade should risk no more than $100–$200, regardless of leverage used.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>How Exchanges Handle Liquidation</h3>
            <p>When you&apos;re approaching liquidation, most major exchanges (Binance, Bybit, OKX) don&apos;t immediately wipe your position. They first attempt <strong style={{ color: "var(--foreground)" }}>partial liquidation</strong> — closing part of your position to reduce your exposure and bring your margin ratio back above the maintenance requirement. If price moves too fast for partial liquidation to work, full liquidation occurs. The exchange&apos;s <strong style={{ color: "var(--foreground)" }}>insurance fund</strong> covers any losses that exceed your margin (preventing negative balances). If the insurance fund is insufficient, <strong style={{ color: "var(--foreground)" }}>Auto-Deleveraging (ADL)</strong> kicks in — profitable traders on the opposite side get their positions automatically reduced to cover the gap, which is why ADL ranking matters in volatile markets.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Real Example: 10x Long with $1,000 Margin</h3>
            <p>Let me walk through a complete example so this is fully concrete. You have <strong style={{ color: "var(--foreground)" }}>$1,000 margin</strong>, you enter a <strong style={{ color: "var(--foreground)" }}>10x long on BTC at $90,000</strong>, giving you a <strong style={{ color: "var(--foreground)" }}>$10,000 total position</strong>. Your liquidation price is $81,000 — exactly $9,000 (10%) below your entry. Now here&apos;s the critical risk management step: <strong style={{ color: "var(--foreground)" }}>set your stop-loss at $85,000</strong>, not at $81,000. If you wait for liquidation to close you out, you lose 100% of your $1,000 margin plus the liquidation fee. If you stop out at $85,000, you lose roughly $500 — a painful but survivable 50% loss that preserves capital to trade another day. The difference between a stop-loss at $85K and a liquidation at $81K is the difference between a rough trade and a blown account.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is liquidation in crypto trading?", a: "Liquidation occurs when your leveraged position's losses exceed your margin (collateral). The exchange automatically closes your position to prevent further losses. For example, with 10x leverage, a 10% price move against you wipes out your entire margin. Liquidation is the biggest risk in leveraged crypto trading." },
              { q: "How do I calculate my crypto liquidation price?", a: "Liquidation price for a long position = Entry Price × (1 − 1/Leverage). For a short: Entry Price × (1 + 1/Leverage). Example: Long at $90,000 with 10x leverage: Liquidation = $90,000 × (1 − 0.1) = $81,000. A 10% drop liquidates your entire position." },
              { q: "How do I avoid liquidation in crypto?", a: "Strategies to avoid liquidation: (1) Use low leverage (3-5x maximum for beginners), (2) Set stop-loss orders well above liquidation price, (3) Keep extra margin in your account, (4) Reduce position size when market is volatile, (5) Never risk more than 1-2% of total capital on a single leveraged trade." },
              { q: "What happens to my money when I get liquidated?", a: "When liquidated, the exchange closes your position at or near the liquidation price. Your margin (collateral) is used to cover losses. Most exchanges keep a small liquidation fee (typically 0.5-1%) and return any remaining margin above the maintenance margin. In full liquidation, you lose your entire position margin." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Simplified model. Verify with your exchange. Futures trading involves extreme risk of loss.</p>
      </div>
    </div>
  );
}
