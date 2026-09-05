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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏧 Calculadora de Comisioane de Schimb Cajeros Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Bitcoin ATMs charge notoriously high fees — often 10-20%. Calculează exactly how much Bitcoin you get, how much you lose to fees, and how much cheaper a regular exchange would be.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Tu Compra en Cajero ATM</h2>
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
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Operador del Cajero (o ingresa una comisión personalizada)</label>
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
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>Si hubieras utilizado un exchange</div>
              <div className="space-y-2 text-sm">
                {[
                  { label: "BTC en exchange (comisión 0.5%)", value: `₿${exchangeBTC.toFixed(8)}`, green: true },
                  { label: "Extra BTC you&apos;d get", value: `+₿${btcDifference.toFixed(8)}`, green: true },
                  { label: "Extra value", value: `+$${fmt(btcDifferenceUsd)}`, green: true },
                  { label: "Sobrecosto del cajero vs exchange", value: `${fmt(atmPremiumPct, 1)}% more expensive`, red: true },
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
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Sumă en Efectivo ($ USD)</th>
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate
</div>
</div>
</div>
</div>
  );
}
