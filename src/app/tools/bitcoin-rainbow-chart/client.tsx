"use client";

import { useState, useCallback, useEffect } from "react";

const RAINBOW_BANDS = [
  { label: "Maximum Bubble Territory", color: "#FF0000", emoji: "🔴", multiplier: [25, Infinity], advice: "SELL! This is an extreme bubble. Take profits immediately." },
  { label: "Sell. Seriously, SELL!", color: "#FF4500", emoji: "🟠", multiplier: [16, 25], advice: "Strong sell signal. Consider taking significant profits." },
  { label: "FOMO Intensifies", color: "#FFA500", emoji: "🟡", multiplier: [10, 16], advice: "Market is very heated. Be cautious about buying more." },
  { label: "Is this a bubble?", color: "#FFD700", emoji: "💛", multiplier: [6, 10], advice: "Elevated valuations. Good time to consider gradual profit-taking." },
  { label: "Still Cheap", color: "#ADFF2F", emoji: "🟢", multiplier: [4, 6], advice: "Reasonable valuations. Hold or consider buying." },
  { label: "Accumulate", color: "#00CED1", emoji: "🔵", multiplier: [2.5, 4], advice: "Good buying opportunity. Accumulate for long-term." },
  { label: "BUY!", color: "#00BFFF", emoji: "💙", multiplier: [1.5, 2.5], advice: "Great buying opportunity. Strong BUY signal." },
  { label: "Basically a Fire Sale", color: "#9400D3", emoji: "🟣", multiplier: [0, 1.5], advice: "Extreme undervaluation. Maximum buying opportunity." },
];

// Bitcoin fair value approximation based on stock-to-flow / power law
// This is a simplification - real rainbow chart uses logarithmic regression
function getBitcoinFairValue(): number {
  // Based on power law model: Fair value grows with network effects
  // Approximate: using a baseline of $3,000 (2020 low) growing at ~30%/year from 2020
  const baseYear = 2020;
  const baseValue = 3000;
  const growthRate = 0.30;
  const currentYear = new Date().getFullYear() + (new Date().getMonth() / 12);
  return baseValue * Math.pow(1 + growthRate, currentYear - baseYear);
}

