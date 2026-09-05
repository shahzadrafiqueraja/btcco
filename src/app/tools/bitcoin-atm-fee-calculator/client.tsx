"use client";

import { useState } from "react";

// Bitcoin ATM operators and their typical fee ranges
const ATM_OPERATORS = [
  { name: "Bitcoin Depot", minFee: 12, maxFee: 18, avgFee: 15, locations: "5,000+ US" },
  { name: "CoinFlip", minFee: 8, maxFee: 12, avgFee: 10, locations: "3,000+ US" },
  { name: "CoinMe", minFee: 11, maxFee: 14, avgFee: 12, locations: "5,000+ US/Canada" },
  { name: "Coinhub", minFee: 15, maxFee: 22, avgFee: 18, locations: "25,000+ Worldwide" },
  { name: "LibertyX", minFee: 1.5, maxFee: 3, avgFee: 2, locations: "Retail stores" },
  { name: "Generic ATM", minFee: 6, maxFee: 25, avgFee: 14, locations: "Varies" },
];

export default function BTCATMFeeCalculatorPage() {
  const [cashAmount, setAmount] = useState("200");
  const [feeRate, setFeeRate] = useState(15);
  const [selectedOperator, setSelectedOperator] = useState<number | null>(null);
  const [exchangeRate, setExchangeRate] = useState(94000);

  const cash = parseFloat(cashAmount) || 0;
  const fee = feeRate / 100;

  // ATM: you pay cash, receive BTC. Fee is taken from your cash.
  const effectiveCash = cash * (1 - fee);
  const btcReceived = exchangeRate > 0 ? effectiveCash / exchangeRate : 0;
  const feePaidUsd = cash * fee;

  // Exchange comparison
  const exchangeBTC = exchangeRate > 0 ? cash / exchangeRate * (1 - 0.005) : 0; // 0.5% exchange fee
  const btcDifference = exchangeBTC - btcReceived;
  const btcDifferenceUsd = btcDifference * exchangeRate;
  const atmPremiumPct = exchangeBTC > 0 ? ((exchangeBTC - btcReceived) / exchangeBTC) * 100 : 0;

  const fmt = (n: number, dec = 2) => n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });

  const commonAmounts = [50, 100, 200, 500, 1000, 2000];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏧 Bitcoin ATM Fee Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Bitcoin ATMs charge notoriously high fees — often 10-20%. Calculate exactly how much Bitcoin you get, how much you lose to fees, and how much cheaper a regular exchange would be.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your ATM Purchase</h2>
            <div className="space-y-4">
              {/* Amount */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Cash to insert (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={cashAmount} onChange={e => setAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {commonAmounts.map(v => (
                    <button key={v} onClick={() => setAmount(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: cash === v ? "var(--accent)" : "var(--card)", color: cash === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Operator presets */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>ATM Operator (or set custom fee below)</label>
                <div className="space-y-2">
                  {ATM_OPERATORS.map((op, i) => (
                    <button key={op.name} onClick={() => { setSelectedOperator(i); setFeeRate(op.avgFee); }} className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm" style={{ background: selectedOperator === i ? "rgba(247,147,26,0.15)" : "var(--background)", border: `1px solid ${selectedOperator === i ? "var(--accent)" : "var(--card-border)"}`, color: "var(--foreground)" }}>
                      <div className="text-left">
                        <div className="font-medium">{op.name}</div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{op.locations}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold" style={{ color: op.avgFee > 12 ? "var(--danger)" : "var(--success)" }}>{op.avgFee}% avg</div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{op.minFee}-{op.maxFee}%</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom fee */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  ATM Fee Rate: <span className="font-bold" style={{ color: feeRate > 15 ? "var(--danger)" : feeRate > 8 ? "var(--accent)" : "var(--success)" }}>{feeRate}%</span>
                </label>
                <input type="range" min={0.5} max={25} step={0.5} value={feeRate} onChange={e => { setFeeRate(parseFloat(e.target.value)); setSelectedOperator(null); }} className="w-full" style={{ accentColor: feeRate > 15 ? "var(--danger)" : "var(--accent)" }} />
              </div>

              {/* Exchange rate */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>BTC Exchange Rate (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={exchangeRate} onChange={e => setExchangeRate(parseFloat(e.target.value) || 94000)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Fee warning */}
            <div className="rounded-xl p-4 flex items-start gap-3" style={{ background: "rgba(248,81,73,0.1)", border: "1px solid rgba(248,81,73,0.4)" }}>
              <span className="text-2xl">🏧</span>
              <div>
                <div className="font-bold" style={{ color: "var(--danger)" }}>You lose ${fmt(feePaidUsd)} to fees!</div>
                <div className="text-sm" style={{ color: "var(--muted)" }}>That&apos;s {feeRate}% of your ${cash} — gone before you get any BTC</div>
              </div>
            </div>

            {/* BTC received */}
            <div className="rounded-xl p-5 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>BTC you receive from ATM</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>₿{btcReceived.toFixed(8)}</div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>From ${fmt(effectiveCash, 0)} effective (after {feeRate}% fee)</div>
            </div>

            {/* Exchange comparison */}
            <div className="rounded-xl p-4" style={{ background: "rgba(63,185,80,0.08)", border: "1px solid rgba(63,185,80,0.3)" }}>
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>If you used an exchange instead</div>
              <div className="space-y-2 text-sm">
                {[
                  { label: "BTC from exchange (0.5% fee)", value: `₿${exchangeBTC.toFixed(8)}`, green: true },
                  { label: "Extra BTC you&apos;d get", value: `+₿${btcDifference.toFixed(8)}`, green: true },
                  { label: "Extra value", value: `+$${fmt(btcDifferenceUsd)}`, green: true },
                  { label: "ATM premium vs exchange", value: `${fmt(atmPremiumPct, 1)}% more expensive`, red: true },
                ].map(({ label, value, green, red }) => (
                  <div key={label} className="flex justify-between py-1 border-b" style={{ borderColor: "rgba(63,185,80,0.2)" }}>
                    <span style={{ color: "var(--muted)" }} dangerouslySetInnerHTML={{ __html: label }} />
                    <span className="font-mono font-semibold" style={{ color: green ? "var(--success)" : red ? "var(--danger)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Common amounts comparison */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              How much BTC you lose at {feeRate}% ATM fee — at ${exchangeRate.toLocaleString()} BTC price
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Cash Amount</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Fee Paid</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC from ATM</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC from Exchange</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Lost</th>
                </tr>
              </thead>
              <tbody>
                {commonAmounts.map((amt, i) => {
                  const f = amt * (feeRate / 100);
                  const atmBtc = (amt - f) / exchangeRate;
                  const exchBtc = amt / exchangeRate * 0.995;
                  const lost = exchBtc - atmBtc;
                  return (
                    <tr key={amt} style={{ background: amt === cash ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2 font-medium" style={{ color: amt === cash ? "var(--accent)" : "var(--foreground)" }}>${amt.toLocaleString()} {amt === cash ? "◄" : ""}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>-${fmt(f, 0)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>₿{atmBtc.toFixed(6)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>₿{exchBtc.toFixed(6)}</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--danger)" }}>₿{lost.toFixed(6)}</td>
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin ATM Fee Calculator — How Much Bitcoin Do You Really Get?</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Bitcoin ATMs are convenient. They are also expensive. The global average ATM fee sits around 12.5% as of 2026 — meaning for every $100 you insert, you receive approximately $87.50 worth of Bitcoin. That is not a hidden fee buried in fine print. It is the entire business model. Here is how to decide if that premium is worth paying in your situation, and how to calculate exactly what you actually get.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>The Real Cost of Bitcoin ATMs</h3>
            <p>ATM fees range from about 5% at the cheapest operators to 25% at convenience store machines and casino ATMs. Compare this to online exchanges: Binance charges 0.1%, Coinbase charges 0.6–1.49%. On a $200 purchase, a 12.5% ATM fee costs you $25 in fees. Binance charges $0.20. That is 125 times more expensive for the exact same Bitcoin. The fee gap compounds dramatically on larger purchases — a $1,000 ATM transaction at 12.5% costs $125 in fees versus $1 on Binance. These machines exist because they are profitable, and they are profitable because users pay the premium. The question is whether your specific situation justifies it.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>How to Calculate Your Actual BTC from an ATM</h3>
            <p>The formula is straightforward:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              BTC Received = (Cash Inserted × (1 − Fee%)) ÷ BTC Market Price<br /><br />
              Example: $500 cash at 12% fee, BTC at $94,000<br />
              Effective purchase = $500 × 0.88 = $440<br />
              BTC received = $440 ÷ $94,000 = 0.004680 BTC<br /><br />
              Via exchange at 0.1%: $499.50 ÷ $94,000 = 0.005314 BTC<br />
              ATM user receives 12% fewer sats for identical cash
            </div>
            <p>The BTC difference is not theoretical — it is real satoshis you will never accumulate. On $500 in this example, you are giving up 0.000634 BTC, currently worth about $59.60. That is your convenience premium, paid in actual Bitcoin.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>When Is a Bitcoin ATM Worth Using?</h3>
            <p>There are legitimate use cases where the ATM premium makes sense. Privacy is the clearest: ATMs often require no KYC (Know Your Customer) verification for purchases under $900, making them one of the few cash-to-Bitcoin options available without identity documentation. Speed matters too — cash to Bitcoin in under two minutes, no bank wait, no verification email. For the unbanked — people without access to a bank account or credit card — ATMs may be the only accessible route to Bitcoin. Emergency situations where exchange verification delays are unacceptable also justify the premium. What ATMs are absolutely wrong for: regular investing. Using an ATM to DCA weekly would cost you 12–20% annually in fees alone, completely erasing most of Bitcoin&apos;s return in bad years and massively diminishing it in good ones.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Finding Lower-Fee Bitcoin ATMs</h3>
            <p>Before driving to any ATM, check Coin ATM Radar — it maps thousands of machines with reported fee ranges. CoinFlip, Bitcoin Depot, and Coinhub generally offer lower fees than generic independently operated machines. For purchases over $1,000, some operators will negotiate or apply a lower tier rate — it is worth calling ahead or checking their website. Regulatory pressure is also gradually pushing fees down: some US states have introduced or are considering caps on Bitcoin ATM fees, particularly in response to scam activity. The regulatory trend in 2026 is toward greater transparency, which ultimately benefits buyers.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How much does a Bitcoin ATM charge?", a: "Bitcoin ATM fees average 10-20% in the US with a global average of approximately 12.5% as of 2026. Some machines charge as little as 5%, while others in convenience stores or casinos charge up to 25%. This compares to 0.1-1.5% on online exchanges. For a $100 purchase, an ATM charging 12% gives you about $88 worth of BTC vs $99.90 on Binance at 0.1%. The fee difference is significant for regular buyers but may be worthwhile for specific privacy or convenience needs." },
              { q: "Why are Bitcoin ATM fees so high?", a: "Bitcoin ATM operators charge high fees to cover substantial costs: physical machine purchase ($5,000-$15,000 per unit), regular maintenance and cash handling logistics, mandatory AML/KYC compliance procedures, retail location lease agreements, and profit margins to make the business viable. The operators are also taking on price risk during the time between collecting cash and executing the Bitcoin purchase. The convenience premium is real — but so is the cost." },
              { q: "Are Bitcoin ATMs safe to use?", a: "Legitimate Bitcoin ATMs from established operators (Bitcoin Depot, Coinhub, CoinFlip, National ATM Council members) are generally safe. Always verify the operator name is visible and legitimate. Serious warning signs of scams: ATM in an unusual or hidden location, no operator information or phone number displayed, someone approaching you to explain how to use it, or any situation where you are sending crypto to verify your account or pay a fee. The most common Bitcoin ATM scam involves criminals telling victims to deposit cash to save their bank account or release a package." },
              { q: "What is the best alternative to Bitcoin ATMs?", a: "Alternatives to Bitcoin ATMs with dramatically lower fees: Strike (US): 0-0.3% fee, instant. Cash App: ~1.76% effective spread. Coinbase Advanced: 0.4-0.6% maker/taker. Binance: 0.1%. Kraken: 0.1-0.25%. For those without bank accounts: Strike allows Bitcoin purchases via debit card. For immediate privacy-preserving purchases, Bisq (peer-to-peer) allows cash trades with lower fees than ATMs. For most regular buyers, setting up an exchange account once saves thousands of dollars in fees over time." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial advice. ATM fee ranges are estimates — check local machine rates. Cryptocurrency investing involves risk of loss.</p>
      </div>
    </div>
  );
}
