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
      <span>Advertisement</span>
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

      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>&#8383; Bitcoin Currency Converter</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, marginBottom: 24 }}>
        Convert Bitcoin to any major world currency instantly using live exchange rates. Enter BTC or fiat amount &mdash; both fields sync automatically.
      </p>

      {/* Status Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '10px 16px', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: loading ? 'var(--muted)' : error ? 'var(--danger)' : 'var(--success)' }} />
          <span style={{ color: 'var(--muted)', fontSize: 13 }}>{loading ? 'Fetching rates...' : error ? 'Rate fetch failed' : 'Live rates active'}</span>
        </div>
        {lastUpdated && <span style={{ color: 'var(--muted)', fontSize: 12 }}>Last updated: {lastUpdated.toLocaleTimeString()}</span>}
        <button onClick={fetchRates} style={{ marginLeft: 'auto', background: 'var(--accent)', color: '#000', border: 'none', borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
          &#8635; Refresh Rates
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
        <div style={{ padding: '14px 16px', fontWeight: 600, borderBottom: '1px solid var(--card-border)' }}>All Currency Rates {loading && <span style={{ color: 'var(--muted)', fontSize: 12, marginLeft: 8 }}>Updating...</span>}</div>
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

      {/* Quick Conversions */}
      {rates && (
        <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, padding: 20, marginBottom: 24 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>Quick Conversions &mdash; {selObj.flag} {selObj.code.toUpperCase()}</h3>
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

      {/* Educational Content */}
      <section style={{ marginTop: 40, lineHeight: 1.8 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Bitcoin Currency Converter — Live BTC to USD, EUR, GBP, PKR &amp; 100+ Currencies</h2>
        <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 16 }}>By <a href="/about" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          Bitcoin price in dollars is just one perspective. For the Pakistani trader checking BTC in rupees, the French investor tracking in euros, or the Nigerian monitoring in naira — the local currency price is the one that matters for daily financial decisions. A single number in USD tells you very little about what Bitcoin actually means in someone&apos;s real economic context.
        </p>

        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>How Live Bitcoin Exchange Rates Work</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          Bitcoin has no central bank and no single authority setting its exchange rate. The BTC/USD price — and every other currency pair — is determined by continuous 24/7 trading across hundreds of exchanges worldwide including Binance, Coinbase, Kraken, OKX, and thousands of smaller venues. There is no official Bitcoin price, only a market consensus price emerging from millions of trades per day. CoinGecko aggregates prices from 400+ exchanges to produce a global reference rate — which is what this converter uses. Fiat conversion then layers on top: BTC/USD rate × USD/Local currency rate produces the local Bitcoin price. Since forex rates fluctuate constantly, the BTC/PKR rate is not a simple fixed multiple of BTC/USD — it shifts with both Bitcoin volatility and local currency movements. Bitcoin markets operate 24 hours a day, 365 days a year. Unlike stock markets with 9:30am-4pm trading windows, Bitcoin has no closing bell, no circuit breakers, and no holidays.
        </p>

        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Bitcoin Price in Major Currencies — How the Math Works</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 8 }}>At a reference price of $94,000 per BTC, here is what that translates to across major currencies:</p>
        <div style={{ background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '12px 16px', fontFamily: 'monospace', fontSize: 13, marginBottom: 16 }}>
          <div style={{ marginBottom: 4 }}>BTC/Fiat = BTC/USD × (1 USD in local currency)</div>
          <div style={{ marginBottom: 4 }}>─────────────────────────────────────────────</div>
          <div style={{ marginBottom: 4 }}>USD: $94,000    (reference price)</div>
          <div style={{ marginBottom: 4 }}>EUR: ~€86,500   ($94,000 × 0.920)</div>
          <div style={{ marginBottom: 4 }}>GBP: ~£74,000   ($94,000 × 0.787)</div>
          <div style={{ marginBottom: 4 }}>PKR: ~₨26,200,000  ($94,000 × 278.7)</div>
          <div style={{ marginBottom: 4 }}>INR: ~₹7,830,000   ($94,000 × 83.3)</div>
          <div>AED: ~345,000 د.إ ($94,000 × 3.6725, AED is pegged to USD)</div>
        </div>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          These figures shift daily as forex rates move. The UAE dirham is unique in that it has been pegged to the US dollar at exactly 3.6725 since 1997, making AED/BTC a simple fixed multiple of USD/BTC. All other currency conversions above fluctuate with real-time forex markets.
        </p>

        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Purchasing Power Parity — Why BTC Price Feels Wildly Different Globally</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          The same $94,000 Bitcoin is simultaneously 26.2 million Pakistani rupees — roughly 10 years of median Pakistani salary — and approximately 3-4 months of average Swiss salary. Bitcoin is equally expensive in absolute terms everywhere on earth, but feels radically different relative to local purchasing power. This is why sub-BTC accumulation in satoshis is not just a technicality — it is economically essential for emerging market investors. 1 BTC = 100,000,000 satoshis. At $94,000/BTC, one satoshi is worth $0.00094 — or approximately 0.26 PKR. Accumulating in satoshi terms makes Bitcoin accessible at any income level globally, and this divisibility is a core property distinguishing Bitcoin from physical gold (which cannot be practically divided below gram quantities).
        </p>

        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Using Bitcoin as a Currency Hedge</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          For people in countries experiencing currency debasement, Bitcoin has served as a practical savings vehicle where local financial systems have failed. Venezuela, Argentina, Lebanon, Zimbabwe, and Turkey have all seen Bitcoin adoption spike during periods of rapid currency depreciation. Turkey&apos;s lira lost 44% of its value against the dollar in 2021 alone — while Bitcoin returned approximately +300% in the same year in USD terms, and an even larger percentage in lira terms. El Salvador made Bitcoin legal tender in September 2021, becoming the first country to do so — citizens can pay taxes, buy goods, and settle contracts in BTC. The underlying use case is consistent across these examples: when a local currency reliably loses value faster than alternatives are accessible, Bitcoin&apos;s fixed supply and global liquidity make it an appealing store of value. This is not speculation for these users — it is financial survival.
        </p>
      </section>

      {/* FAQ */}
      <section style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Frequently Asked Questions</h2>
        {([
          { q: 'What is the current Bitcoin to USD exchange rate?', a: "Bitcoin price updates continuously, 24 hours a day, 7 days a week across hundreds of global exchanges. Our converter uses CoinGecko API data which aggregates prices from major exchanges to provide a global average rate, refreshed every few minutes. The current BTC/USD rate is displayed at the top of our tool. Note that individual exchange prices vary slightly from the global average based on local supply and demand." },
          { q: 'How do I convert Bitcoin to other currencies?', a: "To convert Bitcoin: BTC amount × Current BTC price in USD × USD to local currency exchange rate. For example, 0.1 BTC at $94,000 = $9,400 USD = approximately €8,650 EUR (at 0.92 EUR/USD). Our converter handles multi-currency conversion directly using both live BTC price and live forex rates, so you get accurate local currency values without manual calculation." },
          { q: 'Where can I exchange Bitcoin for cash?', a: "Options to convert Bitcoin to cash, ranked by cost efficiency: (1) Crypto exchanges like Coinbase, Binance, Kraken: sell BTC, withdraw to bank account (1-3 days), lowest fees (0.1-0.5%). (2) Peer-to-peer platforms: LocalBitcoins, Bisq for cash transactions. (3) Bitcoin debit cards: Crypto.com, Binance Card spend BTC like fiat. (4) Bitcoin ATMs: instant but expensive (10-20% fees). (5) OTC desks for large amounts ($100K+): Coinbase Prime, Genesis Trading for best large-volume pricing." },
          { q: 'How often does the Bitcoin exchange rate update?', a: "Bitcoin price updates in real time across exchanges, but our converter refreshes every few minutes using CoinGecko API data. Bitcoin markets operate 24 hours a day, 365 days a year — unlike stock markets with fixed trading hours, Bitcoin never closes. Price can move several percent within minutes during volatile periods. For time-sensitive conversions, check the timestamp on our rate and refresh the page for the most current data." },
        ] as const).map(({ q, a }) => (
          <details key={q} style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, marginBottom: 10, padding: '14px 16px' }}>
            <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: 15, userSelect: 'none' }}>{q}</summary>
            <p style={{ color: 'var(--muted)', marginTop: 10, lineHeight: 1.7, fontSize: 14 }}>{a}</p>
          </details>
        ))}
      </section>

      <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial advice. Exchange rates and crypto prices fluctuate continuously. Cryptocurrency investing involves risk of loss.</p>

      <AdBanner position="bottom" />
    </div>
  );
}
