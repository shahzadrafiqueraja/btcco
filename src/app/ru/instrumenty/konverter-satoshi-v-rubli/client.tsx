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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Реклама</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>₿ Конвертер Сатоши в Рубли</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Мгновенный конвертер Сатоши в Рубли (RUB), Доллары (USD) и Bitcoin (BTC) с живыми курсами и таблицей единиц.</p>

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
              {loading ? "Actualizando cotizaciones..." : `1 BTC ≈ $${prices.usd?.toLocaleString()}`}
            </span>
            <button onClick={fetchPrices} className="text-xs px-3 py-1 rounded-lg" style={{ background: "var(--accent)", color: "#000" }}>🔄 Обновить</button>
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Реклама
</div>
</div>
</div>
</div>
  );
}
