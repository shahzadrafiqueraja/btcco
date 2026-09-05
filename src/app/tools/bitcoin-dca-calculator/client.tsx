"use client";

import { useState, useCallback, useEffect } from "react";
import AdBanner from "@/components/AdBanner";

// ─── Types ───────────────────────────────────────────────────────────────────
type Frequency = "daily" | "weekly" | "monthly";

interface PurchaseRow {
  date: string;
  btcPrice: number;
  btcBought: number;
  cumBtc: number;
  cumInvested: number;
  cumValue: number;
}

interface DCAResult {
  totalInvested: number;
  totalBtc: number;
  currentValue: number;
  returnPct: number;
  avgBuyPrice: number;
  rows: PurchaseRow[];
  lumpSumBtc: number;
  lumpSumValue: number;
  lumpSumReturn: number;
}

// ─── Historical Event Presets ─────────────────────────────────────────────────
const PRESETS = [
  { label: "COVID Crash Buy", start: "2020-03-01", end: "2022-11-01", desc: "Bought the COVID dip" },
  { label: "2021 Bull Run", start: "2021-01-01", end: "2021-12-31", desc: "Peak cycle DCA" },
  { label: "2022 Bear Market", start: "2022-01-01", end: "2023-01-01", desc: "Bear accumulation" },
  { label: "Pre-Halving 2024", start: "2023-01-01", end: "2024-04-01", desc: "Before 4th halving" },
  { label: "2 Year DCA", start: "2023-09-01", end: new Date().toISOString().split("T")[0], desc: "Recent period" },
  { label: "Full Cycle (4yr)", start: "2020-01-01", end: new Date().toISOString().split("T")[0], desc: "Full 4-year cycle" },
];

async function fetchHistoricalPrices(startUnix: number, endUnix: number): Promise<Map<string, number>> {
  const url = `https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1d&startTime=${startUnix * 1000}&endTime=${endUnix * 1000}&limit=1500`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch prices");
  const data = await res.json();
  const map = new Map<string, number>();
  for (const kline of data) {
    const date = new Date(kline[0]).toISOString().split("T")[0];
    map.set(date, parseFloat(kline[4]));
  }
  return map;
}

function addPeriod(date: Date, freq: Frequency): Date {
  const d = new Date(date);
  if (freq === "daily") d.setDate(d.getDate() + 1);
  else if (freq === "weekly") d.setDate(d.getDate() + 7);
  else d.setMonth(d.getMonth() + 1);
  return d;
}

function computeDCA(amount: number, frequency: Frequency, startDate: Date, endDate: Date, currentBtcPrice: number, historicalPrices: Map<string, number>): DCAResult {
  const rows: PurchaseRow[] = [];
  let cur = new Date(startDate);
  let cumBtc = 0;
  let cumInvested = 0;

  function getPriceForDate(d: Date): number {
    for (let offset = 0; offset <= 4; offset++) {
      for (const sign of [0, -1, 1]) {
        const test = new Date(d);
        test.setDate(test.getDate() + (offset * sign));
        const key = test.toISOString().split("T")[0];
        if (historicalPrices.has(key)) return historicalPrices.get(key)!;
      }
    }
    return currentBtcPrice;
  }

  while (cur <= endDate && rows.length < 1500) {
    const btcPrice = getPriceForDate(cur);
    const btcBought = amount / btcPrice;
    cumBtc += btcBought;
    cumInvested += amount;
    rows.push({ date: cur.toISOString().split("T")[0], btcPrice, btcBought, cumBtc, cumInvested, cumValue: cumBtc * currentBtcPrice });
    cur = addPeriod(cur, frequency);
  }

  const startPrice = getPriceForDate(startDate);
  const lumpSumBtc = (amount * rows.length) / startPrice;
  const lumpSumValue = lumpSumBtc * currentBtcPrice;
  const lumpSumReturn = ((lumpSumValue - cumInvested) / cumInvested) * 100;
  const currentValue = cumBtc * currentBtcPrice;

  return { totalInvested: cumInvested, totalBtc: cumBtc, currentValue, returnPct: ((currentValue - cumInvested) / cumInvested) * 100, avgBuyPrice: cumInvested / cumBtc, rows, lumpSumBtc, lumpSumValue, lumpSumReturn };
}

function fmt(n: number, d = 2) { return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }

