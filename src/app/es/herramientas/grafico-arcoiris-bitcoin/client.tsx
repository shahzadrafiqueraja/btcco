"use client";

import { useState, useCallback, useEffect } from "react";

const RAINBOW_BANDS = [
  { label: "Territorio de Burbuja Máxima", color: "#FF0000", emoji: "🔴", multiplier: [25, Infinity], advice: "SELL! This is an extreme bubble. Take profits immediately." },
  { label: "Vende. En serio, ¡VENDE!", color: "#FF4500", emoji: "🟠", multiplier: [16, 25], advice: "Strong sell signal. Consider taking significant profits." },
  { label: "El FOMO se Intensifica", color: "#FFA500", emoji: "🟡", multiplier: [10, 16], advice: "Market is very heated. Be cautious about buying more." },
  { label: "¿Es una burbuja?", color: "#FFD700", emoji: "💛", multiplier: [6, 10], advice: "Elevated valuations. Good time to consider gradual profit-taking." },
  { label: "Todavía Barato", color: "#ADFF2F", emoji: "🟢", multiplier: [4, 6], advice: "Reasonable valuations. Hold or consider buying." },
  { label: "Acumular", color: "#00CED1", emoji: "🔵", multiplier: [2.5, 4], advice: "Good buying opportunity. Accumulate for long-term." },
  { label: "¡COMPRA!", color: "#00BFFF", emoji: "💙", multiplier: [1.5, 2.5], advice: "Great buying opportunity. Strong BUY signal." },
  { label: "Auténtica Liquidación de Regalo", color: "#9400D3", emoji: "🟣", multiplier: [0, 1.5], advice: "Extreme undervaluation. Maximum buying opportunity." },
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad</div>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🌈 Gráfico Arcoíris de Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Descubre en qué nivel del Gráfico Arcoíris se encuentra el precio actual de Bitcoin. Actualizado con precios en vivo.</p>

        {loading ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>Cargando gráfico...</div>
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
              <h2 className="font-semibold mb-3" style={{ color: "var(--foreground)" }}>Posición en el Espectro de Precios</h2>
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad
</div>
</div>
</div>
</div>
  );
}