export default function RainbowChartPage() {
  const [btcPrice, setBtcPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchPrice = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setBtcPrice(json.bitcoin.usd);
    } catch {
      setBtcPrice(65000);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const fairValue = getBitcoinFairValue();
  const currentMultiplier = btcPrice ? btcPrice / fairValue : 0;

  const currentBand = RAINBOW_BANDS.find(band =>
    currentMultiplier >= band.multiplier[0] && currentMultiplier < band.multiplier[1]
  ) || RAINBOW_BANDS[RAINBOW_BANDS.length - 1];

  const bandIndex = RAINBOW_BANDS.indexOf(currentBand);
  const positionPct = Math.min(100, Math.max(0,
    ((8 - bandIndex - 1) / 7) * 100
  ));

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🌈 Bitcoin Rainbow Chart</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>See where Bitcoin's current price sits on the Rainbow Chart price cycle model. Updated with live prices.</p>

        {loading ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>Loading...</div>
        ) : (
          <>
            {/* Current Position */}
            <div className="rounded-xl p-6 mb-6 text-center" style={{ background: "var(--card)", border: `2px solid ${currentBand.color}` }}>
              <div className="text-4xl mb-2">{currentBand.emoji}</div>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Current BTC Position</div>
              <div className="text-3xl font-bold mb-1" style={{ color: currentBand.color }}>{currentBand.label}</div>
              <div className="text-2xl font-mono mb-3" style={{ color: "var(--foreground)" }}>${btcPrice?.toLocaleString()}</div>
              <p className="text-sm max-w-md mx-auto" style={{ color: "var(--muted)" }}>{currentBand.advice}</p>
              <div className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
                Current multiplier: <span className="font-mono font-bold" style={{ color: currentBand.color }}>{currentMultiplier.toFixed(2)}x</span> fair value
              </div>
            </div>

            {/* Rainbow bands */}
            <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
              <div className="px-4 py-3" style={{ background: "var(--card)" }}>
                <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Rainbow Chart Bands</h2>
              </div>
              {RAINBOW_BANDS.map((band, i) => {
                const fairMin = fairValue * band.multiplier[0];
                const fairMax = band.multiplier[1] === Infinity ? null : fairValue * band.multiplier[1];
                const isActive = band === currentBand;
                return (
                  <div
                    key={i}
                    className="px-4 py-3 flex items-center gap-3"
                    style={{
                      background: isActive ? `${band.color}22` : i % 2 === 0 ? "var(--background)" : "var(--card)",
                      borderLeft: isActive ? `4px solid ${band.color}` : "4px solid transparent",
                      borderBottom: "1px solid var(--card-border)",
                    }}
                  >
                    <span className="text-xl">{band.emoji}</span>
                    <div className="flex-1">
                      <div className="font-medium text-sm" style={{ color: isActive ? band.color : "var(--foreground)" }}>{band.label}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>
                        {band.multiplier[0]}x – {band.multiplier[1] === Infinity ? "∞" : `${band.multiplier[1]}x`} fair value
                        {" · "}
                        ${Math.round(fairMin).toLocaleString()} – {fairMax ? `$${Math.round(fairMax).toLocaleString()}` : "∞"}
                      </div>
                    </div>
                    {isActive && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: band.color, color: "#000" }}>YOU ARE HERE</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Visual gradient bar */}
            <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="font-semibold mb-3" style={{ color: "var(--foreground)" }}>Price Spectrum Position</h2>
              <div className="h-8 rounded-full overflow-hidden mb-2" style={{ background: "linear-gradient(to right, #9400D3, #00BFFF, #00CED1, #ADFF2F, #FFD700, #FFA500, #FF4500, #FF0000)" }} />
              <div className="relative h-4">
                <div className="absolute w-4 h-4 rounded-full border-2 border-white transform -translate-x-1/2 -translate-y-0" style={{ left: `${100 - positionPct}%`, background: currentBand.color }} />
              </div>
              <div className="flex justify-between text-xs mt-2" style={{ color: "var(--muted)" }}>
                <span>🟣 Undervalued</span>
                <span>🔴 Overvalued</span>
              </div>
            </div>
          </>
        )}

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Rainbow Chart Explained — Reading BTC Price Bands for Long-Term Perspective</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>The Rainbow Chart will not tell you where Bitcoin is going tomorrow. What it will tell you is whether today is a historically cheap, fair, or expensive time to be buying Bitcoin — and that is often more valuable. I have used this chart since 2017 as a sanity check against my own FOMO. When the orange and red bands flash, I slow down new purchases. When the blue and purple bands appear, I buy more aggressively. It is not a trading signal. It is perspective — and in this market, perspective is rare.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>What the Rainbow Chart Actually Is</h3>
            <p>The Rainbow Chart is a logarithmic regression curve fitted to Bitcoin price history since approximately 2012, with colored bands representing statistical deviations from that central regression line. The underlying model assumes Bitcoin long-term price growth follows a power law — each successive bull market cycle peaks at a lower multiple than the previous one, but at a higher absolute price. It was created by community analyst Über Holger and popularized by Blockchaincenter.net. Crucially, it is not a prediction model. It is a valuation framework that contextualizes where current price sits relative to the long-term growth trend.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The 9 Rainbow Chart Bands</h3>
            <p>From bottom to top, the nine bands represent escalating levels of valuation relative to the logarithmic baseline:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              🟣 Dark Blue/Purple: &quot;Fire sale&quot; — extreme undervaluation, historical max buy zone{"\n"}
              💙 Blue: &quot;BUY!&quot; — strong buy signal, historically rare{"\n"}
              🔵 Light Blue/Cyan: &quot;Accumulate&quot; — below fair value, good DCA entry{"\n"}
              🟢 Green: &quot;Still cheap&quot; — below to at fair value{"\n"}
              🟡 Yellow-Green: &quot;HODL&quot; — fair value territory, hold your position{"\n"}
              💛 Yellow: &quot;Is this a bubble?&quot; — above fair value, consider slowing buys{"\n"}
              🟠 Orange: &quot;FOMO intensifies&quot; — meaningfully overvalued, caution{"\n"}
              🔴 Red-Orange: &quot;Sell. Seriously, sell.&quot; — strong overvaluation signal{"\n"}
              🔴 Dark Red: &quot;Maximum Bubble Territory&quot; — historic cycle top zone
            </div>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Historical Rainbow Chart Accuracy</h3>
            <p>The chart has a genuine track record when used as a macro perspective tool rather than a short-term signal. The 2015 bottom at $150 registered in the dark blue fire sale band — arguably one of the best Bitcoin buying opportunities ever. The 2018 bottom at $3,150 hit blue-to-dark-blue territory again. The November 2021 peak at $68,789 flashed dark red maximum bubble territory — traders who heeded that signal avoided the subsequent 77% drawdown to $15,500. The 2022 bottom at $15,599 dropped back into the blue-cyan accumulation zone. At approximately $94,000 in 2026, Bitcoin sits in the green-to-yellow band range — fairly valued by historical logarithmic standards, neither a fire sale nor a bubble.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>How to Use the Rainbow Chart</h3>
            <p>The Rainbow Chart is a long-term perspective tool only — it is essentially useless for short-term trading and was never designed for that purpose. The practical approach: in red and dark red zones, consider taking partial profits and avoid deploying new capital aggressively. In blue and purple zones, these are historically optimal accumulation periods worth dollar-cost averaging heavily. In the green middle bands, steady DCA with no need to dramatically change strategy. The chart should never be your only signal. Combine it with on-chain data (MVRV ratio, SOPR, exchange flows), market cycle indicators (Pi Cycle Top, NUPL), and your own assessment of macro conditions.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is the Bitcoin Rainbow Chart?", a: "The Bitcoin Rainbow Chart is a long-term price visualization that overlays colored bands on Bitcoin price history using a logarithmic regression model. The 9 color bands range from dark blue (\"Fire sale\" — extreme undervaluation) at the bottom to dark red (\"Maximum Bubble Territory\") at the top. It was created by community analysts and popularized by Blockchaincenter.net. The chart helps contextualize whether Bitcoin is historically cheap, fairly valued, or expensive relative to its long-term growth trend." },
              { q: "What does the Bitcoin Rainbow Chart predict?", a: "The Rainbow Chart does not predict specific prices — it shows where Bitcoin current price sits relative to its historical logarithmic growth trend. When BTC is in the blue and green bands, it has historically been a buying opportunity that rewarded patient investors. When in the red bands, it has historically been near cycle tops. The chart is a perspective tool, not a trading signal. It is most useful for answering 'is this a good long-term entry point?' rather than 'will Bitcoin go up next week?'" },
              { q: "Who created the Bitcoin Rainbow Chart?", a: "The Bitcoin Rainbow Chart was created by Über Holger and popularized by Blockchaincenter.net. It uses a logarithmic regression model fitted to Bitcoin price history since approximately 2012. The model assumes Bitcoin long-term growth follows a power law, with each successive bull market cycle peaking at a lower multiple than the previous one as the market matures and base price grows. The chart has been updated and refined by the community since its creation." },
              { q: "What Bitcoin price is the Rainbow Chart showing right now?", a: "The Rainbow Chart bands shift upward over time as the logarithmic regression line rises with Bitcoin price history. At approximately $94,000, Bitcoin currently sits in the green-to-yellow band range (\"Still cheap\" to \"HODL\" territory) based on historical logarithmic trend analysis. This suggests Bitcoin is neither in bubble territory nor at fire-sale levels by this model. Use our live tool above for the current band with today's updated Bitcoin price." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Simplified model. Not financial advice. Past performance ≠ future results.</p>
      </div>
    </div>
  );
}
