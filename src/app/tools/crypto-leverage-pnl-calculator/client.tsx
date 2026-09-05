"use client";

import { useState } from "react";

type Direction = "long" | "short";

export default function LeveragePnLPage() {
  const [entry, setEntry] = useState("65000");
  const [exit, setExit] = useState("72000");
  const [leverage, setLeverage] = useState(5);
  const [margin, setMargin] = useState("1000");
  const [direction, setDirection] = useState<Direction>("long");

  const entryP = parseFloat(entry) || 0;
  const exitP = parseFloat(exit) || 0;
  const lev = leverage;
  const marginAmt = parseFloat(margin) || 0;

  // Position size = margin × leverage
  const positionSize = marginAmt * lev;
  const positionBTC = entryP > 0 ? positionSize / entryP : 0;

  // P&L calculation
  let priceDiffPct = entryP > 0 ? ((exitP - entryP) / entryP) * 100 : 0;
  if (direction === "short") priceDiffPct = -priceDiffPct;

  const pnlPct = priceDiffPct * lev;
  const pnlUsd = marginAmt * (pnlPct / 100);
  const finalMargin = marginAmt + pnlUsd;
  const roi = pnlPct;

  // Funding rate estimate (0.01% per 8h = ~0.03% per day)
  const fundingPerDay = positionSize * 0.0003;

  const leverages = [2, 3, 5, 10, 20, 50, 100];

  // Quick scenario table at current inputs
  const exitScenarios = direction === "long"
    ? [-20, -10, -5, 0, 5, 10, 20, 50].map(pct => ({ pct, exitPrice: entryP * (1 + pct / 100) }))
    : [-50, -20, -10, 0, 5, 10, 20, 30].map(pct => ({ pct, exitPrice: entryP * (1 + pct / 100) }));

  const fmt = (n: number, dec = 2) => n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>⚡ Crypto Leverage P&amp;L Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculate exact profit or loss for leveraged crypto trades. Know your P&amp;L before you enter any position. No login needed.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Trade Setup</h2>
            <div className="space-y-4">
              {/* Direction */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Direction</label>
                <div className="flex gap-2">
                  <button onClick={() => setDirection("long")} className="flex-1 py-2 rounded-lg font-medium" style={{ background: direction === "long" ? "var(--success)" : "var(--card)", color: direction === "long" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▲ Long</button>
                  <button onClick={() => setDirection("short")} className="flex-1 py-2 rounded-lg font-medium" style={{ background: direction === "short" ? "var(--danger)" : "var(--card)", color: direction === "short" ? "#fff" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▼ Short</button>
                </div>
              </div>

              {/* Entry & exit */}
              {[
                { label: "Entry Price (USD)", value: entry, set: setEntry },
                { label: "Exit Price (USD)", value: exit, set: setExit },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={value} onChange={e => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  </div>
                </div>
              ))}

              {/* Margin */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Margin / Collateral (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={margin} onChange={e => setMargin(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Leverage */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  Leverage: <span className="font-bold" style={{ color: lev >= 20 ? "var(--danger)" : "var(--accent)" }}>{lev}x</span>
                </label>
                <input type="range" min={1} max={125} value={leverage} onChange={e => setLeverage(parseInt(e.target.value))} className="w-full mb-2" style={{ accentColor: lev >= 20 ? "var(--danger)" : "var(--accent)" }} />
                <div className="flex flex-wrap gap-1">
                  {leverages.map(l => (
                    <button key={l} onClick={() => setLeverage(l)} className="text-xs px-2 py-0.5 rounded" style={{ background: lev === l ? (l >= 20 ? "var(--danger)" : "var(--accent)") : "var(--card)", color: lev === l ? (l >= 20 ? "#fff" : "#000") : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      {l}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* P&L result */}
            <div className="rounded-xl p-5 text-center" style={{ background: pnlUsd >= 0 ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)", border: `2px solid ${pnlUsd >= 0 ? "var(--success)" : "var(--danger)"}` }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>
                {direction === "long" ? "Long" : "Short"} P&amp;L at ${fmt(exitP, 0)}
              </div>
              <div className="text-5xl font-bold font-mono mb-1" style={{ color: pnlUsd >= 0 ? "var(--success)" : "var(--danger)" }}>
                {pnlUsd >= 0 ? "+" : ""}{fmt(pnlUsd)}
              </div>
              <div className="text-xl font-semibold" style={{ color: pnlUsd >= 0 ? "var(--success)" : "var(--danger)" }}>
                {roi >= 0 ? "+" : ""}{fmt(roi, 1)}% on margin
              </div>
              <div className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                Final margin: ${fmt(finalMargin)}
              </div>
            </div>

            {/* Breakdown */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Margin", value: `$${fmt(marginAmt)}` },
                  { label: "Position Size", value: `$${fmt(positionSize)}` },
                  { label: "Position (BTC)", value: `₿${positionBTC.toFixed(6)}` },
                  { label: "Price move", value: `${direction === "long" ? "" : ""}${fmt(priceDiffPct, 2)}%`, col: priceDiffPct >= 0 ? "var(--success)" : "var(--danger)" },
                  { label: "Leveraged move", value: `${pnlPct >= 0 ? "+" : ""}${fmt(pnlPct, 2)}%`, col: pnlPct >= 0 ? "var(--success)" : "var(--danger)" },
                  { label: "P&L", value: `${pnlUsd >= 0 ? "+" : ""}$${fmt(pnlUsd)}`, col: pnlUsd >= 0 ? "var(--success)" : "var(--danger)" },
                  { label: "Est. funding (daily)", value: `~$${fundingPerDay.toFixed(2)}`, col: "var(--danger)" },
                ].map(({ label, value, col }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: col || "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scenario table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              P&amp;L at Different Exit Prices — {lev}x {direction}, ${fmt(marginAmt, 0)} margin
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Exit Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Price Move</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Leveraged Move</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>P&amp;L (USD)</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Final Margin</th>
                </tr>
              </thead>
              <tbody>
                {exitScenarios.map(({ pct, exitPrice }, i) => {
                  let adjPct = direction === "long" ? pct : -pct;
                  const levPct = adjPct * lev;
                  const pnl = marginAmt * (levPct / 100);
                  const fin = marginAmt + pnl;
                  const isExit = Math.abs(exitPrice - exitP) < 1;
                  return (
                    <tr key={i} style={{ background: isExit ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2 font-mono" style={{ color: isExit ? "var(--accent)" : "var(--foreground)" }}>${fmt(exitPrice, 0)} {isExit ? "◄" : ""}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: pct === 0 ? "var(--muted)" : pct > 0 ? "var(--success)" : "var(--danger)" }}>{pct > 0 ? "+" : ""}{pct}%</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: levPct === 0 ? "var(--muted)" : levPct > 0 ? "var(--success)" : "var(--danger)" }}>{levPct > 0 ? "+" : ""}{fmt(levPct, 1)}%</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: pnl === 0 ? "var(--muted)" : pnl > 0 ? "var(--success)" : "var(--danger)" }}>{pnl >= 0 ? "+" : ""}${fmt(pnl)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: fin >= marginAmt ? "var(--success)" : "var(--danger)" }}>${fmt(Math.max(0, fin))}</td>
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Leverage P&amp;L Calculator — Understanding Leveraged Trading Returns and Risks</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Leverage is the only tool that lets you multiply returns without adding capital. It is also the fastest way to lose everything. I have seen both sides — the 5x trade that returned 200% in a week, and the 20x position that was liquidated in a single overnight candle. This calculator shows you the math before you enter the position, which is when it actually matters.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>How Leveraged P&amp;L Works</h3>
            <p>Without leverage, a 5% price move produces a 5% portfolio move. With 10x leverage, that same 5% move produces a 50% swing on your margin — profit or loss. The core formula:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              P&amp;L = (Exit Price − Entry Price) / Entry Price × Leverage × Margin<br /><br />
              Long example: Enter $90,000, Exit $94,500 (+5%), 10x leverage, $1,000 margin<br />
              P&amp;L = 5% × 10 × $1,000 = +$500 (+50% of margin)<br /><br />
              Same move, short position: P&amp;L = −$500 (−50% of margin)
            </div>
            <p>The leverage multiplier works identically in both directions. A 10x long that moves 5% in your favor returns 50% on margin. A 10x long that moves 5% against you costs 50% of margin. This symmetry is why leverage is described as a double-edged sword — and why it demands rigorous position sizing discipline before you ever open a trade.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>The Liquidation Line You Must Know</h3>
            <p>Every leveraged position has a liquidation price — the point at which the exchange forcibly closes your trade and you receive nothing back from that margin. For long positions, the formula is:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Long Liquidation Price = Entry × (1 − 1/Leverage)<br /><br />
              10x leverage: liquidated at 10% drop from entry<br />
              20x leverage: liquidated at 5% drop from entry<br />
              100x leverage: liquidated at 1% drop — one $900 BTC candle ends the position
            </div>
            <p>Bitcoin routinely moves 3–8% in a single day. At 20x leverage, a 5% adverse move is a total loss. The exchange keeps maintenance margin; you get nothing back. This is not a risk warning — it is arithmetic. Understanding your exact liquidation price before entering is non-negotiable.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Funding Rates — The Hidden Cost of Holding Leveraged Positions</h3>
            <p>Perpetual futures contracts have no expiry, but they do have funding rates — periodic payments exchanged between long and short positions every 8 hours. When funding is positive (the typical condition in bull markets), longs pay shorts. At a typical rate of 0.01% per 8 hours, the annual drag on a long position compounds to approximately 10.95%. On a $10,000 position this is $3 per day — manageable in the short term, but deeply corrosive on trades held for weeks. High positive funding rates also serve as a contrarian signal: when longs are paying heavily to maintain positions, the market is overleveraged to the upside and a correction often follows.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Responsible Leverage — What Professionals Actually Do</h3>
            <p>Most professional crypto traders I know use 2–5x leverage maximum, and only on setups with high conviction and well-defined stops. Stop losses are mandatory, always placed well above the liquidation price — typically at the 5–8% loss level on a 10x position, not at liquidation itself. Position sizing adheres to the 1–2% rule: risk only 1–2% of total account on any single leveraged trade. Isolated margin is the sensible default for most traders — it caps your maximum loss at the allocated margin, so a bad trade cannot cascade across your entire account. The most common mistake I see is averaging into a losing leveraged position hoping it will come back. This is how accounts go to zero. Leverage rewards discipline and punishes hope.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How does leverage work in crypto trading?", a: "Leverage allows you to control a larger position than your actual capital. With 10x leverage and $1,000 margin, you control a $10,000 position. A 5% price increase gives you $500 profit (50% on your $1,000 margin) rather than just $50 (5% without leverage). However, leverage amplifies losses equally — a 5% drop costs you $500, which is 50% of your margin. At 10% drop, your entire margin is gone (liquidation). Leverage multiplies both gains and losses by the leverage factor." },
              { q: "What leverage is safe for crypto trading?", a: "Safe leverage guidelines for crypto: Beginners should avoid leverage entirely until consistently profitable on spot trading. Intermediate: maximum 3-5x with strict stop losses and using only isolated margin. Experienced: up to 10x on Bitcoin (less volatile than altcoins) with tight stops set well above liquidation price. The exchanges that offer 20-100x leverage are not doing you a favor — they profit enormously from liquidation fees. The most successful long-term crypto traders use minimal leverage." },
              { q: "What is the funding rate in crypto futures?", a: "Funding rates are periodic payments exchanged between long and short positions in perpetual futures contracts every 8 hours. When funding is positive (the common condition in bull markets), longs pay shorts — meaning you pay a fee for holding a long position overnight. At a typical 0.01%/8 hour rate, holding a leveraged long for a full year costs approximately 10.95% in funding fees alone, creating a significant drag on returns. When funding turns negative, shorts pay longs — a signal the market is extremely bearish." },
              { q: "What is the difference between isolated and cross margin?", a: "Isolated margin means only the margin allocated to that specific position is at risk. If your isolated $1,000 position is liquidated, you lose $1,000 maximum regardless of your account size. Cross margin uses your entire account balance as collateral — it prevents premature liquidation but means a bad trade can wipe your entire account. For beginners, always use isolated margin. Cross margin is only appropriate when managing complex multi-position hedged strategies where different positions offset each other." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Simplified model. Fees excluded. Not financial advice.</p>
      </div>
    </div>
  );
}
