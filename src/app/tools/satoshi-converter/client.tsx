"use client";

import { useState, useEffect, useCallback } from "react";
import { SATS_PER_BTC, FIAT_CURRENCIES } from "@/lib/crypto";

export default function SatoshiConverterPage() {
  const [sats, setSats] = useState<string>("100000");
  const [btc, setBtc] = useState<string>("0.001");
  const [usd, setUsd] = useState<string>("");
  const [prices, setPrices] = useState<Record<string, number>>({ usd: 65000, pkr: 18200000, inr: 5400000, eur: 60000 });
  const [loading, setLoading] = useState(false);

  const fetchPrices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,pkr,inr,eur,gbp,aed");
      const json = await res.json();
      setPrices(json.bitcoin);
    } catch { /* fallback */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPrices();
  }, [fetchPrices]);

  // Update all from sats
  const handleSatsChange = (val: string) => {
    setSats(val);
    const s = parseFloat(val) || 0;
    const b = s / SATS_PER_BTC;
    setBtc(b.toFixed(10).replace(/\.?0+$/, "") || "0");
    setUsd((b * (prices.usd || 65000)).toFixed(2));
  };

  const handleBtcChange = (val: string) => {
    setBtc(val);
    const b = parseFloat(val) || 0;
    setSats(Math.round(b * SATS_PER_BTC).toString());
    setUsd((b * (prices.usd || 65000)).toFixed(2));
  };

  const handleUsdChange = (val: string) => {
    setUsd(val);
    const u = parseFloat(val) || 0;
    const b = u / (prices.usd || 65000);
    setBtc(b.toFixed(10).replace(/\.?0+$/, "") || "0");
    setSats(Math.round(b * SATS_PER_BTC).toString());
  };

  const quickSats = [1, 100, 1000, 10000, 100000, 1000000, SATS_PER_BTC];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>₿ Satoshi Converter</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Convert Satoshi to Bitcoin (BTC) and fiat currencies in real-time. 1 BTC = 100,000,000 Satoshis.</p>

        {/* Key fact */}
        <div className="rounded-xl p-4 mb-6 flex items-center gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
          <span className="text-3xl">₿</span>
          <div>
            <div className="font-bold" style={{ color: "var(--accent)" }}>1 Bitcoin = 100,000,000 Satoshis</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>1 Satoshi = 0.00000001 BTC (10⁻⁸ BTC)</div>
          </div>
        </div>

        {/* Converter inputs */}
        <div className="rounded-xl p-6 mb-6 space-y-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          {[
            { label: "Satoshi (sat)", value: sats, onChange: handleSatsChange, prefix: "sat" },
            { label: "Bitcoin (BTC)", value: btc, onChange: handleBtcChange, prefix: "₿" },
            { label: "US Dollar (USD)", value: usd, onChange: handleUsdChange, prefix: "$" },
          ].map(({ label, value, onChange, prefix }) => (
            <div key={label}>
              <label className="block text-sm mb-1 font-medium" style={{ color: "var(--muted)" }}>{label}</label>
              <div className="flex items-center gap-3 rounded-lg px-4 py-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span className="font-bold" style={{ color: "var(--accent)" }}>{prefix}</span>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="flex-1 bg-transparent outline-none font-mono text-lg"
                  style={{ color: "var(--foreground)" }}
                  step="any"
                />
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs" style={{ color: "var(--muted)" }}>
              {loading ? "Updating prices..." : `1 BTC ≈ $${prices.usd?.toLocaleString()}`}
            </span>
            <button onClick={fetchPrices} className="text-xs px-3 py-1 rounded-lg" style={{ background: "var(--accent)", color: "#000" }}>🔄 Refresh</button>
          </div>
        </div>

        {/* Quick convert buttons */}
        <div className="mb-6">
          <h3 className="text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>Quick Convert (Satoshi):</h3>
          <div className="flex flex-wrap gap-2">
            {quickSats.map((s) => (
              <button key={s} onClick={() => handleSatsChange(String(s))} className="px-3 py-1 rounded-lg text-xs font-mono transition-all" style={{ background: "var(--card)", color: "var(--foreground)", border: "1px solid var(--card-border)" }}>
                {s.toLocaleString()} sat{s === SATS_PER_BTC ? " (1 BTC)" : ""}
              </button>
            ))}
          </div>
        </div>

        {/* Multi-currency table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              {sats ? Number(sats).toLocaleString() : "0"} Satoshi in Other Currencies
            </h2>
          </div>
          {[
            { code: "usd", symbol: "$", name: "US Dollar" },
            { code: "pkr", symbol: "₨", name: "Pakistani Rupee" },
            { code: "inr", symbol: "₹", name: "Indian Rupee" },
            { code: "eur", symbol: "€", name: "Euro" },
            { code: "gbp", symbol: "£", name: "British Pound" },
            { code: "aed", symbol: "د.إ", name: "UAE Dirham" },
          ].map((cur, i) => {
            const btcVal = (parseFloat(sats) || 0) / SATS_PER_BTC;
            const fiatVal = btcVal * (prices[cur.code] || 0);
            return (
              <div key={cur.code} className="flex justify-between items-center px-4 py-3" style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--foreground)" }}>{cur.symbol} {cur.name}</span>
                <span className="font-mono font-semibold" style={{ color: "var(--accent)" }}>
                  {cur.symbol}{fiatVal < 0.01 ? fiatVal.toFixed(8) : fiatVal.toLocaleString("en-US", { maximumFractionDigits: 4 })}
                </span>
              </div>
            );
          })}
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        {/* Educational */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>What Is a Satoshi? The Complete Bitcoin Unit Guide (2026)</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>A <strong style={{ color: "var(--foreground)" }}>satoshi</strong> (abbreviated &quot;sat&quot;) is the smallest denomination of Bitcoin — exactly <strong style={{ color: "var(--foreground)" }}>0.00000001 BTC</strong>, or one hundred-millionth of a Bitcoin. The unit is named after Bitcoin&apos;s pseudonymous creator, <strong style={{ color: "var(--foreground)" }}>Satoshi Nakamoto</strong>, the anonymous individual (or group) who published the Bitcoin whitepaper in 2008 and launched the network in January 2009. There are exactly <strong style={{ color: "var(--foreground)" }}>100,000,000 satoshis in 1 Bitcoin</strong> — this is hard-coded into the protocol and can never change.</p>

            <p>Here is the full Bitcoin unit hierarchy, with values calculated at a BTC price of <strong style={{ color: "var(--foreground)" }}>$94,000</strong>:</p>

            <div className="rounded-lg p-4 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div className="grid grid-cols-3 gap-2 font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                <span>Unit</span><span>BTC Value</span><span>USD at $94K</span>
              </div>
              <div className="grid grid-cols-3 gap-2"><span>1 BTC</span><span>1.00000000</span><span>$94,000.00</span></div>
              <div className="grid grid-cols-3 gap-2"><span>1 mBTC</span><span>0.00100000</span><span>$94.00</span></div>
              <div className="grid grid-cols-3 gap-2"><span>1 μBTC (bit)</span><span>0.00000100</span><span>$0.094</span></div>
              <div className="grid grid-cols-3 gap-2"><span>1 satoshi</span><span>0.00000001</span><span>$0.00094</span></div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Why Do We Need Satoshis?</h3>
            <p>Bitcoin is digital gold — a single coin currently costs nearly $100,000. You wouldn&apos;t want to pay for a coffee in gold bars, and similarly, quoting everyday prices in full BTC is impractical. That&apos;s where satoshis come in. At $94,000 per BTC, <strong style={{ color: "var(--foreground)" }}>$1 = approximately 1,064 satoshis</strong>. A $5 cup of coffee = ~5,319 sats. A $50 bill = ~53,191 sats. These are all manageable, human-scale numbers.</p>
            <p>As Bitcoin&apos;s price continues to rise, the community is already shifting towards &quot;thinking in sats&quot; rather than in fractions of a BTC. At a hypothetical $1,000,000/BTC, even $1 would only be 100 sats — making satoshis the natural base unit for all everyday commerce. The Lightning Network has already adopted this thinking, denominating all balances and payments in satoshis (and even millisatoshis — 1/1000th of a sat) for micropayments.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>How to Convert Satoshis to USD</h3>
            <p>The formula is simple:</p>
            <div className="rounded-lg p-4 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              USD = (Satoshis ÷ 100,000,000) × BTC Price
            </div>
            <p>Let&apos;s run through two real examples at $94,000/BTC:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong style={{ color: "var(--foreground)" }}>1,000,000 sats:</strong> (1,000,000 ÷ 100,000,000) × $94,000 = 0.01 × $94,000 = <strong style={{ color: "var(--foreground)" }}>$940</strong></li>
              <li><strong style={{ color: "var(--foreground)" }}>50,000 sats:</strong> (50,000 ÷ 100,000,000) × $94,000 = 0.0005 × $94,000 = <strong style={{ color: "var(--foreground)" }}>$47</strong></li>
            </ul>
            <p>Our converter handles this automatically with live BTC prices fetched from CoinGecko, so you always get an accurate conversion without doing the math yourself.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Millionaire Sat Club</h3>
            <p>One of the most popular goals in the Bitcoin community is accumulating <strong style={{ color: "var(--foreground)" }}>1,000,000 satoshis</strong> — also called joining the &quot;millionaire sat club.&quot; Here&apos;s why it makes mathematical sense:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>1,000,000 sats = <strong style={{ color: "var(--foreground)" }}>0.01 BTC</strong></li>
              <li>At $94,000/BTC → worth <strong style={{ color: "var(--foreground)" }}>$940 today</strong></li>
              <li>At $500,000/BTC → worth <strong style={{ color: "var(--foreground)" }}>$5,000</strong></li>
              <li>At $1,000,000/BTC → worth <strong style={{ color: "var(--foreground)" }}>$10,000</strong></li>
            </ul>
            <p>Stacking sats — buying small amounts of Bitcoin consistently — is the grassroots Bitcoin accumulation strategy. It removes the psychological barrier of &quot;I can&apos;t afford a whole Bitcoin&quot; and replaces it with a measurable, achievable goal. 1M sats is within reach of most people through consistent dollar-cost averaging, even at today&apos;s prices.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Satoshis and the Lightning Network</h3>
            <p>The Lightning Network — Bitcoin&apos;s Layer 2 payment protocol — transacts entirely in satoshis and <strong style={{ color: "var(--foreground)" }}>millisatoshis</strong> (1 msat = 0.001 sat). This enables use cases that are impossible on the base layer: streaming payments (paying per second for a service), sub-cent microtransactions, instant cross-border transfers, and gaming micropayments — all with near-zero fees and near-instant settlement.</p>
            <p>Apps like Fountain (podcast streaming), Wavlake (music), and ZEBEDEE (gaming) already pay users in satoshis in real-time. This is why understanding the satoshi unit matters — it&apos;s not just an abstract denomination. It&apos;s the foundation of Bitcoin&apos;s micropayment future.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How many satoshis are in 1 Bitcoin?", a: "There are exactly 100,000,000 (100 million) satoshis in 1 Bitcoin. The satoshi is named after Bitcoin's pseudonymous creator, Satoshi Nakamoto. 1 satoshi = 0.00000001 BTC. At $94,000/BTC, 1 satoshi = approximately $0.00094 (less than 0.1 cent)." },
              { q: "How do I convert satoshis to USD?", a: "To convert satoshis to USD: USD value = (Number of Sats ÷ 100,000,000) × BTC Price. Example: 1,000,000 sats at $94,000/BTC = (1,000,000 ÷ 100,000,000) × $94,000 = 0.01 × $94,000 = $940. Our converter handles this automatically with live BTC prices." },
              { q: "What is 1 million satoshis worth?", a: "1,000,000 satoshis = 0.01 BTC. At $94,000/BTC, 1 million sats = $940. At the commonly predicted $1M/BTC, 1 million sats = $10,000. Accumulating 1 million satoshis is a popular milestone in the Bitcoin community, sometimes called joining the millionaire sat club." },
              { q: "What are the Bitcoin unit denominations?", a: "Bitcoin units from largest to smallest: 1 BTC (Bitcoin) = 1,000 mBTC (millibitcoin) = 1,000,000 μBTC (microbitcoin/bits) = 100,000,000 sats (satoshis). The Lightning Network increasingly uses sats and millisats (1/1000 of a sat) for micropayments." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial advice. Prices update via CoinGecko API. Cryptocurrency transactions are irreversible and involve risk of loss.</p>
      </div>
    </div>
  );
}
