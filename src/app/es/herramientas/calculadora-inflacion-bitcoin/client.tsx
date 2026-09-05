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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📉 Calculadora de Bitcoin vs Inflación</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Compara el poder adquisitivo de Bitcoin frente a la inflación del dólar estadounidense (IPC). Descubre cuánto poder de compra ha perdido el dinero fiat frente al rendimiento de BTC.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Scenario</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Cantidad (USD)</label>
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
                Perdió {inflationPct.toFixed(1)}% de poder adquisitivo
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
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Bitcoin superó a la inflación por un</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>{btcRealReturn.toFixed(0)}x</div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>
                En términos reales: BTC rindió ${btcValueNow.toLocaleString("es-ES", { maximumFractionDigits: 0 })} vs los ${usdPurchasingPowerNow.toFixed(0)} de poder adquisitivo del USD
              </div>
            </div>
          </div>
        </div>

        {/* Year comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
</div>
</div>
</div>
  );
}
