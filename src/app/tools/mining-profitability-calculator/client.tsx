'use client';

import { useState, useEffect, useCallback } from 'react';

interface MinerPreset { name: string; hashrate: number; power: number; }
interface Results { btc: number; revenue: number; electricity: number; poolFee: number; net: number; roi: number | null; }
interface PeriodResults { daily: Results; weekly: Results; monthly: Results; yearly: Results; }

const BLOCK_REWARD = 3.125;
const NETWORK_DIFFICULTY = 119e12;
const DIFFICULTY_LABEL = '119T';

const PRESETS: MinerPreset[] = [
  { name: 'Antminer S21', hashrate: 200, power: 3500 },
  { name: 'Antminer S19 XP', hashrate: 140, power: 3010 },
  { name: 'Whatsminer M60', hashrate: 170, power: 3400 },
  { name: 'Custom', hashrate: 0, power: 0 },
];

const PERIOD_LABELS: { key: keyof PeriodResults; label: string; days: number }[] = [
  { key: 'daily', label: 'Daily', days: 1 },
  { key: 'weekly', label: 'Weekly', days: 7 },
  { key: 'monthly', label: 'Monthly', days: 30 },
  { key: 'yearly', label: 'Yearly', days: 365 },
];

function calcResults(hashrateTH: number, powerW: number, ec: number, pf: number, hc: number, btcPrice: number, days: number): Results {
  const hashrateHS = hashrateTH * 1e12;
  const dailyBTC = (hashrateHS * 86400) / (NETWORK_DIFFICULTY * Math.pow(2, 32)) * BLOCK_REWARD;
  const btc = dailyBTC * days;
  const revenue = btc * btcPrice;
  const electricity = (powerW / 1000) * ec * 24 * days;
  const poolFee = revenue * (pf / 100);
  const net = revenue - electricity - poolFee;
  const roi = hc > 0 && net > 0 ? hc / (net / days) : null;
  return { btc, revenue, electricity, poolFee, net, roi };
}

function fmt(n: number, decimals = 2): string {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function fmtBTC(n: number): string { return n.toFixed(8); }

function AdBanner({ position }: { position: 'top' | 'bottom' }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '12px 20px', textAlign: 'center', color: 'var(--muted)', fontSize: 13, margin: position === 'top' ? '0 0 24px' : '24px 0 0' }}>
      <span>Advertisement</span>
    </div>
  );
}

