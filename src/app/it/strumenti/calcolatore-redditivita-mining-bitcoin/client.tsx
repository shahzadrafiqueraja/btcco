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
  { name: 'Personalizado', hashrate: 0, power: 0 },
];

const PERIOD_LABELS: { key: keyof PeriodResults; label: string; days: number }[] = [
  { key: 'daily', label: 'Giornaliero', days: 1 },
  { key: 'weekly', label: 'Settimanale', days: 7 },
  { key: 'monthly', label: 'Mensile', days: 30 },
  { key: 'yearly', label: 'Anual', days: 365 },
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
      <span>Pubblicità</span>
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

      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>&#9935; Calculadora de Rentabilidad de Minería de Bitcoin</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, marginBottom: 24 }}>
        Calcula tus beneficios reales de minería de Bitcoin en tiempo real con cotización en vivo, dificultad actual ({DIFFICULTY_LABEL}) y recompensa por bloque ({BLOCK_REWARD} BTC).
      </p>

      {/* Live Price Banner */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '12px 16px', marginBottom: 24 }}>
        <span style={{ fontSize: 22 }}>&#8383;</span>
        <div>
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>Precio BTC (En Vivo)</div>
          {priceLoading ? (
            <div style={{ color: 'var(--accent)', fontWeight: 600 }}>Cargando...</div>
          ) : priceError ? (
            <div style={{ color: 'var(--danger)', fontSize: 14 }}>Failed.{' '}
              <button onClick={fetchPrice} style={{ color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontSize: 14 }}>Reintentar</button>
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
        <div style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 8 }}>Equipos de Minería Predefinidos</div>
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
        {([{ id: 'calculator', label: 'Calculadora de Rentabilidad' }, { id: 'breakeven', label: 'Análisis de Break-Even' }] as const).map(t => (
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
            <div><label style={labelStyle}>Consumo Elettrico (W)</label><input type="number" min="0" value={power} onChange={e => { setPower(e.target.value); setSelectedPreset(3); }} style={inputStyle} /></div>
            <div><label style={labelStyle}>Costo Electricidad ($/kWh)</label><input type="number" min="0" step="0.001" value={electricityCost} onChange={e => setElectricityCost(e.target.value)} style={inputStyle} /></div>
            <div><label style={labelStyle}>Commissione del Pool (%)</label><input type="number" min="0" max="100" step="0.1" value={poolFee} onChange={e => setPoolFee(e.target.value)} style={inputStyle} /></div>
            <div><label style={labelStyle}>Costo del Equipo ($ USD) — para ROI</label><input type="number" min="0" value={hardwareCost} onChange={e => setHardwareCost(e.target.value)} style={inputStyle} /></div>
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
                { label: 'BTC Minado', value: fmtBTC(current.btc) + ' BTC', accent: true, danger: false, success: false, big: false },
                { label: 'Ingresos ($ USD)', value: '$' + fmt(current.revenue), accent: false, danger: false, success: false, big: false },
                { label: 'Costo Eléctrico', value: '$' + fmt(current.electricity), accent: false, danger: true, success: false, big: false },
                { label: 'Commissione del Pool', value: '$' + fmt(current.poolFee), accent: false, danger: true, success: false, big: false },
                { label: 'Profitto Netto / Perdita', value: (current.net >= 0 ? '+$' : '-$') + fmt(Math.abs(current.net)), accent: false, success: current.net >= 0, danger: current.net < 0, big: true },
                { label: 'ROI', value: current.roi ? Math.ceil(current.roi) + ' giorni' : current.net <= 0 ? 'No rentable' : 'Sin costo de equipo', accent: false, danger: false, success: false, big: false },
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
              <div style={{ padding: '14px 16px', fontWeight: 600, borderBottom: '1px solid var(--card-border)' }}>Desglose Completo</div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: 'var(--background)' }}>
                      {['Métrica', 'Giornaliero', 'Settimanale', 'Mensile', 'Anual'].map(h => (
                        <th key={h} style={{ padding: '10px 14px', textAlign: h === 'Métrica' ? 'left' : 'right', color: 'var(--muted)', fontWeight: 500 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {([
                      { label: 'BTC Minado', fn: (r: Results) => fmtBTC(r.btc) + ' \u20bf' },
                      { label: 'Ingresos', fn: (r: Results) => '$' + fmt(r.revenue) },
                      { label: 'Electricidad', fn: (r: Results) => '$' + fmt(r.electricity) },
                      { label: 'Commissione del Pool', fn: (r: Results) => '$' + fmt(r.poolFee) },
                      { label: 'Profitto Netto', fn: (r: Results) => (r.net >= 0 ? '+$' : '-$') + fmt(Math.abs(r.net)) },
                    ] as const).map((row, ri) => (
                      <tr key={row.label} style={{ borderTop: '1px solid var(--card-border)', background: ri % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                        <td style={{ padding: '10px 14px', color: 'var(--muted)' }}>{row.label}</td>
                        {PERIOD_LABELS.map(p => (
                          <td key={p.key} style={{ padding: '10px 14px', textAlign: 'right', fontFamily: 'monospace', color: row.label === 'Profitto Netto' ? (results[p.key].net >= 0 ? 'var(--success)' : 'var(--danger)') : 'var(--foreground)' }}>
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
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Análisis de Break-Even</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            <div style={{ background: 'var(--background)', borderRadius: 8, padding: 16, border: '1px solid var(--card-border)' }}>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Prezzo Attuale de Bitcoin</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>${btcPrice.toLocaleString('en-US')}</div>
            </div>
            <div style={{ background: 'var(--background)', borderRadius: 8, padding: 16, border: '1px solid var(--card-border)' }}>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Prezzo di Pareggio (Break-Even) Eléctrico</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: breakEvenPrice && breakEvenPrice < btcPrice ? 'var(--success)' : 'var(--danger)' }}>
                {breakEvenPrice ? '$' + fmt(breakEvenPrice) : 'N/A'}
              </div>
            </div>
            <div style={{ background: 'var(--background)', borderRadius: 8, padding: 16, border: '1px solid var(--card-border)' }}>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Margen de Seguridad</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: breakEvenPrice && breakEvenPrice < btcPrice ? 'var(--success)' : 'var(--danger)' }}>
                {breakEvenPrice ? (breakEvenPrice < btcPrice ? '+' : '') + fmt(((btcPrice - breakEvenPrice) / btcPrice) * 100, 1) + '%' : 'N/A'}
              </div>
            </div>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 16, lineHeight: 1.6 }}>
            El <strong style={{ color: 'var(--foreground)' }}>precio de equilibrio eléctrico</strong> es el valor mínimo al que debe cotizar BTC para que los ingresos por minado cubran exactamente los costos de electricidad.
          </p>
          {breakEvenPrice && breakEvenPrice >= btcPrice && (
            <div style={{ background: 'rgba(248,81,73,0.1)', border: '1px solid var(--danger)', borderRadius: 8, padding: 14, marginTop: 12 }}>
              <strong>Advertencia:</strong> Bitcoin necesita cotizar al menos a ${fmt(breakEvenPrice)} para cubrir el costo eléctrico. Considera buscar una tarifa energética más económica o un equipo minero más eficiente.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
