"use client";

import { useState } from "react";

// US CPI data — annual average (approximate)
const CPI_DATA: Record<number, number> = {
  2010: 218.1, 2011: 224.9, 2012: 229.6, 2013: 233.0, 2014: 236.7,
  2015: 237.0, 2016: 240.0, 2017: 245.1, 2018: 251.1, 2019: 255.7,
  2020: 258.8, 2021: 270.9, 2022: 292.7, 2023: 304.7, 2024: 313.5, 2025: 320.0,
};

// BTC approximate year-start prices
const BTC_PRICES: Record<number, number> = {
  2010: 0.07, 2011: 0.30, 2012: 5.27, 2013: 13.50, 2014: 732,
  2015: 314, 2016: 434, 2017: 998, 2018: 13800, 2019: 3500,
  2020: 7200, 2021: 29000, 2022: 46000, 2023: 16500, 2024: 42000, 2025: 94000,
};

const YEARS = Object.keys(CPI_DATA).map(Number);

export default function InflationCalculatorPage() {
  const [amount, setAmount] = useState("1000");
  const [startYear, setStartYear] = useState(2015);
  const [currentBTC] = useState(94000);

  const usd = parseFloat(amount) || 0;
  const cpiStart = CPI_DATA[startYear] || 237;
  const cpiNow = CPI_DATA[2025] || 320;
  const btcStart = BTC_PRICES[startYear] || 1;

  // What $X in startYear is worth today (USD purchasing power)
  const usdPurchasingPowerNow = usd * (cpiNow / cpiStart);
  const usdInflationLoss = usdPurchasingPowerNow - usd;
  const inflationPct = ((cpiNow - cpiStart) / cpiStart) * 100;
  const totalInflationYears = 2025 - startYear;
  const annualInflation = Math.pow(cpiNow / cpiStart, 1 / totalInflationYears) - 1;

  // What $X in startYear buys today in BTC terms
  const btcBought = usd / btcStart;
  const btcValueNow = btcBought * currentBTC;
  const btcGain = btcValueNow - usd;
  const btcGainPct = ((btcValueNow - usd) / usd) * 100;

  // BTC vs USD purchasing power ratio
  const btcRealReturn = btcValueNow / usdPurchasingPowerNow;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📉 Bitcoin vs Inflation Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Compare Bitcoin's purchasing power against US Dollar inflation (CPI). See exactly how much buying power the dollar has lost vs how BTC has performed.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Scenario</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Amount (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[100, 1000, 10000, 100000].map(v => (
                    <button key={v} onClick={() => setAmount(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: usd === v ? "var(--accent)" : "var(--card)", color: usd === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Year you held it</label>
                <div className="flex flex-wrap gap-2">
                  {YEARS.filter(y => y < 2025).map(y => (
                    <button key={y} onClick={() => setStartYear(y)} className="px-3 py-1 rounded-lg text-sm" style={{ background: startYear === y ? "var(--accent)" : "var(--card)", color: startYear === y ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary info */}
              <div className="rounded-lg p-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <div className="text-xs space-y-1" style={{ color: "var(--muted)" }}>
                  <div className="flex justify-between">
                    <span>CPI in {startYear}:</span>
                    <span style={{ color: "var(--foreground)" }}>{cpiStart.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CPI in 2025:</span>
                    <span style={{ color: "var(--foreground)" }}>{cpiNow.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>BTC in {startYear}:</span>
                    <span style={{ color: "var(--accent)" }}>${btcStart < 1 ? btcStart.toFixed(4) : btcStart.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>BTC in 2025:</span>
                    <span style={{ color: "var(--accent)" }}>${currentBTC.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* USD inflation loss */}
            <div className="rounded-xl p-5" style={{ background: "rgba(248,81,73,0.08)", border: "1px solid rgba(248,81,73,0.4)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>💸 If held as USD cash</div>
              <div className="text-3xl font-bold font-mono" style={{ color: "var(--foreground)" }}>${usd.toLocaleString()}</div>
              <div className="text-sm mt-1" style={{ color: "var(--danger)" }}>
                Buys only ${usdPurchasingPowerNow.toFixed(0)} worth of goods in {startYear} terms
              </div>
              <div className="text-sm font-bold mt-1" style={{ color: "var(--danger)" }}>
                Lost {inflationPct.toFixed(1)}% purchasing power
              </div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
                Avg inflation: {(annualInflation * 100).toFixed(2)}%/year over {totalInflationYears} years
              </div>
            </div>

            {/* BTC gain */}
            <div className="rounded-xl p-5" style={{ background: "rgba(63,185,80,0.08)", border: "1px solid rgba(63,185,80,0.4)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>₿ If bought Bitcoin instead</div>
              <div className="text-3xl font-bold font-mono" style={{ color: "var(--success)" }}>${btcValueNow.toLocaleString("en-US", { maximumFractionDigits: 0 })}</div>
              <div className="text-sm mt-1" style={{ color: "var(--success)" }}>+{btcGainPct.toLocaleString("en-US", { maximumFractionDigits: 0 })}% gain</div>
              <div className="text-sm font-bold mt-1" style={{ color: "var(--success)" }}>+${btcGain.toLocaleString("en-US", { maximumFractionDigits: 0 })} profit</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
                Owns ₿{btcBought.toFixed(8)} Bitcoin
              </div>
            </div>

            {/* Ratio */}
            <div className="rounded-xl p-4 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Bitcoin outperformed inflation by</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>{btcRealReturn.toFixed(0)}x</div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>
                In real terms: BTC returned ${btcValueNow.toLocaleString("en-US", { maximumFractionDigits: 0 })} vs USD&apos;s ${usdPurchasingPowerNow.toFixed(0)} purchasing power
              </div>
            </div>
          </div>
        </div>

        {/* Year comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Bitcoin vs USD Inflation — ${usd.toLocaleString()} across all years</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Year</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>USD Inflation</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>USD Value Lost</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Value Now</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC vs USD</th>
                </tr>
              </thead>
              <tbody>
                {YEARS.filter(y => y < 2025).map((y, i) => {
                  const cpiY = CPI_DATA[y] || 237;
                  const inf = ((cpiNow - cpiY) / cpiY) * 100;
                  const usdLost = usd * (inf / 100);
                  const btcY = BTC_PRICES[y] || 1;
                  const btcBoughtY = usd / btcY;
                  const btcValY = btcBoughtY * currentBTC;
                  const ratio = btcValY / (usd + usdLost);
                  return (
                    <tr key={y} style={{ background: y === startYear ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2 font-medium" style={{ color: y === startYear ? "var(--accent)" : "var(--foreground)" }}>{y} {y === startYear ? "◄" : ""}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>-{inf.toFixed(1)}%</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>-${usdLost.toFixed(0)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>${btcValY.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--accent)" }}>{ratio.toFixed(0)}x</td>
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin vs Inflation Calculator — How BTC Has Protected Purchasing Power</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Since 2009, the US dollar has lost about 37% of its purchasing power to cumulative inflation. Bitcoin has returned millions of percent over the same period. The comparison is almost unfair — but understanding it changes how you think about money, savings, and what &quot;safe&quot; actually means. Cash held in a savings account earning 1-2% while inflation runs at 4-8% is not safe. It is a guaranteed slow loss.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Bitcoin Inflation Rate vs Fiat Inflation</h3>
            <p>Bitcoin has its own monetary inflation rate — the rate at which new coins enter circulation. After the April 2024 halving, this rate dropped dramatically:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Bitcoin inflation rate calculation (post-2024 halving):{"\n"}
              3.125 BTC/block × 144 blocks/day × 365 days = 164,250 BTC/year{"\n"}
              164,250 ÷ ~19,850,000 circulating supply = 0.83%/year{"\n"}
              {"\n"}
              After 2028 halving: ~0.41%/year{"\n"}
              After 2032 halving: ~0.20%/year{"\n"}
              {"\n"}
              US CPI inflation 2020–2024: averaged 4.5%/year (peaked 9.1% in June 2022){"\n"}
              European inflation peak 2022: 10.6%{"\n"}
              Argentina 2023: 211% annual inflation
            </div>
            <p>Bitcoin current monetary inflation of 0.83%/year is already lower than gold (approximately 1.5–2%/year from new mining), the Fed target of 2%, and dramatically lower than actual realized CPI inflation of recent years. And it will only decrease from here, asymptotically approaching zero by 2140.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>$10,000 in 2015 — Bitcoin vs USD</h3>
            <p>The numbers tell a stark story. $10,000 held as US dollars from 2015 to 2026 has approximately $8,600 in purchasing power today — a 14% real loss from inflation. $10,000 invested in Bitcoin in January 2015 at approximately $250/BTC would have purchased 40 BTC. Those 40 BTC are worth approximately $3,760,000 at $94,000/BTC today — a 37,500% gain. The same $10,000 starting point: 14% less purchasing power in dollars, or 376x more in Bitcoin. This comparison is extraordinary and partially unreplicable — timing matters enormously. Someone who bought Bitcoin in 2021 at $65,000 has had a very different experience than someone who bought in 2015 at $250. But over any 4-year rolling window in Bitcoin history, holders have profited versus holding cash.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Why Bitcoin Is Called &quot;Digital Gold&quot;</h3>
            <p>Gold has maintained purchasing power across centuries — a Roman soldier&apos;s daily wage in gold still buys roughly the same goods today. Gold&apos;s monetary inflation rate is approximately 1.5–2%/year (global gold mining adds roughly 3,200–3,500 tons annually to the 190,000-ton above-ground supply). This consistency is why gold has been a store of value for 5,000 years. Bitcoin makes a stronger version of gold&apos;s promise: not just a low and stable inflation rate, but a provably declining one terminating at zero, enforced by mathematics rather than the physical difficulty of mining. Bitcoin versus gold: lower current inflation rate AND an inviolable hard cap. The risk difference is that gold has a 2,500-year track record as monetary store of value; Bitcoin has 16 years. Risk-adjusted, most portfolios benefit from holding both.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The Limits of Bitcoin as an Inflation Hedge</h3>
            <p>Honest analysis requires acknowledging where Bitcoin falls short as an inflation hedge. Short-term volatility is severe: Bitcoin dropped 77% in 2022 while CPI inflation was running at 8-9% — the worst of both worlds for anyone who needed to sell. Bitcoin is not a reliable 12-month inflation hedge and should never be treated as one. It is a 4+ year inflation hedge based on all historical holding periods. It requires the psychological ability to hold through drawdowns that would wipe out most traditional investors. It is unsuitable for emergency funds, short-term savings goals, or any capital you might need within 1-2 years. Within those constraints — as a long-term store of value for capital you can genuinely leave untouched — the historical record is unmatched.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Does Bitcoin protect against inflation?", a: "Bitcoin has historically outperformed inflation by an enormous margin — US CPI inflation since 2010 is approximately 40% cumulative while Bitcoin has returned millions of percent. However, Bitcoin is extremely volatile and has lost 70–90% of its value in short-term bear markets. It is an unreliable inflation hedge for those who might need to sell within 1–3 years. For investors who can hold for 4+ years through bear markets, Bitcoin has proven to be the most effective inflation-beating asset in modern financial history." },
              { q: "What is Bitcoin inflation rate?", a: "Bitcoin monetary inflation rate after the 2024 halving is approximately 0.83% per year (3.125 BTC/block × 144 blocks/day × 365 days = 164,250 BTC/year ÷ ~19.85M circulating supply). After the 2028 halving it will drop to ~0.41%/year. After 2032: ~0.20%. This compares favorably to USD inflation typically running 2–8%/year and far better than many emerging market currencies. Bitcoin supply inflation rate approaches zero asymptotically toward 2140." },
              { q: "Why does Bitcoin have a fixed supply?", a: "Bitcoin 21 million coin limit is hardcoded into the protocol by Satoshi Nakamoto as a direct response to central bank money printing and fractional reserve banking. The fixed supply creates true digital scarcity — unlike fiat currencies, no government, institution, or individual can create more Bitcoin. This is the foundation of Bitcoin monetary policy: predictable, transparent, verifiable, and mathematically enforced. To change the 21M cap would require a coordinated hard fork that virtually every Bitcoin participant would reject." },
              { q: "How much has $1 in 2009 USD lost to inflation by 2026?", a: "Due to cumulative US dollar inflation, $1 in 2009 has the purchasing power of approximately $0.63 today — a 37% loss over 17 years. This represents the hidden tax of fiat currency inflation that erodes savings. During the same period, any Bitcoin purchased at 2009–2010 prices (under $0.01/BTC) appreciated to $94,000+, an astronomical difference. The comparison illustrates why Bitcoiners argue that holding savings in cash equivalents is not 'safe' — it is a guaranteed slow loss to inflation." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ CPI data approximate. Not financial advice.</p>
      </div>
    </div>
  );
}