export default function MiningProfitabilityCalculatorPage() {
  const [hashrate, setHashrate] = useState('200');
  const [power, setPower] = useState('3500');
  const [electricityCost, setElectricityCost] = useState('0.05');
  const [poolFee, setPoolFee] = useState('1');
  const [hardwareCost, setHardwareCost] = useState('5000');
  const [btcPrice, setBtcPrice] = useState<number | null>(null);
  const [priceLoading, setPriceLoading] = useState(true);
  const [priceError, setPriceError] = useState(false);
  const [results, setResults] = useState<PeriodResults | null>(null);
  const [activePeriod, setActivePeriod] = useState<keyof PeriodResults>('monthly');
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [breakEvenPrice, setBreakEvenPrice] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'calculator' | 'breakeven'>('calculator');

  const fetchPrice = useCallback(async () => {
    setPriceLoading(true);
    setPriceError(false);
    try {
      const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
      const data = await res.json();
      setBtcPrice(data?.bitcoin?.usd ?? null);
    } catch {
      setPriceError(true);
    } finally {
      setPriceLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, 60000);
    return () => clearInterval(interval);
  }, [fetchPrice]);

  function applyPreset(idx: number) {
    setSelectedPreset(idx);
    if (PRESETS[idx].hashrate > 0) { setHashrate(String(PRESETS[idx].hashrate)); setPower(String(PRESETS[idx].power)); }
  }

  useEffect(() => {
    if (!btcPrice) return;
    const hr = parseFloat(hashrate) || 0;
    const pw = parseFloat(power) || 0;
    const ec = parseFloat(electricityCost) || 0;
    const pf = parseFloat(poolFee) || 0;
    const hc = parseFloat(hardwareCost) || 0;
    setResults({
      daily: calcResults(hr, pw, ec, pf, hc, btcPrice, 1),
      weekly: calcResults(hr, pw, ec, pf, hc, btcPrice, 7),
      monthly: calcResults(hr, pw, ec, pf, hc, btcPrice, 30),
      yearly: calcResults(hr, pw, ec, pf, hc, btcPrice, 365),
    });
    const hashrateHS = hr * 1e12;
    const dailyBTC = (hashrateHS * 86400) / (NETWORK_DIFFICULTY * Math.pow(2, 32)) * BLOCK_REWARD;
    const electricityDaily = (pw / 1000) * ec * 24;
    setBreakEvenPrice(dailyBTC > 0 ? electricityDaily / (dailyBTC * (1 - pf / 100)) : null);
  }, [hashrate, power, electricityCost, poolFee, hardwareCost, btcPrice]);

  const current = results ? results[activePeriod] : null;

  const inputStyle: React.CSSProperties = {
    background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 6,
    color: 'var(--foreground)', padding: '10px 14px', fontSize: 15, width: '100%', outline: 'none', boxSizing: 'border-box',
  };
  const labelStyle: React.CSSProperties = { color: 'var(--muted)', fontSize: 13, marginBottom: 6, display: 'block' };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px', color: 'var(--foreground)', fontFamily: 'system-ui, sans-serif' }}>
      <AdBanner position="top" />

      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>&#9935; Bitcoin Mining Profitability Calculator</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, marginBottom: 24 }}>
        Calculate your exact BTC mining profits in real time using live prices, current network difficulty ({DIFFICULTY_LABEL}), and block reward ({BLOCK_REWARD} BTC).
      </p>

      {/* Live Price Banner */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '12px 16px', marginBottom: 24 }}>
        <span style={{ fontSize: 22 }}>&#8383;</span>
        <div>
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>BTC Price (Live)</div>
          {priceLoading ? (
            <div style={{ color: 'var(--accent)', fontWeight: 600 }}>Loading...</div>
          ) : priceError ? (
            <div style={{ color: 'var(--danger)', fontSize: 14 }}>Failed.{' '}
              <button onClick={fetchPrice} style={{ color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontSize: 14 }}>Retry</button>
            </div>
          ) : (
            <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 20 }}>${btcPrice?.toLocaleString('en-US')}</div>
          )}
        </div>
        <button onClick={fetchPrice} style={{ marginLeft: 'auto', background: 'var(--accent)', color: '#000', border: 'none', borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
          &#8635; Refresh
        </button>
      </div>

      {/* Presets */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 8 }}>Popular Miner Presets</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {PRESETS.map((p, i) => (
            <button key={p.name} onClick={() => applyPreset(i)} style={{
              background: selectedPreset === i ? 'var(--accent)' : 'var(--card)',
              color: selectedPreset === i ? '#000' : 'var(--foreground)',
              border: `1px solid ${selectedPreset === i ? 'var(--accent)' : 'var(--card-border)'}`,
              borderRadius: 6, padding: '8px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 500,
            }}>
              {p.name}{p.hashrate > 0 && <span style={{ color: selectedPreset === i ? '#0008' : 'var(--muted)', marginLeft: 4, fontSize: 11 }}>{p.hashrate}TH &bull; {p.power}W</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Main Tabs */}
      <div style={{ display: 'flex', marginBottom: 24, borderBottom: '2px solid var(--card-border)' }}>
        {([{ id: 'calculator', label: 'Profitability Calculator' }, { id: 'breakeven', label: 'Break-Even Analysis' }] as const).map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '10px 20px', fontWeight: 600, fontSize: 14,
            color: activeTab === t.id ? 'var(--accent)' : 'var(--muted)',
            borderBottom: activeTab === t.id ? '2px solid var(--accent)' : '2px solid transparent', marginBottom: -2,
          }}>{t.label}</button>
        ))}
      </div>

      {activeTab === 'calculator' && (
        <>
          {/* Inputs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, padding: 20, marginBottom: 24 }}>
            <div><label style={labelStyle}>Hashrate (TH/s)</label><input type="number" min="0" value={hashrate} onChange={e => { setHashrate(e.target.value); setSelectedPreset(3); }} style={inputStyle} /></div>
            <div><label style={labelStyle}>Power Consumption (W)</label><input type="number" min="0" value={power} onChange={e => { setPower(e.target.value); setSelectedPreset(3); }} style={inputStyle} /></div>
            <div><label style={labelStyle}>Electricity Cost ($/kWh)</label><input type="number" min="0" step="0.001" value={electricityCost} onChange={e => setElectricityCost(e.target.value)} style={inputStyle} /></div>
            <div><label style={labelStyle}>Pool Fee (%)</label><input type="number" min="0" max="100" step="0.1" value={poolFee} onChange={e => setPoolFee(e.target.value)} style={inputStyle} /></div>
            <div><label style={labelStyle}>Hardware Cost ($) — for ROI</label><input type="number" min="0" value={hardwareCost} onChange={e => setHardwareCost(e.target.value)} style={inputStyle} /></div>
          </div>

          {/* Period Selector */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {PERIOD_LABELS.map(p => (
              <button key={p.key} onClick={() => setActivePeriod(p.key)} style={{
                background: activePeriod === p.key ? 'var(--accent)' : 'var(--card)',
                color: activePeriod === p.key ? '#000' : 'var(--foreground)',
                border: `1px solid ${activePeriod === p.key ? 'var(--accent)' : 'var(--card-border)'}`,
                borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontWeight: 600, fontSize: 13,
              }}>{p.label}</button>
            ))}
          </div>

          {/* Result Cards */}
          {current && btcPrice && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginBottom: 24 }}>
              {[
                { label: 'BTC Mined', value: fmtBTC(current.btc) + ' BTC', accent: true, danger: false, success: false, big: false },
                { label: 'Revenue (USD)', value: '$' + fmt(current.revenue), accent: false, danger: false, success: false, big: false },
                { label: 'Electricity Cost', value: '$' + fmt(current.electricity), accent: false, danger: true, success: false, big: false },
                { label: 'Pool Fees', value: '$' + fmt(current.poolFee), accent: false, danger: true, success: false, big: false },
                { label: 'Net Profit / Loss', value: (current.net >= 0 ? '+$' : '-$') + fmt(Math.abs(current.net)), accent: false, success: current.net >= 0, danger: current.net < 0, big: true },
                { label: 'ROI', value: current.roi ? Math.ceil(current.roi) + ' days' : current.net <= 0 ? 'Not profitable' : 'No hardware cost', accent: false, danger: false, success: false, big: false },
              ].map(item => (
                <div key={item.label} style={{
                  background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '14px 16px',
                  borderLeft: item.success ? '3px solid var(--success)' : item.danger ? '3px solid var(--danger)' : item.accent ? '3px solid var(--accent)' : '3px solid var(--card-border)',
                }}>
                  <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>{item.label}</div>
                  <div style={{ fontSize: item.big ? 18 : 15, fontWeight: 700, color: item.success ? 'var(--success)' : item.danger ? 'var(--danger)' : item.accent ? 'var(--accent)' : 'var(--foreground)' }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Full Breakdown Table */}
          {results && btcPrice && (
            <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, overflow: 'hidden', marginBottom: 24 }}>
              <div style={{ padding: '14px 16px', fontWeight: 600, borderBottom: '1px solid var(--card-border)' }}>Full Breakdown</div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: 'var(--background)' }}>
                      {['Metric', 'Daily', 'Weekly', 'Monthly', 'Yearly'].map(h => (
                        <th key={h} style={{ padding: '10px 14px', textAlign: h === 'Metric' ? 'left' : 'right', color: 'var(--muted)', fontWeight: 500 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {([
                      { label: 'BTC Mined', fn: (r: Results) => fmtBTC(r.btc) + ' \u20bf' },
                      { label: 'Revenue', fn: (r: Results) => '$' + fmt(r.revenue) },
                      { label: 'Electricity', fn: (r: Results) => '$' + fmt(r.electricity) },
                      { label: 'Pool Fees', fn: (r: Results) => '$' + fmt(r.poolFee) },
                      { label: 'Net Profit', fn: (r: Results) => (r.net >= 0 ? '+$' : '-$') + fmt(Math.abs(r.net)) },
                    ] as const).map((row, ri) => (
                      <tr key={row.label} style={{ borderTop: '1px solid var(--card-border)', background: ri % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                        <td style={{ padding: '10px 14px', color: 'var(--muted)' }}>{row.label}</td>
                        {PERIOD_LABELS.map(p => (
                          <td key={p.key} style={{ padding: '10px 14px', textAlign: 'right', fontFamily: 'monospace', color: row.label === 'Net Profit' ? (results[p.key].net >= 0 ? 'var(--success)' : 'var(--danger)') : 'var(--foreground)' }}>
                            {row.fn(results[p.key])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === 'breakeven' && btcPrice && (
        <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, padding: 24, marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Break-Even Analysis</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            <div style={{ background: 'var(--background)', borderRadius: 8, padding: 16, border: '1px solid var(--card-border)' }}>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Current BTC Price</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>${btcPrice.toLocaleString('en-US')}</div>
            </div>
            <div style={{ background: 'var(--background)', borderRadius: 8, padding: 16, border: '1px solid var(--card-border)' }}>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Electricity Break-Even Price</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: breakEvenPrice && breakEvenPrice < btcPrice ? 'var(--success)' : 'var(--danger)' }}>
                {breakEvenPrice ? '$' + fmt(breakEvenPrice) : 'N/A'}
              </div>
            </div>
            <div style={{ background: 'var(--background)', borderRadius: 8, padding: 16, border: '1px solid var(--card-border)' }}>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Safety Margin</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: breakEvenPrice && breakEvenPrice < btcPrice ? 'var(--success)' : 'var(--danger)' }}>
                {breakEvenPrice ? (breakEvenPrice < btcPrice ? '+' : '') + fmt(((btcPrice - breakEvenPrice) / btcPrice) * 100, 1) + '%' : 'N/A'}
              </div>
            </div>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 16, lineHeight: 1.6 }}>
            The <strong style={{ color: 'var(--foreground)' }}>electricity break-even price</strong> is the minimum BTC price at which your mining revenue covers electricity costs (before hardware amortization).
          </p>
          {breakEvenPrice && breakEvenPrice >= btcPrice && (
            <div style={{ background: 'rgba(248,81,73,0.1)', border: '1px solid var(--danger)', borderRadius: 8, padding: 14, marginTop: 12 }}>
              <strong>Warning:</strong> BTC needs to reach ${fmt(breakEvenPrice)} to cover electricity. Consider cheaper power or a more efficient miner.
            </div>
          )}
        </div>
      )}

      {/* Educational Content */}
      <section style={{ marginTop: 40, lineHeight: 1.8 }}>
        <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Bitcoin Mining Profitability in 2026 — Complete Guide for ASIC Miners</h2>
          <p style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 20 }}>By <a href="/about" style={{ color: 'var(--accent)' }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>

          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            Here&apos;s the blunt truth about Bitcoin mining that most guides won&apos;t tell you: <strong style={{ color: 'var(--foreground)' }}>your electricity cost is more important than your hardware.</strong> I&apos;ve watched people drop $10,000 on the latest Antminer only to mine at a loss because they&apos;re paying $0.15/kWh residential rates. Meanwhile, industrial miners in Iceland or Paraguay are running older machines profitably at $0.02–0.03/kWh. Mining profitability in 2026 is entirely a function of three variables: electricity cost, Bitcoin price, and hardware efficiency — and you have real control over only one of them as a small operator.
          </p>

          <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>The Bitcoin Mining Profitability Formula</h3>
          <div style={{ background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '14px 16px', marginBottom: 14, fontFamily: 'monospace', fontSize: 13 }}>
            <div>Daily Revenue  = (Hashrate ÷ Network Hashrate) × 144 blocks/day × 3.125 BTC × BTC Price</div>
            <div style={{ marginTop: 6 }}>Daily Cost     = Power Draw (kW) × 24 hours × Electricity Rate ($/kWh)</div>
            <div style={{ marginTop: 6 }}>Daily Profit   = Daily Revenue − Daily Cost</div>
            <div style={{ marginTop: 6 }}>Break-Even BTC = Daily Cost ÷ Daily BTC Mined</div>
          </div>
          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            This formula calculates your proportional share of block rewards based on how much hashpower you contribute to the global network. With the Bitcoin network currently at approximately 700–800 EH/s, a single Antminer S21 Pro at 234 TH/s contributes roughly 0.0000003% of global hashrate — a tiny slice, but consistent over time.
          </p>

          <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Top Bitcoin ASICs in 2026 — Real Numbers</h3>
          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            Hardware efficiency is measured in <strong style={{ color: 'var(--foreground)' }}>joules per terahash (J/TH)</strong> — lower is better. The best machines in 2026 sit around 15–18 J/TH. Here are the realistic numbers at $94,000 BTC and $0.05/kWh electricity:
          </p>
          <div style={{ background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '14px 16px', marginBottom: 14, fontFamily: 'monospace', fontSize: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 8, marginBottom: 6, color: 'var(--foreground)', fontWeight: 600 }}>
              <span>ASIC Model</span><span>Hashrate</span><span>Power</span><span>Daily Revenue</span><span>Net at $0.05/kWh</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 8, color: 'var(--muted)' }}>
              <span>Antminer S21 Pro</span><span>234 TH/s</span><span>3,531W</span><span>~$29</span><span style={{ color: 'var(--success)' }}>~$18/day</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 8, color: 'var(--muted)', marginTop: 4 }}>
              <span>Antminer S19 XP</span><span>140 TH/s</span><span>3,010W</span><span>~$17</span><span style={{ color: 'var(--success)' }}>~$10/day</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 8, color: 'var(--muted)', marginTop: 4 }}>
              <span>Whatsminer M60S</span><span>186 TH/s</span><span>3,441W</span><span>~$23</span><span style={{ color: 'var(--success)' }}>~$13/day</span>
            </div>
          </div>
          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            At $0.10/kWh (typical US residential), the S21 Pro&apos;s daily net drops to roughly $10. At $0.15/kWh (common in Germany or Australia), you&apos;re barely breaking even or operating at a loss. This isn&apos;t a small difference — the spread between $0.05 and $0.15/kWh is the difference between a thriving mining operation and a money-losing hobby.
          </p>

          <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>The Critical Role of Electricity Cost</h3>
          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            Electricity is not just a cost — it&apos;s the <em>dominant</em> variable in mining economics, representing 60–80% of total operational expenses for most operations. Industrial miners don&apos;t just plug in machines at home; they build or lease facilities near <strong style={{ color: 'var(--foreground)' }}>stranded natural gas</strong> (gas wells that would otherwise flare the gas), <strong style={{ color: 'var(--foreground)' }}>hydroelectric dams</strong> with surplus capacity, or <strong style={{ color: 'var(--foreground)' }}>solar farms</strong> during peak production hours. This is how Marathon Digital, Riot Platforms, and Hut 8 achieve $0.02–0.05/kWh power costs that home miners simply cannot access.
          </p>
          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            If you&apos;re paying residential electricity rates, the honest answer is: home mining is rarely profitable in 2026. The one exception is if you have a unique power situation — you own solar panels with excess generation, you live in a region with subsidized electricity, or you have access to a commercial rate through a business. Otherwise, buying Bitcoin directly is almost always more cost-effective than mining it at home.
          </p>

          <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Mining Pool vs Solo Mining — The Math Is Clear</h3>
          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            Solo mining with a single Antminer S21 Pro (234 TH/s) against a network at 700 EH/s gives you a statistical chance of finding a block of approximately once every <strong style={{ color: 'var(--foreground)' }}>5,500 years</strong>. That&apos;s not viable. Pool mining — joining a collective like <strong style={{ color: 'var(--foreground)' }}>Foundry USA</strong> (the largest pool, primarily US-based), <strong style={{ color: 'var(--foreground)' }}>AntPool</strong> (Bitmain&apos;s pool), <strong style={{ color: 'var(--foreground)' }}>F2Pool</strong>, or <strong style={{ color: 'var(--foreground)' }}>Braiins</strong> — gives you daily, consistent payouts proportional to your hashrate contribution. Pools charge 1–2% fees in exchange for smoothed, predictable income. For any miner with less than 10 PH/s (petahashes), pool mining is the only rational approach.
          </p>

          <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Break-Even Analysis — When Do You Recover Hardware Cost?</h3>
          <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
            Let&apos;s run a real ROI calculation for an Antminer S21 Pro costing $11,000 new, at $0.05/kWh and $94,000 BTC, netting $18/day: Hardware ROI = $11,000 ÷ $18 per day = <strong style={{ color: 'var(--foreground)' }}>611 days (~20 months)</strong>. That&apos;s borderline acceptable for a mining operation — most professional miners target 12–18 months. If BTC doubles to $188,000, daily net approximately doubles to ~$36, cutting the payback to just 10 months. This BTC-price sensitivity is why miners are some of the most bullish people in crypto: their ROI hinges on price appreciation.
          </p>
          <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
            One critical caveat: this calculator uses a fixed network difficulty. In reality, difficulty adjusts every 2,016 blocks (~2 weeks) as global hashrate changes. When hashrate grows (more miners join), difficulty rises and your daily BTC mined decreases. Factor in at least 10–15% annual difficulty growth when modeling long-term ROI.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Frequently Asked Questions</h2>
        {([
          { q: 'Is Bitcoin mining profitable in 2025?', a: 'Bitcoin mining profitability in 2025 depends heavily on electricity cost and hardware. With an Antminer S21 Pro (234 TH/s, 3531W) at $0.05/kWh and BTC at $94,000, daily profit is approximately $15-20 per machine. At $0.10/kWh, profitability drops significantly. Efficiency and low electricity costs are the key factors.' },
          { q: 'What is hashrate in Bitcoin mining?', a: 'Hashrate is the computational power used to solve Bitcoin\'s cryptographic puzzles. It is measured in hashes per second (H/s). Modern ASIC miners operate at terahashes (TH/s). A higher hashrate means more chances to mine a block and earn the 3.125 BTC block reward.' },
          { q: 'How long does it take to mine 1 Bitcoin?', a: 'Mining 1 Bitcoin solo is nearly impossible for most miners. With a single modern ASIC (200 TH/s), at the current network difficulty, it would statistically take 5-10 years to mine 1 BTC solo. Most miners join pools where rewards are distributed proportionally to your hashrate contribution.' },
          { q: 'What electricity cost makes Bitcoin mining unprofitable?', a: 'As a rough rule, Bitcoin mining becomes unprofitable when electricity cost exceeds ~50-60% of mining revenue. At BTC = $94,000 and typical ASIC efficiency, miners need electricity below approximately $0.08-0.10/kWh to remain profitable. Industrial miners target $0.02-0.05/kWh for maximum margins.' },
        ] as const).map(({ q, a }) => (
          <details key={q} style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, marginBottom: 10, padding: '14px 16px' }}>
            <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: 15, userSelect: 'none' }}>{q}</summary>
            <p style={{ color: 'var(--muted)', marginTop: 10, lineHeight: 1.7, fontSize: 14 }}>{a}</p>
          </details>
        ))}
      </section>

      <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial advice. Mining profitability varies with network difficulty and energy costs. Cryptocurrency mining involves risk of capital loss.</p>

      <AdBanner position="bottom" />
    </div>
  );
}
