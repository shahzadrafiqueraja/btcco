'use client';

import { useState, useEffect, useCallback } from 'react';

interface Rates { [currency: string]: number; }
interface Currency { code: string; name: string; symbol: string; flag: string; }

const CURRENCIES: Currency[] = [
  { code: 'usd', name: 'US Dollar', symbol: '$', flag: '\u{1F1FA}\u{1F1F8}' },
  { code: 'eur', name: 'Euro', symbol: '\u20AC', flag: '\u{1F1EA}\u{1F1FA}' },
  { code: 'gbp', name: 'British Pound', symbol: '\u00A3', flag: '\u{1F1EC}\u{1F1E7}' },
  { code: 'pkr', name: 'Pakistani Rupee', symbol: '\u20A8', flag: '\u{1F1F5}\u{1F1F0}' },
  { code: 'inr', name: 'Indian Rupee', symbol: '\u20B9', flag: '\u{1F1EE}\u{1F1F3}' },
  { code: 'aed', name: 'UAE Dirham', symbol: '\u062F.\u0625', flag: '\u{1F1E6}\u{1F1EA}' },
  { code: 'bdt', name: 'Bangladeshi Taka', symbol: '\u09F3', flag: '\u{1F1E7}\u{1F1E9}' },
  { code: 'idr', name: 'Indonesian Rupiah', symbol: 'Rp', flag: '\u{1F1EE}\u{1F1E9}' },
];

function AdBanner({ position }: { position: 'top' | 'bottom' }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '12px 20px', textAlign: 'center', color: 'var(--muted)', fontSize: 13, margin: position === 'top' ? '0 0 24px' : '24px 0 0' }}>
      <span>Publicitate</span>
    </div>
  );
}

