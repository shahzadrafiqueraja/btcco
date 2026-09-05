'use client';

import { useState, useCallback } from 'react';

interface Unit { id: string; name: string; abbreviation: string; btcPerUnit: number; unitsPerBTC: number; description: string; namedAfter: string; color: string; }

const UNITS: Unit[] = [
  { id: 'btc', name: 'Bitcoin', abbreviation: 'BTC', btcPerUnit: 1, unitsPerBTC: 1, description: 'The base unit of the Bitcoin network. The fundamental denomination defined in the original protocol.', namedAfter: 'Named by Satoshi Nakamoto in the original October 2008 whitepaper "Bitcoin: A Peer-to-Peer Electronic Cash System."', color: '#f7931a' },
  { id: 'mbtc', name: 'Millibitcoin', abbreviation: 'mBTC', btcPerUnit: 0.001, unitsPerBTC: 1_000, description: 'One thousandth of a Bitcoin (1/1,000 BTC). Widely used in early payment systems when BTC was valued under $100.', namedAfter: 'Derived from the SI prefix "milli" (10\u207B\u00B3). Used by early Bitcoin payment processors like BitPay in 2012-2014.', color: '#e96a19' },
  { id: 'ubtc', name: 'Microbitcoin / Bit', abbreviation: '\u03BCBTC / bit', btcPerUnit: 0.000001, unitsPerBTC: 1_000_000, description: 'One millionth of a Bitcoin (1/1,000,000 BTC). Also called a "bit" \u2014 a unit popularized to make BTC feel more approachable.', namedAfter: 'The "bit" naming was proposed by Coinbase in June 2014 to address psychological barriers as BTC prices rose past $1,000.', color: '#d95c10' },
  { id: 'finney', name: 'Finney', abbreviation: 'Finney', btcPerUnit: 0.0001, unitsPerBTC: 10_000, description: 'One ten-thousandth of a Bitcoin (1/10,000 BTC). Named in honor of cryptography pioneer Hal Finney.', namedAfter: 'Hal Finney (1956\u20132014) received the first Bitcoin transaction \u2014 10 BTC from Satoshi Nakamoto on January 12, 2009. A legendary cypherpunk, PGP developer, and early Bitcoin contributor who mined block 70 alongside Nakamoto.', color: '#c94d07' },
  { id: 'satoshi', name: 'Satoshi', abbreviation: 'sat', btcPerUnit: 0.00000001, unitsPerBTC: 100_000_000, description: 'The smallest indivisible unit of Bitcoin (1/100,000,000 BTC). One hundred million satoshis = exactly 1 BTC.', namedAfter: "Named after Satoshi Nakamoto \u2014 Bitcoin's pseudonymous creator whose real identity remains unknown. The satoshi was defined in the original Bitcoin source code. At $100,000/BTC, 1 sat = $0.001.", color: '#3fb950' },
  { id: 'nakamoto', name: 'Nakamoto', abbreviation: 'Nakamoto', btcPerUnit: 0.00000001, unitsPerBTC: 100_000_000, description: 'An alternate name for the satoshi \u2014 also 1/100,000,000 BTC. Pays tribute to the same creator.', namedAfter: "Satoshi Nakamoto \u2014 the name (likely a pseudonym) used by Bitcoin's creator(s) from 2008\u20132011, after which they vanished. Approximately 1 million BTC believed to be in Nakamoto wallets has never moved.", color: '#a67c00' },
];

function AdBanner({ position }: { position: 'top' | 'bottom' }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '12px 20px', textAlign: 'center', color: 'var(--muted)', fontSize: 13, margin: position === 'top' ? '0 0 24px' : '24px 0 0' }}>
      <span>Advertisement</span>
    </div>
  );
}

