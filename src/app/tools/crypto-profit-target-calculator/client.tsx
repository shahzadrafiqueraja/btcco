"use client";

import { useState } from "react";

type GoalMode = "dollar" | "percent" | "multiplier";

const QUICK_TARGETS = [
  { label: "2x", multiplier: 2 },
  { label: "3x", multiplier: 3 },
  { label: "5x", multiplier: 5 },
  { label: "10x", multiplier: 10 },
  { label: "50x", multiplier: 50 },
  { label: "100x", multiplier: 100 },
];

export default function ProfitTargetPage() {
  const [invested, setInvested] = useState("5000");
  const [entryPrice, setEntryPrice] = useState("65000");
  const [currentPrice, setCurrentPrice] = useState("94000");
  const [goalMode, setGoalMode] = useState<GoalMode>("dollar");
  const [dollarGoal, setDollarGoal] = useState("10000");
  const [percentGoal, setPercentGoal] = useState("100");
  const [multiplierGoal, setMultiplierGoal] = useState("3");

  const inv = parseFloat(invested) || 0;
  const entry = parseFloat(entryPrice) || 0;
  const curPrice = parseFloat(currentPrice) || 0;

  const btcOwned = entry > 0 ? inv / entry : 0;
  const currentValue = btcOwned * curPrice;
  const currentPnL = currentValue - inv;
  const currentPnLPct = inv > 0 ? (currentPnL / inv) * 100 : 0;

  // Calculate target price based on goal mode
  let targetProfit = 0;
  let targetValue = 0;
  let targetPrice = 0;

  if (goalMode === "dollar") {
    targetProfit = parseFloat(dollarGoal) || 0;
    targetValue = inv + targetProfit;
    targetPrice = btcOwned > 0 ? targetValue / btcOwned : 0;
  } else if (goalMode === "percent") {
    const pct = parseFloat(percentGoal) || 0;
    targetProfit = inv * (pct / 100);
    targetValue = inv + targetProfit;
    targetPrice = btcOwned > 0 ? targetValue / btcOwned : 0;
  } else {
    const mult = parseFloat(multiplierGoal) || 0;
    targetValue = inv * mult;
    targetProfit = targetValue - inv;
    targetPrice = btcOwned > 0 ? targetValue / btcOwned : 0;
  }

  const movePctFromEntry = entry > 0 ? ((targetPrice - entry) / entry) * 100 : 0;
  const movePctFromCurrent = curPrice > 0 ? ((targetPrice - curPrice) / curPrice) * 100 : 0;

  const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  const MILESTONE_ROWS = [
    { label: "+25% profit", pct: 25 },
    { label: "+50% profit", pct: 50 },
    { label: "+100% (2x)", pct: 100 },
    { label: "+200% (3x)", pct: 200 },
    { label: "+400% (5x)", pct: 400 },
    { label: "+900% (10x)", pct: 900 },
    { label: "+4,900% (50x)", pct: 4900 },
    { label: "+9,900% (100x)", pct: 9900 },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💰 Crypto Profit Target Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          What price does Bitcoin need to reach to hit your profit goal? Enter your investment, choose your target — get the exact BTC price needed. Free reverse profit calculator.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Position</h2>
            <div className="space-y-4">
              {[
                { label: "Amount Invested ($)", value: invested, set: setInvested },
                { label: "Entry Price — what you paid for BTC ($)", value: entryPrice, set: setEntryPrice },
                { label: "Current BTC Price ($)", value: currentPrice, set: setCurrentPrice },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={value} onChange={e => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  </div>
                </div>
              ))}

              {/* Current status */}
              {btcOwned > 0 && (
                <div className="rounded-lg p-3 text-sm" style={{ background: currentPnL >= 0 ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)", border: `1px solid ${currentPnL >= 0 ? "var(--success)" : "var(--danger)"}` }}>
                  <div className="flex justify-between mb-1">
                    <span style={{ color: "var(--muted)" }}>BTC owned:</span>
                    <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>₿{btcOwned.toFixed(8)}</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span style={{ color: "var(--muted)" }}>Current value:</span>
                    <span className="font-mono font-bold" style={{ color: "var(--foreground)" }}>${fmt(currentValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--muted)" }}>Current P&L:</span>
                    <span className="font-mono font-bold" style={{ color: currentPnL >= 0 ? "var(--success)" : "var(--danger)" }}>{currentPnL >= 0 ? "+" : ""}${fmt(currentPnL)} ({currentPnLPct >= 0 ? "+" : ""}{currentPnLPct.toFixed(1)}%)</span>
                  </div>
                </div>
              )}

              {/* Goal mode */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Profit Goal Type</label>
                <div className="flex gap-2 mb-3">
                  {(["dollar", "percent", "multiplier"] as GoalMode[]).map(m => (
                    <button key={m} onClick={() => setGoalMode(m)} className="flex-1 py-2 rounded-lg text-xs capitalize" style={{ background: goalMode === m ? "var(--accent)" : "var(--card)", color: goalMode === m ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {m === "dollar" ? "$ Amount" : m === "percent" ? "% ROI" : "X Multiplier"}
                    </button>
                  ))}
                </div>

                {goalMode === "dollar" && (
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={dollarGoal} onChange={e => setDollarGoal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} placeholder="Target profit in USD" />
                  </div>
                )}
                {goalMode === "percent" && (
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <input type="number" value={percentGoal} onChange={e => setPercentGoal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} placeholder="Target ROI %" />
                    <span style={{ color: "var(--accent)" }}>%</span>
                  </div>
                )}
                {goalMode === "multiplier" && (
                  <div>
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2 mb-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                      <input type="number" value={multiplierGoal} onChange={e => setMultiplierGoal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} placeholder="e.g. 3" />
                      <span style={{ color: "var(--accent)" }}>x</span>
                    </div>
                    <div className="flex gap-2">
                      {QUICK_TARGETS.map(t => (
                        <button key={t.label} onClick={() => setMultiplierGoal(String(t.multiplier))} className="text-xs px-2 py-1 rounded" style={{ background: parseFloat(multiplierGoal) === t.multiplier ? "var(--accent)" : "var(--card)", color: parseFloat(multiplierGoal) === t.multiplier ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="space-y-4">
            {/* Main answer */}
            <div className="rounded-xl p-5 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>BTC price needed for your goal</div>
              <div className="text-5xl font-bold font-mono" style={{ color: "var(--accent)" }}>
                ${targetPrice > 0 ? fmt(targetPrice) : "—"}
              </div>
              <div className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                {movePctFromCurrent > 0 ? "📈" : "📉"} {Math.abs(movePctFromCurrent).toFixed(1)}% {movePctFromCurrent > 0 ? "above" : "below"} current price
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Target portfolio value", value: `$${fmt(targetValue)}` },
                  { label: "Target profit", value: `+$${fmt(targetProfit)}`, green: true },
                  { label: "ROI", value: `${(targetProfit / inv * 100).toFixed(1)}%`, green: true },
                  { label: "BTC move from entry", value: `${movePctFromEntry > 0 ? "+" : ""}${movePctFromEntry.toFixed(1)}%`, col: "var(--foreground)" },
                  { label: "BTC move from current", value: `${movePctFromCurrent > 0 ? "+" : ""}${movePctFromCurrent.toFixed(1)}%`, col: movePctFromCurrent > 0 ? "var(--success)" : "var(--danger)" },
                ].map(({ label, value, green, col }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-bold" style={{ color: col || (green ? "var(--success)" : "var(--foreground)") }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Milestone table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>All Profit Milestones — ${fmt(inv)} invested @ ${fmt(entry, 0)} entry</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Goal</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Price Needed</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Portfolio Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Profit</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>From Current</th>
                </tr>
              </thead>
              <tbody>
                {MILESTONE_ROWS.map((m, i) => {
                  const val = inv * (1 + m.pct / 100);
                  const priceNeeded = btcOwned > 0 ? val / btcOwned : 0;
                  const profit = val - inv;
                  const fromCurrent = curPrice > 0 ? ((priceNeeded - curPrice) / curPrice) * 100 : 0;
                  const alreadyReached = curPrice >= priceNeeded;
                  return (
                    <tr key={m.label} style={{ background: alreadyReached ? "rgba(63,185,80,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2 font-medium" style={{ color: alreadyReached ? "var(--success)" : "var(--foreground)" }}>{alreadyReached ? "✅ " : ""}{m.label}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${fmt(priceNeeded)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${fmt(val)}</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--success)" }}>+${fmt(profit)}</td>
                      <td className="px-4 py-2 text-right font-mono text-xs" style={{ color: alreadyReached ? "var(--success)" : fromCurrent > 0 ? "var(--muted)" : "var(--danger)" }}>
                        {alreadyReached ? "Done! 🎉" : `+${fmt(fromCurrent, 0)}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Profit Target Calculator — What Price Do You Need to Hit Your Goal?</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Most traders know what they bought. Far fewer know exactly what price they need to see to achieve their actual financial goal — whether that is paying off a mortgage, funding a year off, or reaching financial independence. This reverse calculator solves that problem by working backwards from your desired outcome to the precise Bitcoin price required.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The Reverse Profit Calculation</h3>
            <p>Standard profit calculators work forward: enter your entry price and target price, get your profit. This tool works backwards — enter your profit goal, and get the required Bitcoin price. The math is straightforward but surprisingly few traders do it before entering a position.</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div className="mb-1">BTC owned = Amount invested ÷ Entry price</div>
              <div className="mb-1">Target price = (Investment + Profit goal) ÷ BTC owned</div>
              <div className="mb-2">─────────────────────────────────────────</div>
              <div className="mb-1">Example: $5,000 invested at $94,000/BTC</div>
              <div className="mb-1">BTC owned = $5,000 ÷ $94,000 = 0.05319 BTC</div>
              <div className="mb-1">Goal: $20,000 profit</div>
              <div>Target price = ($5,000 + $20,000) ÷ 0.05319 = $469,925</div>
            </div>
            <p>That worked example reveals something important: a $20,000 profit goal from a $5,000 investment at $94,000 requires Bitcoin to reach nearly $470,000 — approximately a 5x from current levels. Knowing this before you enter the position means you can honestly evaluate whether that outcome is plausible in your time horizon, rather than discovering it only after the investment has already been made.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Setting Realistic Profit Targets</h3>
            <p>The most common mistake traders make with profit targets is picking arbitrary round numbers — &quot;I will sell at $200K&quot; or &quot;I am holding for $1 million&quot; — without connecting those numbers to a real financial outcome or a position-sized calculation. A better approach anchors your target to a specific life goal. Instead of &quot;I will sell at $200K BTC,&quot; calculate: &quot;I need $45,000 to pay off my car loan. How much BTC do I need to own, and at what price does that become achievable?&quot; The calculator above does exactly this math. Suddenly the target is specific, meaningful, and tied to a concrete decision — making it far more likely you will actually execute the sale when the time comes, rather than holding out of habit or greed.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>DCA Out Strategy — How to Actually Take Profits</h3>
            <p>Identifying a profit target price is only half the challenge. The other half is executing the sale without either selling too early and missing additional upside, or holding through a reversal and giving back the gains. Selling everything at once is psychologically almost impossible to time correctly — you will either sell too early and feel regret as price climbs further, or hold too long waiting for the perfect top. The solution is DCA out: selling predetermined percentages of your holdings at incremental price levels. For example, sell 10% of your Bitcoin every time the price increases 20% above your target level. If your target is $200,000 and BTC reaches $220,000, sell 10%. At $264,000, sell another 10%. This structure guarantees you sell some near the top without requiring perfect timing. DCA sellers in 2021 who began taking profits at $50,000 and continued incrementally through $65,000 captured most of the peak range — far better than those who held for $100,000 and sold in the $20,000-$30,000 bear market range. The regret-minimizing version: sell enough to fully secure your specific financial goal at the target price, and let the rest run as a &quot;moonbag.&quot;</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Tax-Efficient Profit Taking</h3>
            <p>When and how you sell matters as much as the price you sell at. In most jurisdictions, Bitcoin held for over 12 months qualifies for long-term capital gains treatment — typically 15-20% in the US versus 37%+ for short-term gains. This single decision — holding until the 12-month mark — can save tens of thousands of dollars on a large profitable position. Beyond the holding period, selling in a low-income year drops you into a lower tax bracket, potentially saving another 10-15%. For very large Bitcoin positions, two strategies significantly reduce tax burden: donating appreciated BTC directly to a registered charity lets you deduct the full fair market value without paying capital gains tax — effectively getting a tax deduction on the unrealized gain. In some jurisdictions, gifting BTC to a lower-income spouse or family member allows the gain to be recognized at their lower rate. Always consult a crypto-specialized tax professional before large sales — the tax optimization on a $500,000 Bitcoin sale is worth far more than a few hours of professional fees.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How do I set a profit target for Bitcoin?", a: "The most effective profit targets are anchored to real financial goals, not arbitrary round numbers. Instead of \"I will sell at $200,000 BTC,\" calculate: \"I need $50,000 profit to eliminate my car loan.\" Then use this calculator to find the exact BTC price required given your holdings. This gives you a concrete, meaningful target. Layered targets work well: sell 25% of holdings at each target to secure partial profits while maintaining exposure to further upside." },
              { q: "When should I take profit on Bitcoin?", a: "Popular profit-taking signals used by experienced Bitcoin traders: (1) Bitcoin Rainbow Chart enters the red \"Maximum Bubble Territory\" band. (2) Bitcoin Fear & Greed Index reads above 80 for 2+ consecutive weeks. (3) Mainstream media is running \"Bitcoin to $500K\" headlines (historically a late-cycle signal). (4) Your predetermined profit target price is reached. (5) The investment has reached a life-changing amount for you personally. The best profit-taking strategy is one you decided before the euphoria — not during it." },
              { q: "What is dollar-cost averaging out (DCA out)?", a: "DCA out means systematically selling portions of your Bitcoin at regular price intervals rather than trying to sell everything at the peak. Example: sell 10% of holdings every time BTC rises 20% above your target price. This guarantees you sell some near the top without requiring perfect timing. DCA sellers in 2021 who began selling at $50,000 and sold incrementally up to $68,000 captured most of the ATH range — far better than those who held for $100,000 and sold in the $20,000 bear market." },
              { q: "How much profit is realistic from Bitcoin?", a: "Bitcoin cycle returns have historically followed a diminishing pattern: 2011-2013 cycle: ~10,000% gain. 2015-2017 cycle: ~12,000% gain. 2018-2021 cycle: ~2,200% gain. 2022-2024 cycle: ~450% gain. Returns are decreasing as Bitcoin's market cap grows (larger market = harder to move proportionally). A realistic expectation from current $94,000 levels in the next cycle: 100-400% gain to a potential range of $188,000-$470,000 per BTC. These are plausible scenarios, not guarantees." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Not financial advice. Crypto markets are highly volatile.</p>
      </div>
    </div>
  );
}