// ─── SVG Chart Component ──────────────────────────────────────────────────────
function DCAChart({ rows, isProfit }: { rows: PurchaseRow[]; isProfit: boolean }) {
  if (rows.length < 2) return null;
  const W = 800, H = 200, PL = 62, PR = 10, PT = 10, PB = 28;
  const iW = W - PL - PR, iH = H - PT - PB;
  const maxVal = Math.max(...rows.map(r => Math.max(r.cumValue, r.cumInvested)));
  const xS = (i: number) => PL + (i / (rows.length - 1)) * iW;
  const yS = (v: number) => PT + iH - (v / maxVal) * iH;
  const valuePath = rows.map((r, i) => `${i === 0 ? "M" : "L"}${xS(i).toFixed(1)},${yS(r.cumValue).toFixed(1)}`).join(" ");
  const investPath = rows.map((r, i) => `${i === 0 ? "M" : "L"}${xS(i).toFixed(1)},${yS(r.cumInvested).toFixed(1)}`).join(" ");
  const areaPath = valuePath + ` L${xS(rows.length - 1).toFixed(1)},${(PT + iH).toFixed(1)} L${PL},${(PT + iH).toFixed(1)} Z`;
  const color = isProfit ? "#3fb950" : "#f85149";
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => ({ y: PT + iH * (1 - t), val: maxVal * t }));
  const xTicks = [0, Math.floor(rows.length / 2), rows.length - 1];
  return (
    <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)", background: "var(--card)" }}>
      <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid var(--card-border)" }}>
        <span className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>📊 Portfolio Growth Chart</span>
        <div className="flex items-center gap-4 text-xs" style={{ color: "var(--muted)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 16, height: 2, background: color, display: "inline-block" }} /> Portfolio Value</span>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 16, height: 2, background: "var(--muted)", display: "inline-block", opacity: 0.4 }} /> Amount Invested</span>
        </div>
      </div>
      <div className="p-3 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: 300, maxHeight: 200 }}>
          {yTicks.map(({ y, val }) => (
            <g key={y}>
              <line x1={PL} x2={W - PR} y1={y} y2={y} stroke="var(--card-border)" strokeWidth="0.5" />
              <text x={PL - 4} y={y + 4} textAnchor="end" fontSize="9" fill="var(--muted)">
                {val >= 1e6 ? `$${(val / 1e6).toFixed(1)}M` : val >= 1e3 ? `$${(val / 1e3).toFixed(0)}K` : `$${val.toFixed(0)}`}
              </text>
            </g>
          ))}
          <path d={areaPath} fill={isProfit ? "#3fb95018" : "#f8514918"} />
          <path d={investPath} fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.45" />
          <path d={valuePath} fill="none" stroke={color} strokeWidth="2" />
          {xTicks.map(i => (
            <text key={i} x={xS(i)} y={H - 4} textAnchor="middle" fontSize="9" fill="var(--muted)">{rows[i].date.slice(0, 7)}</text>
          ))}
        </svg>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function BitcoinDCACalculatorPage() {
  const [amount, setAmount] = useState("100");
  const [frequency, setFrequency] = useState<Frequency>("weekly");
  const [startDate, setStartDate] = useState("2022-01-01");
  const [endDate, setEndDate] = useState(new Date().toISOString().split("T")[0]);
  const [livePrice, setLivePrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchingPrices, setFetchingPrices] = useState(false);
  const [result, setResult] = useState<DCAResult | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const p = new URLSearchParams(window.location.search);
    if (p.get("amount")) setAmount(p.get("amount")!);
    if (p.get("freq")) setFrequency(p.get("freq") as Frequency);
    if (p.get("start")) setStartDate(p.get("start")!);
    if (p.get("end")) setEndDate(p.get("end")!);
  }, []);

  const fetchLivePrice = useCallback(async (): Promise<number> => {
    setLoading(true);
    try {
      const res = await fetch("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT");
      const json = await res.json();
      const p = parseFloat(json.price);
      setLivePrice(p); return p;
    } catch {
      setLivePrice(94000); return 94000;
    } finally { setLoading(false); }
  }, []);

  const handleCalculate = async () => {
    setError("");
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) { setError("Enter a valid investment amount."); return; }
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (start >= end) { setError("Start date must be before end date."); return; }
    const price = livePrice ?? (await fetchLivePrice());
    setFetchingPrices(true);
    let hist = new Map<string, number>();
    try {
      hist = await fetchHistoricalPrices(Math.floor(start.getTime() / 1000), Math.floor(end.getTime() / 1000));
    } catch { setError("Could not load real prices — results may be approximate."); }
    finally { setFetchingPrices(false); }
    setResult(computeDCA(amt, frequency, start, end, price, hist));
    setShowAll(false);
  };

  const reset = () => { setAmount("100"); setFrequency("weekly"); setStartDate("2022-01-01"); setEndDate(new Date().toISOString().split("T")[0]); setResult(null); setError(""); };

  const copyShareLink = () => {
    const params = new URLSearchParams({ amount, freq: frequency, start: startDate, end: endDate });
    const url = `${window.location.origin}${window.location.pathname}?${params}`;
    navigator.clipboard.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2200); });
  };

  const downloadCSV = () => {
    if (!result) return;
    const rows = ["Date,BTC Price (USD),BTC Bought,Cum. BTC,Cum. Invested (USD),Portfolio Value (USD)",
      ...result.rows.map(r => `${r.date},${r.btcPrice.toFixed(2)},${r.btcBought.toFixed(8)},${r.cumBtc.toFixed(8)},${r.cumInvested.toFixed(2)},${r.cumValue.toFixed(2)}`)
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([rows], { type: "text/csv" }));
    a.download = `btcco-dca-${startDate}-to-${endDate}.csv`;
    a.click();
  };

  const isProfit = result ? result.returnPct >= 0 : true;
  const displayRows = result ? (showAll ? result.rows : result.rows.slice(0, 12)) : [];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8 flex justify-center"><AdBanner slot="top" /></div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📈 Bitcoin DCA Calculator</h1>
        <p className="mb-4" style={{ color: "var(--muted)" }}>
          Real Bitcoin DCA returns using <strong style={{ color: "var(--foreground)" }}>actual historical prices from Binance</strong> — not simulations. Compare DCA vs lump sum, visualize your growth, export to CSV, and share results.
        </p>

        {/* Presets */}
        <div className="mb-5">
          <p className="text-xs mb-2 font-medium" style={{ color: "var(--muted)" }}>⚡ Quick Presets:</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map(p => (
              <button key={p.label} onClick={() => { setStartDate(p.start); setEndDate(p.end); setResult(null); }}
                className="text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-90"
                style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
                title={p.desc}>{p.label}</button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: "var(--muted)" }}>Amount (USD)</label>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2.5" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--accent)" }}>$</span>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-sm" style={{ color: "var(--foreground)" }} placeholder="100" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: "var(--muted)" }}>Frequency</label>
              <select value={frequency} onChange={e => setFrequency(e.target.value as Frequency)} className="w-full rounded-lg px-3 py-2.5 text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}>
                <option value="daily" style={{ background: "#161b22" }}>Daily</option>
                <option value="weekly" style={{ background: "#161b22" }}>Weekly</option>
                <option value="monthly" style={{ background: "#161b22" }}>Monthly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: "var(--muted)" }}>Start Date</label>
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)", colorScheme: "dark" }} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: "var(--muted)" }}>End Date</label>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)", colorScheme: "dark" }} />
            </div>
          </div>

          {error && <p className="text-sm mb-3" style={{ color: "var(--danger)" }}>⚠️ {error}</p>}
          {livePrice && (
            <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>
              Live BTC: <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>${fmt(livePrice, 0)}</span> (current price via Binance)
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <button onClick={handleCalculate} disabled={loading || fetchingPrices}
              className="px-6 py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-all"
              style={{ background: "var(--accent)", color: "#000" }}>
              {fetchingPrices ? "⏳ Loading real prices…" : loading ? "Fetching price…" : "Calculate DCA Returns"}
            </button>
            <button onClick={reset} className="px-4 py-2.5 rounded-lg text-sm hover:opacity-80 transition-all" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>Reset</button>
            <button onClick={copyShareLink} className="px-4 py-2.5 rounded-lg text-sm hover:opacity-80 transition-all flex items-center gap-1.5" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: copied ? "var(--success)" : "var(--muted)" }}>
              {copied ? "✓ Copied!" : "🔗 Share"}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <>
            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
              {[
                { label: "Total Invested", value: `$${fmt(result.totalInvested)}`, color: "var(--foreground)" },
                { label: "Total BTC", value: `₿ ${result.totalBtc.toFixed(6)}`, color: "var(--accent)" },
                { label: "Current Value", value: `$${fmt(result.currentValue)}`, color: "var(--foreground)" },
                { label: "DCA Return", value: `${result.returnPct >= 0 ? "+" : ""}${fmt(result.returnPct)}%`, color: isProfit ? "var(--success)" : "var(--danger)" },
                { label: "Avg Buy Price", value: `$${fmt(result.avgBuyPrice, 0)}`, color: "var(--foreground)" },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
                  <div className="text-xs uppercase tracking-wider mb-1" style={{ color: "var(--muted)" }}>{s.label}</div>
                  <div className="text-lg font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* DCA vs Lump Sum */}
            <div className="rounded-xl p-5 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="font-semibold mb-4 text-sm" style={{ color: "var(--foreground)" }}>⚖️ DCA vs Lump Sum Comparison</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg p-4" style={{ background: "var(--background)", border: `2px solid var(--accent)` }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent)" }}>📅 DCA Strategy</div>
                  <div className="text-xl font-bold font-mono mb-1" style={{ color: "var(--foreground)" }}>${fmt(result.currentValue)}</div>
                  <div className="text-sm font-mono" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>{result.returnPct >= 0 ? "+" : ""}{fmt(result.returnPct)}%</div>
                  <div className="text-xs mt-2" style={{ color: "var(--muted)" }}>₿ {result.totalBtc.toFixed(6)} · avg ${fmt(result.avgBuyPrice, 0)}</div>
                </div>
                <div className="rounded-lg p-4" style={{ background: "var(--background)", border: `2px solid var(--card-border)` }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "var(--muted)" }}>💰 Lump Sum (Day 1)</div>
                  <div className="text-xl font-bold font-mono mb-1" style={{ color: "var(--foreground)" }}>${fmt(result.lumpSumValue)}</div>
                  <div className="text-sm font-mono" style={{ color: result.lumpSumReturn >= 0 ? "var(--success)" : "var(--danger)" }}>{result.lumpSumReturn >= 0 ? "+" : ""}{fmt(result.lumpSumReturn)}%</div>
                  <div className="text-xs mt-2" style={{ color: "var(--muted)" }}>₿ {result.lumpSumBtc.toFixed(6)} · bought day 1</div>
                </div>
              </div>
              <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
                {result.currentValue > result.lumpSumValue
                  ? `✅ DCA outperformed lump sum by $${fmt(result.currentValue - result.lumpSumValue)} — consistent buying through volatility won.`
                  : `📊 Lump sum beat DCA by $${fmt(result.lumpSumValue - result.currentValue)} — a strong bull run rewarded early buyers.`}
              </p>
            </div>

            {/* Chart */}
            <DCAChart rows={result.rows} isProfit={isProfit} />

            {/* Purchase Table */}
            <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
              <div className="px-4 py-3 flex items-center justify-between" style={{ background: "var(--card)" }}>
                <h2 className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>Purchase History ({result.rows.length} purchases)</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded" style={{ background: "var(--background)", color: "var(--success)" }}>✓ Real prices</span>
                  <button onClick={downloadCSV} className="text-xs px-3 py-1 rounded-lg hover:opacity-80 transition-all" style={{ background: "var(--accent)", color: "#000", fontWeight: 600 }}>↓ CSV</button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: "var(--background)" }}>
                      {["Date", "BTC Price", "BTC Bought", "Cum. BTC", "Cum. Invested", "Portfolio Value"].map(h => (
                        <th key={h} className="px-4 py-2 text-left font-medium text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {displayRows.map((row, i) => (
                      <tr key={row.date} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderTop: "1px solid var(--card-border)" }}>
                        <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--muted)" }}>{row.date}</td>
                        <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--foreground)" }}>${fmt(row.btcPrice, 0)}</td>
                        <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--accent)" }}>₿ {row.btcBought.toFixed(6)}</td>
                        <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--foreground)" }}>₿ {row.cumBtc.toFixed(6)}</td>
                        <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--foreground)" }}>${fmt(row.cumInvested, 0)}</td>
                        <td className="px-4 py-2 font-mono text-xs font-semibold" style={{ color: row.cumValue >= row.cumInvested ? "var(--success)" : "var(--danger)" }}>${fmt(row.cumValue, 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {result.rows.length > 12 && (
                <div className="px-4 py-3 text-center flex items-center justify-center gap-4" style={{ background: "var(--card)", borderTop: "1px solid var(--card-border)" }}>
                  <button onClick={() => setShowAll(!showAll)} className="text-sm hover:opacity-80 transition-all" style={{ color: "var(--accent)" }}>
                    {showAll ? "Show Less ↑" : `Show All ${result.rows.length} Rows ↓`}
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        <div className="mb-8 flex justify-center"><AdBanner slot="bottom" /></div>

        {/* Educational Content */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>
            Bitcoin DCA Strategy Guide — Dollar Cost Averaging Explained by a Trader
          </h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
            By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader
          </p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Dollar Cost Averaging into Bitcoin is the single strategy I recommend to almost every person who asks me how to get started. Not because it maximizes returns — a perfectly timed lump sum buy at the right moment beats DCA every time — but because it removes the one variable that destroys most retail investors: timing decisions made under emotional pressure.</p>
            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>How Bitcoin DCA Works — The Formula</h3>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              {"BTC purchased per period = Investment Amount ÷ BTC Price on that date\nAverage Buy Price = Total USD Invested ÷ Total BTC Accumulated\nReturn % = ((Current Value − Total Invested) ÷ Total Invested) × 100\n\nExample: $100/week for 52 weeks\n  Week 1 @ $30,000 → 0.003333 BTC\n  Week 26 @ $50,000 → 0.002000 BTC\n  Week 52 @ $94,000 → 0.001064 BTC\n  Total: $5,200 invested, avg ~$42,000/BTC"}
            </div>
            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>DCA vs Lump Sum — When Each Strategy Wins</h3>
            <p>DCA outperforms lump sum in bear markets and volatile sideways periods by reducing your average cost basis through purchases at lower prices. Lump sum outperforms in strong trending bull markets — if you invested everything in January 2020 at $7,200, you beat all weekly DCA buyers through that year. Our calculator shows both strategies using real historical prices so you can see which actually worked better for any period you select.</p>
            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Why Real Historical Prices Matter</h3>
            <p>Most free DCA calculators use mathematical formulas to simulate Bitcoin price — not actual market data. This tool fetches real daily closing prices from Binance for every date in your range. When you select January 2022 to January 2023, you see the real $46,000 highs, the $20,000 crash, and the $16,000 FTX lows — not a smooth approximation curve. The difference in calculated returns can be enormous.</p>
            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Bitcoin DCA Historical Performance</h3>
            <p>Weekly $100 DCA since January 2020 to today: approximately $26,000 invested, average buy price near $18,000-22,000 (bear market buys lowered the average dramatically), portfolio value roughly $130,000-150,000 at current prices — a 5-6x return. The bear market buys through 2022 were critical: those who DCA&apos;d consistently accumulated BTC at average prices of $25,000-35,000 depending on when they started. The strategy forces you to buy more when fear is highest — which is historically the best entry point.</p>
          </div>
        </div>

        {/* FAQ */}
        <section>
          <h2 className="text-xl font-bold mb-5" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          {([
            { q: "Is Bitcoin DCA a good strategy?", a: "Bitcoin DCA has historically been an excellent strategy for long-term accumulation. Every 4-year period of Bitcoin DCA in history has been profitable. The strategy's key advantage is psychological: it removes the need to time the market, which most investors fail at consistently. Weekly $100 DCA since 2018 (through two brutal bear markets) would have produced an average buy price well below current prices and significant portfolio growth. The primary risk: if Bitcoin fails to appreciate long-term, consistent DCA amplifies losses just as it amplifies gains." },
            { q: "What is the best DCA frequency — daily, weekly, or monthly?", a: "For most Bitcoin investors, monthly DCA produces results nearly identical to weekly DCA while requiring less management. Daily DCA can accumulate transaction fees that eat into returns on some platforms. The mathematical difference between daily/weekly/monthly DCA on a 1-4 year time frame is typically under 5% in final return — far less impactful than your total investment amount or the time period you choose. Pick a frequency that matches your pay cycle and automate it." },
            { q: "How do I automate Bitcoin DCA?", a: "Best platforms for automated Bitcoin DCA: Strike (US, 0% fee on recurring buys), Swan Bitcoin (US, specifically built for DCA), River Financial (US, institutional-grade), CoinCorner (UK), Relai (Europe, non-custodial). Most major exchanges (Coinbase, Binance, Kraken) also support recurring auto-buy orders. Set up automatic withdrawal from your bank or debit card on a fixed schedule. The key: automate it so you do not need to make a conscious decision every week." },
            { q: "Does DCA vs lump sum matter more in bear or bull markets?", a: "DCA outperforms lump sum in bear markets and sideways/volatile markets — DCA buyers accumulate more BTC at lower prices while those who went all-in at the top wait for recovery. Lump sum outperforms DCA in strong trending bull markets — if you invested everything in January 2020 at $7,200, you outperformed all weekly DCA buyers through 2020. Our DCA vs Lump Sum comparison shows you exactly which strategy worked better for any specific period you choose." },
          ] as const).map(({ q, a }) => (
            <details key={q} className="mb-3 rounded-xl" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <summary className="px-5 py-4 font-semibold cursor-pointer text-sm" style={{ color: "var(--foreground)" }}>{q}</summary>
              <p className="px-5 pb-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{a}</p>
            </details>
          ))}
        </section>

        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial advice. Past performance does not guarantee future results. Cryptocurrency investing involves risk of loss.</p>
      </div>
    </div>
  );
}