function fmtDisplay(btcValue: number, unit: Unit): string {
  const value = btcValue / unit.btcPerUnit;
  if (value === 0) return '0';
  if (value >= 1e15) return value.toExponential(6);
  if (unit.id === 'btc') return value.toFixed(8);
  if (unit.id === 'mbtc') return value.toFixed(5);
  if (unit.id === 'ubtc') return value.toFixed(2);
  if (unit.id === 'finney') return value.toFixed(4);
  return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

function fmtTable(value: number): string {
  if (value === 0) return '0';
  if (value >= 1e12) return value.toExponential(4);
  return value.toLocaleString('en-US', { maximumFractionDigits: 8 });
}

export default function CryptoUnitConverterPage() {
  const [btcValue, setBtcValue] = useState<number>(1);
  const [inputs, setInputs] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    UNITS.forEach(u => { init[u.id] = fmtDisplay(1, u); });
    return init;
  });
  const [focusedUnit, setFocusedUnit] = useState<string | null>(null);

  const handleChange = useCallback((unitId: string, rawValue: string) => {
    const unit = UNITS.find(u => u.id === unitId)!;
    const numericValue = parseFloat(rawValue.replace(/,/g, '')) || 0;
    const newBTC = numericValue * unit.btcPerUnit;
    setBtcValue(newBTC);
    const newInputs: Record<string, string> = {};
    UNITS.forEach(u => { newInputs[u.id] = u.id === unitId ? rawValue : fmtDisplay(newBTC, u); });
    setInputs(newInputs);
  }, []);

  const handleReset = () => {
    setBtcValue(1);
    const init: Record<string, string> = {};
    UNITS.forEach(u => { init[u.id] = fmtDisplay(1, u); });
    setInputs(init);
  };

  const inputStyle: React.CSSProperties = {
    background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 6,
    color: 'var(--foreground)', padding: '10px 14px', fontSize: 18, fontWeight: 600,
    width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'monospace', transition: 'border-color 0.15s',
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px', color: 'var(--foreground)', fontFamily: 'system-ui, sans-serif' }}>
      <AdBanner position="top" />

      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>&#128290; Bitcoin Unit Converter</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, marginBottom: 24 }}>
        Convert between all Bitcoin denominations instantly. Enter any unit &mdash; BTC, mBTC, bits, satoshis, Finney, or Nakamoto &mdash; and all others sync in real time.
      </p>

      {/* Converter */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontWeight: 600, fontSize: 16 }}>Enter any denomination &mdash; all others update instantly</span>
          <button onClick={handleReset} style={{ background: 'var(--background)', color: 'var(--muted)', border: '1px solid var(--card-border)', borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontSize: 13 }}>Reset to 1 BTC</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {UNITS.map(unit => (
            <div key={unit.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ minWidth: 170, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: unit.color, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{unit.abbreviation}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 11 }}>{unit.name}</div>
                </div>
              </div>
              <input
                type="number" value={inputs[unit.id]} min="0" step="any"
                onChange={e => handleChange(unit.id, e.target.value)}
                onFocus={() => setFocusedUnit(unit.id)}
                onBlur={() => setFocusedUnit(null)}
                style={{ ...inputStyle, borderColor: focusedUnit === unit.id ? unit.color : 'var(--card-border)', boxShadow: focusedUnit === unit.id ? `0 0 0 2px ${unit.color}22` : 'none' }}
                placeholder="0"
              />
              <div style={{ minWidth: 90, textAlign: 'right', color: 'var(--muted)', fontSize: 12, fontFamily: 'monospace' }}>
                1 BTC = {fmtTable(unit.unitsPerBTC)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reference Table */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, overflow: 'hidden', marginBottom: 24 }}>
        <div style={{ padding: '14px 16px', fontWeight: 600, borderBottom: '1px solid var(--card-border)' }}>Unit Reference Table</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: 'var(--background)' }}>
                {['Unit', 'Abbreviation', 'BTC Value', 'Units per BTC', 'Current Input'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: h === 'Unit' || h === 'Abbreviation' ? 'left' : 'right', color: 'var(--muted)', fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {UNITS.map((unit, i) => (
                <tr key={unit.id} style={{ borderTop: '1px solid var(--card-border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                  <td style={{ padding: '11px 14px', fontWeight: 600 }}><span style={{ color: unit.color, marginRight: 8 }}>&bull;</span>{unit.name}</td>
                  <td style={{ padding: '11px 14px', fontFamily: 'monospace', color: 'var(--muted)' }}>{unit.abbreviation}</td>
                  <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'monospace', color: 'var(--accent)', fontSize: 12 }}>{unit.btcPerUnit.toFixed(8)} BTC</td>
                  <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'monospace' }}>{fmtTable(unit.unitsPerBTC)}</td>
                  <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'monospace', fontWeight: 600 }}>{inputs[unit.id]} {unit.abbreviation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Unit History Cards */}
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>The Story Behind Each Unit</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
          {UNITS.filter(u => u.id !== 'nakamoto').map(unit => (
            <div key={unit.id} style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, padding: 16, borderTop: `3px solid ${unit.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{unit.name}</div>
                  <div style={{ color: unit.color, fontFamily: 'monospace', fontSize: 12 }}>{unit.abbreviation}</div>
                </div>
                <div style={{ background: 'var(--background)', borderRadius: 6, padding: '4px 8px', fontSize: 11, color: 'var(--muted)', fontFamily: 'monospace' }}>&divide; {fmtTable(unit.unitsPerBTC)}</div>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.6, marginBottom: 8 }}>{unit.description}</p>
              <p style={{ color: 'var(--muted)', fontSize: 12, lineHeight: 1.5, borderTop: '1px solid var(--card-border)', paddingTop: 8, fontStyle: 'italic' }}>{unit.namedAfter}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Scale */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10, padding: 20, marginBottom: 24 }}>
        <h3 style={{ fontWeight: 600, marginBottom: 16, fontSize: 15 }}>Visual Scale (logarithmic &mdash; relative to 1 BTC)</h3>
        {UNITS.filter(u => u.id !== 'nakamoto').map(unit => {
          const logScale = Math.log10(unit.unitsPerBTC);
          const maxLog = 8;
          const widthPct = Math.max(4, (logScale / maxLog) * 100);
          return (
            <div key={unit.id} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: 'var(--muted)' }}>{unit.abbreviation}</span>
                <span style={{ fontSize: 12, fontFamily: 'monospace', color: unit.color }}>1 BTC = {fmtTable(unit.unitsPerBTC)} {unit.abbreviation}</span>
              </div>
              <div style={{ background: 'var(--background)', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                <div style={{ width: `${widthPct}%`, height: '100%', background: unit.color, borderRadius: 4 }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Educational Content */}
      <section style={{ marginTop: 40, lineHeight: 1.8 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: 'var(--accent)' }}>Bitcoin Denominations: Complete Guide to BTC, mBTC, Bits &amp; Satoshis (2026)</h2>
        <p style={{ fontSize: 12, marginBottom: 16, color: 'var(--muted)' }}>By <a href="/about" style={{ color: 'var(--accent)' }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          Bitcoin was designed from the beginning to be far more divisible than any traditional currency.
          While the US Dollar has 2 decimal places (cents), the Euro 2, and most fiat currencies stop there,
          Bitcoin supports <strong style={{ color: 'var(--foreground)' }}>8 decimal places</strong> &mdash; giving it 100 million base units (satoshis) per coin.
          This level of divisibility was a deliberate design choice by Satoshi Nakamoto to ensure Bitcoin could function as a currency
          at any price level, whether BTC is worth $1 or $10,000,000.
        </p>
        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Why 8 Decimal Places?</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          Satoshi Nakamoto encoded 8 decimal places into the Bitcoin protocol as an integer-based system: all balances are stored internally as whole numbers of satoshis.
          This eliminates floating-point precision errors that plague traditional software handling decimal values.
          The choice of 100 million satoshis per BTC provides enough granularity for microtransactions even at very high BTC valuations.
          At $1,000,000/BTC, 1 satoshi would be worth 1/100th of a US cent &mdash; still suitable for micropayments.
          The Lightning Network extends this further by routing payments in millisatoshis (1/1000th of a sat), though these are accounting units only and cannot be settled on-chain.
        </p>
        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Hal Finney: A Bitcoin Pioneer</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          Harold Thomas Finney II was a cryptographer and computer scientist who became one of Bitcoin's most important early contributors.
          Before Bitcoin, Finney developed Reusable Proof of Work (RPOW) in 2004 &mdash; a concept remarkably similar to Bitcoin's own proof-of-work mechanism.
          On January 12, 2009, just days after Bitcoin launched, Finney received 10 BTC from Satoshi Nakamoto in the first-ever Bitcoin transaction (block 170).
          He was so committed to Bitcoin that he continued contributing code and responding to forum posts after being diagnosed with ALS in 2009,
          even as the disease progressively paralyzed him &mdash; using eye-tracking software to type in his final months.
          Finney passed away on August 28, 2014, having left a Bitcoin future in trusted hands. His preserved cryonics remains stand as a testament to his forward-thinking worldview.
          The <strong style={{ color: 'var(--foreground)' }}>Finney unit</strong> (0.0001 BTC = 10,000 satoshis) was named by the community in his honor.
        </p>
        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>Satoshi Nakamoto: The Mystery Creator</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          The name "Satoshi Nakamoto" is believed to be a pseudonym. The name itself is Japanese &mdash; "Satoshi" meaning "clear-thinking, quick-witted"; "Nakamoto" meaning "central origin" &mdash;
          though the creator's nationality, age, and identity remain unknown.
          Nakamoto communicated via email, forum posts on Bitcointalk, and code commits from October 2008 until April 2011, then went silent permanently.
          In their final message, they handed maintainership of Bitcoin to developer Gavin Andresen.
          The wallets associated with Nakamoto contain approximately 1.1 million BTC &mdash; worth over $100 billion at recent prices &mdash; that has never moved, which most researchers take as evidence that Nakamoto is either dead, unable to access the keys, or deliberately abstaining.
          Prominent figures theorized to be Nakamoto include Hal Finney (ruled out by evidence), Nick Szabo (creator of "Bit Gold" &mdash; a direct precursor to Bitcoin), and others.
          The mystery remains one of the most fascinating puzzles in modern technology history.
        </p>
        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, marginTop: 20 }}>The "Stack Sats" Philosophy</h3>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
          A movement within the Bitcoin community advocates for thinking and accumulating in satoshis rather than whole BTC.
          The phrase <strong style={{ color: 'var(--foreground)' }}>"Stack Sats"</strong> (accumulate satoshis) reflects this philosophy &mdash;
          particularly important for people in countries where purchasing even 0.001 BTC requires significant savings.
          At $100,000/BTC, earning 1,000 sats/day (worth $1) through Lightning-enabled apps, games, or work is within reach for anyone globally.
          This "sats standard" thinking democratizes Bitcoin participation and mirrors how people in poor countries think in fractional dollar terms.
          Many Lightning wallets now display balances exclusively in satoshis, and the community increasingly uses satoshi as the primary unit of account for everyday transactions.
        </p>
      </section>

      {/* FAQ */}
      <section style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Frequently Asked Questions</h2>
        {([
          { q: 'How many satoshis are there in total?', a: "Bitcoin's hard cap is exactly 21,000,000 BTC. Since each BTC = 100,000,000 satoshis, the total satoshi supply is 2,100,000,000,000,000 (2.1 quadrillion). Of these, approximately 19.8 million BTC (1.98 quadrillion sats) have been mined as of 2024, with the remainder to be issued through block rewards until ~2140. A small percentage (estimated 3-4 million BTC) is permanently lost due to lost private keys, early mining before coins had value, and Satoshi's unmoved holdings." },
          { q: 'Is the Finney the same as 0.0001 BTC?', a: 'Yes, exactly. 1 Finney = 0.0001 BTC = 100 microbitcoin = 10,000 satoshis. This unit saw occasional use in early Bitcoin communities to honor Hal Finney but never achieved widespread adoption in commerce or software. Most modern wallets and exchanges denominate balances in BTC or satoshis. The Finney remains culturally significant as a tribute to one of Bitcoin\'s most important contributors.' },
          { q: 'Can Bitcoin be divided further than a satoshi?', a: 'On Bitcoin\'s base layer (Layer 1), the satoshi is the minimum indivisible unit. Transactions cannot specify sub-satoshi amounts. However, the Lightning Network (Layer 2) operates in millisatoshis (msat = 0.001 sat) for routing precision. These are accounting units used within payment channels but cannot be settled on-chain \u2014 closing a Lightning channel rounds amounts to the nearest satoshi. Future protocol upgrades could theoretically enable sub-satoshi units, but this would require significant consensus changes.' },
          { q: 'Why do some sources list different conversion values for the same units?', a: "The Bitcoin community has never fully standardized sub-unit naming. The 'Finney' unit is community-created and appears in some sources as 10,000 sats (0.0001 BTC) and occasionally in other non-standard definitions. The BTC, mBTC, \u03BCBTC, and satoshi are the most consistently defined. The 'bit' (= 1 \u03BCBTC = 0.000001 BTC = 100 satoshis) has been formally proposed but not universally adopted. Our converter uses the most widely accepted definitions based on Bitcointalk community standards and major exchange implementations." },
          { q: 'Which unit should I use when sending or receiving Bitcoin?', a: "For on-chain transactions, most wallets display amounts in BTC (8 decimal places) or satoshis. For small amounts (under ~$10), satoshis are increasingly preferred for clarity: '5,000 sats' is clearer than '0.00005 BTC'. The Lightning Network uses satoshis natively. For large amounts (buying property, institutional transfers), BTC is standard. When in doubt, your wallet will handle the conversion automatically \u2014 focus on the fiat equivalent and let the software manage BTC denomination." },
        ] as const).map(({ q, a }) => (
          <details key={q} style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, marginBottom: 10, padding: '14px 16px' }}>
            <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: 15, userSelect: 'none' }}>{q}</summary>
            <p style={{ color: 'var(--muted)', marginTop: 10, lineHeight: 1.7, fontSize: 14 }}>{a}</p>
          </details>
        ))}
      </section>

      <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial advice. Always verify blockchain transaction amounts and recipient addresses carefully. Cryptocurrency transactions are irreversible.</p>

      <AdBanner position="bottom" />
    </div>
  );
}