function fmtFiat(value: number, code: string): string {
  if (isNaN(value) || !isFinite(value)) return '\u2014';
  const decimals = ['idr', 'pkr', 'inr', 'bdt'].includes(code) ? 0 : 2;
  return value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function fmtBTC(value: number): string {
  if (isNaN(value) || !isFinite(value)) return '\u2014';
  return value.toFixed(8);
}

export default function BitcoinCurrencyConverterPage() {
  const [rates, setRates] = useState<Rates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState('usd');
  const [btcInput, setBtcInput] = useState('1');
  const [fiatInput, setFiatInput] = useState('');
  const [activeField, setActiveField] = useState<'btc' | 'fiat'>('btc');

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const vsCurrencies = CURRENCIES.map(c => c.code).join(',');
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${vsCurrencies}`);
      const data = await res.json();
      if (data?.bitcoin) { setRates(data.bitcoin); setLastUpdated(new Date()); }
      else setError(true);
    } catch { setError(true); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchRates(); const id = setInterval(fetchRates, 60000); return () => clearInterval(id); }, [fetchRates]);

  useEffect(() => {
    if (activeField !== 'btc' || !rates) return;
    const v = parseFloat(btcInput);
    if (!isNaN(v) && rates[selectedCurrency]) setFiatInput((v * rates[selectedCurrency]).toFixed(2));
    else setFiatInput('');
  }, [btcInput, selectedCurrency, rates, activeField]);

  useEffect(() => {
    if (activeField !== 'fiat' || !rates) return;
    const v = parseFloat(fiatInput);
    if (!isNaN(v) && rates[selectedCurrency]) setBtcInput((v / rates[selectedCurrency]).toFixed(8));
    else setBtcInput('');
  }, [fiatInput, selectedCurrency, rates, activeField]);

  useEffect(() => {
    if (!rates || activeField !== 'btc') return;
    const v = parseFloat(btcInput);
    if (!isNaN(v) && rates[selectedCurrency]) setFiatInput((v * rates[selectedCurrency]).toFixed(2));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCurrency, rates]);

  const selObj = CURRENCIES.find(c => c.code === selectedCurrency)!;
  const btcPrice = rates?.[selectedCurrency] ?? null;

  const inputStyle: React.CSSProperties = {
    background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 8,
    color: 'var(--foreground)', padding: '14px 16px', fontSize: 24, fontWeight: 700,
    width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'monospace',
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px', color: 'var(--foreground)', fontFamily: 'system-ui, sans-serif' }}>
      <AdBanner position="top" />

      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>&#8383; Conversor de Monedăs Bitcoin</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, marginBottom: 24 }}>
        Convierte Bitcoin a cualquier divisa mundial al instante con cotizaciones en tiempo real. Enter BTC or fiat amount &mdash; both fields sync automatically.
      </p>

      {/* Status Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '10px 16px', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: loading ? 'var(--muted)' : error ? 'var(--danger)' : 'var(--success)' }} />
          <span style={{ color: 'var(--muted)', fontSize: 13 }}>{loading ? 'Consultando cotizaciones...' : error ? 'Error al obtener tasas' : 'Cotizaciones en vivo'}</span>
        </div>
        {lastUpdated && <span style={{ color: 'var(--muted)', fontSize: 12 }}>Last updated: {lastUpdated.toLocaleTimeString()}</span>}
        <button onClick={fetchRates} style={{ marginLeft: 'auto', background: 'var(--accent)', color: '#000', border: 'none', borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
          &#8635; Actualizează Tasas
        </button>
      </div>

      {/* Converter Card */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
        {/* Currency Selector Pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {CURRENCIES.map(c => (
            <button key={c.code} onClick={() => setSelectedCurrency(c.code)} style={{
              background: selectedCurrency === c.code ? 'var(--accent)' : 'var(--background)',
              color: selectedCurrency === c.code ? '#000' : 'var(--foreground)',
              border: `1px solid ${selectedCurrency === c.code ? 'var(--accent)' : 'var(--card-border)'}`,
              borderRadius: 6, padding: '6px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 500,
            }}>{c.flag} {c.code.toUpperCase()}</button>
          ))}
        </div>

        {/* BTC Input */}
        <div style={{ marginBottom: 8 }}>
          <label style={{ color: 'var(--muted)', fontSize: 12, display: 'block', marginBottom: 6 }}>Bitcoin (BTC)</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--accent)', fontSize: 22, fontWeight: 700, pointerEvents: 'none' }}>&#8383;</span>
            <input type="number" value={btcInput} min="0" step="0.00000001" onChange={e => { setActiveField('btc'); setBtcInput(e.target.value); }} onFocus={() => setActiveField('btc')} style={{ ...inputStyle, paddingLeft: 42 }} placeholder="0.00000000" />
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '8px 0', color: 'var(--muted)', fontSize: 20 }}>&#8645;</div>

        {/* Fiat Input */}
        <div>
          <label style={{ color: 'var(--muted)', fontSize: 12, display: 'block', marginBottom: 6 }}>{selObj.name} ({selObj.code.toUpperCase()})</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: 18, pointerEvents: 'none' }}>{selObj.symbol}</span>
            <input type="number" value={fiatInput} min="0" onChange={e => { setActiveField('fiat'); setFiatInput(e.target.value); }} onFocus={() => setActiveField('fiat')} style={{ ...inputStyle, paddingLeft: 44 }} placeholder="0.00" />
          </div>
        </div>

        {/* Rate Display */}
        {btcPrice && (
          <div style={{ marginTop: 16, padding: '10px 14px', background: 'var(--background)', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ color: 'var(--muted)', fontSize: 13 }}>1 BTC = <strong style={{ color: 'var(--accent)' }}>{selObj.symbol}{fmtFiat(btcPrice, selectedCurrency)}</strong></span>
            <span style={{ color: 'var(--muted)', fontSize: 13 }}>1 {selObj.code.toUpperCase()} = <strong style={{ color: 'var(--foreground)' }}>&#8383; {fmtBTC(1 / btcPrice)}</strong></span>
          </div>
        )}
      </div>

      {/* All Currencies Table */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, overflow: 'hidden', marginBottom: 24 }}>
        <div style={{ padding: '14px 16px', fontWeight: 600, borderBottom: '1px solid var(--card-border)' }}>Cotizaciones en Todas las Monedăs {loading && <span style={{ color: 'var(--muted)', fontSize: 12, marginLeft: 8 }}>Updating...</span>}</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: 'var(--background)' }}>
                {['Currency', '1 BTC =', '$1,000 USD Worth', '1 BTC'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: h === 'Currency' ? 'left' : 'right', color: 'var(--muted)', fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CURRENCIES.map((c, i) => {
                const rate = rates?.[c.code];
                const usdRate = rates?.['usd'];
                const btcPer1000usd = usdRate ? 1000 / usdRate : null;
                const valueIn = rate && btcPer1000usd ? btcPer1000usd * rate : null;
                return (
                  <tr key={c.code} style={{ borderTop: '1px solid var(--card-border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)', cursor: 'pointer' }} onClick={() => setSelectedCurrency(c.code)}>
                    <td style={{ padding: '12px 14px' }}><span style={{ marginRight: 8 }}>{c.flag}</span><strong>{c.code.toUpperCase()}</strong><span style={{ color: 'var(--muted)', marginLeft: 6, fontSize: 12 }}>{c.name}</span></td>
                    <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', color: 'var(--accent)', fontWeight: 600 }}>{rate ? `${c.symbol}${fmtFiat(rate, c.code)}` : '...'}</td>
                    <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', color: 'var(--muted)', fontSize: 13 }}>{valueIn ? `${c.symbol}${fmtFiat(valueIn, c.code)}` : '...'}</td>
                    <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12 }}>&#8383; 1.00000000</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Conversiones Rápidas */}
      {rates && (
        <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, padding: 20, marginBottom: 24 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>Conversiones Rápidas &mdash; {selObj.flag} {selObj.code.toUpperCase()}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
            {[0.001, 0.01, 0.1, 0.5, 1, 5, 10].map(amount => (
              <div key={amount} style={{ background: 'var(--background)', borderRadius: 8, padding: '10px 14px', border: '1px solid var(--card-border)', cursor: 'pointer' }} onClick={() => { setActiveField('btc'); setBtcInput(String(amount)); }}>
                <div style={{ color: 'var(--muted)', fontSize: 11 }}>&#8383; {amount}</div>
                <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: 14, fontFamily: 'monospace' }}>{selObj.symbol}{fmtFiat(amount * (rates[selectedCurrency] ?? 0), selectedCurrency)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
</div>
  );
}
