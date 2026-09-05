"use client";

import { useState } from "react";

export default function PositionSizePage() {
  const [accountSize, setAccountSize] = useState("10000");
  const [riskPct, setRiskPct] = useState("1");
  const [entryPrice, setEntryPrice] = useState("65000");
  const [stopLoss, setStopLoss] = useState("62000");
  const [takeProfit, setTakeProfit] = useState("72000");
  const [direction, setDirection] = useState<"long" | "short">("long");

  const account = parseFloat(accountSize) || 0;
  const risk = parseFloat(riskPct) || 0;
  const entry = parseFloat(entryPrice) || 0;
  const stop = parseFloat(stopLoss) || 0;
  const target = parseFloat(takeProfit) || 0;

  const maxLossUsd = account * (risk / 100);
  const stopDistance = Math.abs(entry - stop);
  const stopDistPct = entry > 0 ? (stopDistance / entry) * 100 : 0;
  const positionSize = stopDistance > 0 ? maxLossUsd / stopDistance : 0; // in BTC
  const positionUsd = positionSize * entry;
  const targetDistance = Math.abs(target - entry);
  const targetDistPct = entry > 0 ? (targetDistance / entry) * 100 : 0;
  const potentialProfit = positionSize * targetDistance;
  const riskReward = stopDistance > 0 ? targetDistance / stopDistance : 0;
  const requiredMargin1x = positionUsd; // no leverage
  const leverage = account > 0 ? positionUsd / account : 0;

  const riskLevels = [0.5, 1, 2, 3, 5].map(r => {
    const loss = account * (r / 100);
    const size = stopDistance > 0 ? loss / stopDistance : 0;
    return { riskPct: r, maxLoss: loss, btcSize: size, usdSize: size * entry };
  });

  const isGoodRR = riskReward >= 2;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🎯 Crypto Position Size Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Calculate the exact position size for any crypto trade based on your account balance and risk tolerance. This is a TradingView Pro feature — free here.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Trade Parameters</h2>
            <div className="space-y-4">
              {/* Direction */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Direction</label>
                <div className="flex gap-2">
                  <button onClick={() => setDirection("long")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "long" ? "var(--success)" : "var(--card)", color: direction === "long" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▲ Long</button>
                  <button onClick={() => setDirection("short")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "short" ? "var(--danger)" : "var(--card)", color: direction === "short" ? "#fff" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▼ Short</button>
                </div>
              </div>

              {[
                { label: "Account Balance (USD)", value: accountSize, set: setAccountSize, prefix: "$" },
                { label: "Entry Price (USD)", value: entryPrice, set: setEntryPrice, prefix: "$" },
                { label: `Stop Loss (USD) ${direction === "long" ? "↓ below entry" : "↑ above entry"}`, value: stopLoss, set: setStopLoss, prefix: "$" },
                { label: `Take Profit (USD) ${direction === "long" ? "↑ above entry" : "↓ below entry"}`, value: takeProfit, set: setTakeProfit, prefix: "$" },
              ].map(({ label, value, set, prefix }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>{prefix}</span>
                    <input type="number" value={value} onChange={e => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="any" />
                  </div>
                </div>
              ))}

              {/* Risk slider */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  Risk per trade: <span className="font-bold" style={{ color: risk > 3 ? "var(--danger)" : risk > 2 ? "var(--accent)" : "var(--success)" }}>{risk}% {risk > 3 ? "⚠️ HIGH" : risk > 2 ? "MODERATE" : "✓ SAFE"}</span>
                </label>
                <input type="range" min={0.1} max={10} step={0.1} value={riskPct} onChange={e => setRiskPct(e.target.value)} className="w-full mb-2" style={{ accentColor: risk > 3 ? "var(--danger)" : "var(--accent)" }} />
                <div className="flex gap-2">
                  {[0.5, 1, 2, 3, 5].map(r => (
                    <button key={r} onClick={() => setRiskPct(String(r))} className="text-xs px-2 py-0.5 rounded" style={{ background: parseFloat(riskPct) === r ? "var(--accent)" : "var(--card)", color: parseFloat(riskPct) === r ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      {r}%
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Position size */}
            <div className="rounded-xl p-5 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>Recommended Position Size</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>₿{positionSize.toFixed(6)}</div>
              <div className="text-xl font-semibold" style={{ color: "var(--foreground)" }}>${positionUsd.toLocaleString("en-US", { maximumFractionDigits: 0 })}</div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>Max loss: <span style={{ color: "var(--danger)" }}>${maxLossUsd.toFixed(2)}</span> ({risk}% of account)</div>
            </div>

            {/* Key stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Stop Distance", value: `${stopDistPct.toFixed(2)}% ($${stopDistance.toLocaleString()})` },
                  { label: "Target Distance", value: `${targetDistPct.toFixed(2)}% ($${targetDistance.toLocaleString()})` },
                  { label: "Potential Profit", value: `+$${potentialProfit.toLocaleString("en-US", { maximumFractionDigits: 0 })}`, green: true },
                  { label: "Risk:Reward Ratio", value: `1:${riskReward.toFixed(2)}`, good: isGoodRR },
                  { label: "Implied Leverage", value: `${leverage.toFixed(1)}x` },
                ].map(({ label, value, green, good }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: green ? "var(--success)" : good !== undefined ? (good ? "var(--success)" : "var(--danger)") : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
              {!isGoodRR && riskReward > 0 && (
                <div className="mt-3 text-xs px-3 py-2 rounded-lg" style={{ background: "rgba(248,81,73,0.1)", color: "var(--danger)", border: "1px solid rgba(248,81,73,0.3)" }}>
                  ⚠️ Risk:Reward below 1:2. Most traders only take trades with at least 1:2 R:R.
                </div>
              )}
              {isGoodRR && (
                <div className="mt-3 text-xs px-3 py-2 rounded-lg" style={{ background: "rgba(63,185,80,0.1)", color: "var(--success)", border: "1px solid rgba(63,185,80,0.3)" }}>
                  ✓ Good Risk:Reward ratio. You risk $1 to potentially make ${riskReward.toFixed(2)}.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Risk comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Position Size at Different Risk Levels (${account.toLocaleString()} account)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Risk %</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Max Loss</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Position (BTC)</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Position (USD)</th>
                </tr>
              </thead>
              <tbody>
                {riskLevels.map((r, i) => (
                  <tr key={r.riskPct} style={{ background: r.riskPct === parseFloat(riskPct) ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2 font-bold" style={{ color: r.riskPct > 3 ? "var(--danger)" : r.riskPct === parseFloat(riskPct) ? "var(--accent)" : "var(--foreground)" }}>
                      {r.riskPct}% {r.riskPct === parseFloat(riskPct) ? "◄" : ""} {r.riskPct > 3 ? "⚠️" : r.riskPct <= 1 ? "✓" : ""}
                    </td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>-${r.maxLoss.toFixed(0)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>₿{r.btcSize.toFixed(6)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${r.usdSize.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Position Size Calculator — Risk-Based Position Sizing for Bitcoin Trading</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Position sizing is the difference between surviving 20 consecutive losing trades and going bust on the 3rd one. Every professional trader knows this. Most beginners learn it the hard way — I did too, early on. The calculator above handles the math instantly. Let me explain why the numbers matter so much.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>The Position Sizing Formula</h3>
            <p>The formula has three components: how much you are willing to lose in dollars, and how far your stop loss is from your entry. Divide the first by the second and you have your correct position size.</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Risk Amount = Account Balance × Risk Percentage<br />
              Risk per Unit = Entry Price − Stop Loss Price<br />
              Position Size = Risk Amount ÷ Risk per Unit<br /><br />
              Example: $10,000 account, 1% risk, entry $90,000, stop $88,000<br />
              Risk Amount = $10,000 × 1% = $100<br />
              Risk per Unit = $90,000 − $88,000 = $2,000<br />
              Position Size = $100 ÷ $2,000 = 0.05 BTC ($4,500 position)
            </div>
            <p>Notice that the position size is 0.05 BTC — a $4,500 position — even though your account is $10,000. You are not allocating half your account because you are crazy; you are allocating it because the math says that is the position where a stop hit costs exactly 1% of your capital. This is position sizing working as designed.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>The 1% Risk Rule — Why It Exists</h3>
            <p>The 1% rule is not about lacking confidence in your trades. It is about mathematical survival across a realistic distribution of wins and losses. Consider the numbers directly:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              1% risk:  50 consecutive losses → account at ~60% ($60,500 from $100k)<br />
              2% risk:  35 consecutive losses → account at ~50%<br />
              5% risk:  14 consecutive losses → account at ~49%<br />
              10% risk:  7 consecutive losses → account at ~48%
            </div>
            <p>Losing streaks of 5–10 trades are completely normal in crypto trading given Bitcoin&apos;s volatility and the frequency of false breakouts and whipsaw price action. At 10% risk per trade, seven bad trades in a row — something that can happen in a single week — cuts your account in half. At 1% risk, the same seven losses barely move the needle. Most professional crypto traders operate at 0.5–2% risk per trade. Not because they lack conviction, but because they understand the statistics of trading over time.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Risk/Reward Ratio — The Math Behind Profitable Trading</h3>
            <p>Risk/reward ratio (R:R) determines how often you need to win to be profitable, independent of the absolute size of wins and losses. The calculation is simple:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              R:R = (Take Profit − Entry) ÷ (Entry − Stop Loss)<br /><br />
              BTC example: Entry $90,000, Stop $87,000, Target $99,000<br />
              Risk = $3,000 | Reward = $9,000 → R:R = 1:3<br /><br />
              Win rate required to break even:<br />
              1:1 R:R → need 51% wins<br />
              1:2 R:R → need 34% wins<br />
              1:3 R:R → need 25% wins
            </div>
            <p>A 1:3 R:R trade is profitable even if you are wrong 75% of the time. This is why professional traders are obsessive about minimum R:R before entering — a 1:3 setup with a 40% win rate is enormously profitable long-term. Most crypto traders who consistently lose are taking 1:1 or worse setups and wondering why a 50% win rate does not make them money.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Stop Loss Placement for Bitcoin Positions</h3>
            <p>The most effective stop losses are placed at technically significant levels — below a major support zone for longs, above a resistance level for shorts — rather than at arbitrary dollar amounts or percentages. A volatility-based approach uses Bitcoin&apos;s Average True Range (ATR) to place stops 1–2 ATR below entry, ensuring normal market noise does not trigger your stop unnecessarily. The cardinal rule I follow: the stop must be placed before entering the position, never moved further away once the trade is open, and moved to break-even once the trade is up by 1R (your initial risk amount). Moving stops to break-even eliminates the possibility of a winning trade turning into a losing one, which is one of the most psychologically damaging experiences in trading.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is position sizing in crypto trading?", a: "Position sizing determines how much capital to risk on a single trade based on your account size and risk tolerance. Proper position sizing prevents any single loss from significantly impacting your trading account. The formula: Position Size = (Account Balance × Risk Percentage) / (Entry Price - Stop Loss Price). If you risk 1% of a $10,000 account on a BTC trade with entry at $90,000 and stop at $88,000, your position size is 0.05 BTC ($4,500 position)." },
              { q: "How much of my portfolio should I risk per trade?", a: "Professional traders typically risk 0.5-2% of total capital per individual trade. At 1% risk: after 50 consecutive losing trades, your account is down to approximately $60,500 from $100,000 — enough capital to continue trading and recover. At 10% risk: just 7 consecutive losses reduce your account to $47,800. Consecutive losing streaks of 5-10 trades are normal in crypto trading due to volatility. Position sizing at 1-2% is not about lacking confidence — it is about mathematical survival." },
              { q: "What is a good risk/reward ratio for crypto trading?", a: "A minimum 1:2 risk/reward ratio means you profit $2 for every $1 risked. With this ratio, you only need to be right 34% of the time to be profitable. Professional traders often target 1:3 or better. For Bitcoin trading example: entering at $90,000 with stop at $87,000 (risk $3,000) and target at $99,000 (reward $9,000) is a 1:3 R:R trade. Our calculator automatically computes your R:R ratio based on entry, stop loss, and take profit prices." },
              { q: "What is a stop loss in crypto trading?", a: "A stop loss is a pre-set price at which your trade automatically closes to limit your loss. For example, buying BTC at $90,000 with a stop at $87,000 means maximum loss per BTC is $3,000 (3.3%). Stop losses are not optional for responsible trading — they are the mechanism that prevents a single bad trade from destroying weeks or months of gains. In leveraged trading, a stop loss must be placed well above the liquidation price to prevent automatic forced closure by the exchange." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Not financial advice. Trading crypto involves significant risk of loss.</p>
      </div>
    </div>
  );
}
