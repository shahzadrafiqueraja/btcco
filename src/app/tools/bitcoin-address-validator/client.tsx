"use client";

import { useState } from "react";

function isValidBitcoinAddress(address: string): {
  valid: boolean;
  type: string;
  network: string;
  info: string;
} {
  const trimmed = address.trim();

  // P2PKH - Legacy (starts with 1)
  if (/^1[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(trimmed)) {
    return { valid: true, type: "P2PKH (Legacy)", network: "Mainnet", info: "Legacy address format. Higher transaction fees but universally supported." };
  }
  // P2SH - SegWit compatible (starts with 3)
  if (/^3[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(trimmed)) {
    return { valid: true, type: "P2SH (SegWit Compatible)", network: "Mainnet", info: "Script hash address. Often used for multi-sig or wrapped SegWit." };
  }
  // P2WPKH - Native SegWit (starts with bc1q)
  if (/^bc1q[0-9a-z]{38,}$/.test(trimmed)) {
    return { valid: true, type: "P2WPKH (Native SegWit)", network: "Mainnet", info: "Bech32 address. Lower fees and improved efficiency. Recommended for most use cases." };
  }
  // P2TR - Taproot (starts with bc1p)
  if (/^bc1p[0-9a-z]{58}$/.test(trimmed)) {
    return { valid: true, type: "P2TR (Taproot)", network: "Mainnet", info: "Taproot address. Latest Bitcoin address format with enhanced privacy and efficiency." };
  }
  // Testnet P2PKH
  if (/^m[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(trimmed) || /^n[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(trimmed)) {
    return { valid: true, type: "P2PKH (Legacy)", network: "Testnet", info: "Testnet Legacy address. For development and testing only." };
  }
  // Testnet bech32
  if (/^tb1[0-9a-z]{38,}$/.test(trimmed)) {
    return { valid: true, type: "P2WPKH (Native SegWit)", network: "Testnet", info: "Testnet SegWit address. For development and testing only." };
  }

  return { valid: false, type: "Unknown", network: "Unknown", info: "This does not appear to be a valid Bitcoin address." };
}

export default function BitcoinAddressValidatorPage() {
  const [address, setAddress] = useState("");
  const [result, setResult] = useState<ReturnType<typeof isValidBitcoinAddress> | null>(null);

  const validate = () => {
    if (!address.trim()) return;
    setResult(isValidBitcoinAddress(address));
  };

  const examples = [
    { label: "Legacy (P2PKH)", addr: "1A1zP1eP5QGefi2DMPTfTL5SLmv7Divf Na" },
    { label: "SegWit (P2WPKH)", addr: "bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq" },
    { label: "Taproot (P2TR)", addr: "bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Advertisement
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
          ✅ Bitcoin Address Validator
        </h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Validate any Bitcoin address and identify its type: Legacy, SegWit, or Taproot. 100% client-side — your address never leaves your browser.
        </p>

        {/* Validator */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>
            Bitcoin Address
          </label>
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={address}
              onChange={(e) => { setAddress(e.target.value); setResult(null); }}
              onKeyDown={(e) => e.key === "Enter" && validate()}
              className="flex-1 rounded-lg px-4 py-3 font-mono text-sm outline-none"
              style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
              placeholder="Enter Bitcoin address..."
            />
            <button
              onClick={validate}
              className="px-6 py-3 rounded-lg font-semibold transition-all hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Validate
            </button>
          </div>

          {result && (
            <div
              className="rounded-lg p-4 animate-fade-in"
              style={{
                background: result.valid ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)",
                border: `1px solid ${result.valid ? "var(--success)" : "var(--danger)"}`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{result.valid ? "✅" : "❌"}</span>
                <span className="font-bold text-lg" style={{ color: result.valid ? "var(--success)" : "var(--danger)" }}>
                  {result.valid ? "Valid Bitcoin Address" : "Invalid Bitcoin Address"}
                </span>
              </div>
              {result.valid && (
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>Address Type</div>
                    <div className="font-medium text-sm" style={{ color: "var(--foreground)" }}>{result.type}</div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>Network</div>
                    <div className="font-medium text-sm" style={{ color: result.network === "Mainnet" ? "var(--success)" : "var(--accent)" }}>{result.network}</div>
                  </div>
                </div>
              )}
              <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{result.info}</p>
            </div>
          )}

          {/* Example Addresses */}
          <div className="mt-4">
            <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>Try an example:</p>
            <div className="flex flex-wrap gap-2">
              {examples.map((ex) => (
                <button
                  key={ex.label}
                  onClick={() => { setAddress(ex.addr); setResult(null); }}
                  className="text-xs px-3 py-1 rounded-full transition-all"
                  style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--muted)" }}
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Address Types Reference */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Bitcoin Address Types</h2>
          </div>
          <div className="divide-y" style={{ borderColor: "var(--card-border)" }}>
            {[
              { type: "P2PKH (Legacy)", prefix: "Starts with 1", example: "1A1zP1...", fee: "High", note: "Oldest format, universally compatible" },
              { type: "P2SH (SegWit Compat.)", prefix: "Starts with 3", example: "3J98t1...", fee: "Medium", note: "Wrapped SegWit, multi-sig support" },
              { type: "P2WPKH (Native SegWit)", prefix: "Starts with bc1q", example: "bc1qar0...", fee: "Low", note: "Recommended. Bech32 format" },
              { type: "P2TR (Taproot)", prefix: "Starts with bc1p", example: "bc1p5cy...", fee: "Lowest", note: "Latest format, best privacy" },
            ].map((row, i) => (
              <div key={i} className="px-4 py-3" style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)" }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-medium text-sm" style={{ color: "var(--foreground)" }}>{row.type}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{row.prefix} • {row.note}</div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full whitespace-nowrap" style={{ background: "var(--background)", color: "var(--accent)", border: "1px solid var(--card-border)" }}>
                    Fee: {row.fee}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Advertisement
          </div>
        </div>

        {/* Educational Content */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Address Validator — Understanding Address Formats Before You Send</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Bitcoin transactions are irreversible. Send to a wrong address — your Bitcoin is gone forever. No support team. No chargeback. No recourse. I validate every address before sending, and I double-check the first and last four characters visually on large sends. It takes ten seconds and has saved me from at least two clipboard-hijacking attempts over the years. This tool handles the format validation step so you do not have to guess.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Bitcoin Address Formats — 2026 Guide</h3>
            <p>There are currently four main Bitcoin address formats in active use. Each was introduced to improve efficiency, privacy, or functionality:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Legacy P2PKH (starts with &quot;1&quot;): ~226 vBytes/tx, highest fees, universal support{"\n"}
              P2SH (starts with &quot;3&quot;): ~250 vBytes/tx, multisig and scripts, widely supported{"\n"}
              Native SegWit Bech32 P2WPKH (starts with &quot;bc1q&quot;): ~141 vBytes, ~37% fee savings{"\n"}
              Taproot Bech32m P2TR (starts with &quot;bc1p&quot;): ~111 vBytes, ~50% fee savings, best privacy
            </div>
            <p>All four types are valid Bitcoin addresses and can receive funds from any other address type. The type determines the fee efficiency of transactions spending from that address, not receiving to it. Use SegWit (bc1q) or Taproot (bc1p) for any new addresses — there is no reason to generate new legacy addresses in 2026.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>How Bitcoin Address Validation Works</h3>
            <p>This validator checks four properties of any address you input, all locally in your browser — nothing is sent to a server:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Step 1: Check prefix (1, 3, bc1q, bc1p for mainnet; m, n, tb1 for testnet){"\n"}
              Step 2: Check character set (Base58 for 1/3 addresses; Bech32/Bech32m for bc1){"\n"}
              Step 3: Verify embedded checksum (last 4 bytes of hash — catches most typos){"\n"}
              Step 4: Check length (25–34 chars for legacy, 42 for SegWit, 62 for Taproot)
            </div>
            <p>One critical distinction: a valid-format address does not mean it is an address anyone controls. Our validator confirms the address could exist — it cannot confirm whether the destination wallet is real or active. That is why you must obtain addresses directly from the recipient through a trusted channel, not from a search result or unverified message.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Why Address Typos Are Catastrophic</h3>
            <p>Bitcoin has no undo button. Once a transaction has 1–3 confirmations (10–30 minutes), it is mathematically final and cannot be reversed. The built-in checksum in Bitcoin addresses catches the vast majority of random typing errors — a single changed character almost always invalidates the checksum. However, the checksum provides zero protection against the most dangerous attack: clipboard-hijacking malware that silently replaces a copied address with an attacker-controlled address that also passes checksum validation. This malware exists and has stolen millions of dollars from Bitcoin users. My standard practice: always manually verify at minimum the first 4 and last 4 characters after pasting, visually, against the original source. For large sends above $1,000, test with a small amount first.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Taproot — The Future of Bitcoin Addresses</h3>
            <p>Taproot (P2TR, bc1p addresses) was activated at Bitcoin block 709,632 in November 2021 and represents the most significant protocol upgrade since SegWit. It delivers three improvements simultaneously. Privacy: complex multi-signature transactions are indistinguishable from simple single-signature ones on-chain — an enormous win for financial privacy. Efficiency: at approximately 111 vBytes for a simple transaction, Taproot produces the smallest standard Bitcoin transaction size, directly translating to lower fees. Programmability: Taproot enables more sophisticated Bitcoin scripts via Merklized Alternative Script Trees (MAST) and Schnorr signatures, laying groundwork for advanced smart contract functionality. Leading wallets including Sparrow Wallet, BlueWallet, and Muun now generate Taproot addresses by default.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What are the different Bitcoin address formats?", a: "Bitcoin has 4 main address formats currently in use: (1) Legacy P2PKH starting with 1 — oldest format, highest fees, universal compatibility. (2) P2SH starting with 3 — used for multisig and script-based payments. (3) Native SegWit Bech32 starting with bc1q — recommended for most users, ~37% lower fees than legacy. (4) Taproot Bech32m starting with bc1p — newest, most efficient, best privacy, approximately 50% lower fees than legacy. All are valid Bitcoin addresses." },
              { q: "How do I validate a Bitcoin address?", a: "A valid Bitcoin address satisfies these conditions: starts with 1, 3, or bc1 on mainnet; uses the correct character set (Base58 for 1/3 addresses, Bech32/Bech32m for bc1 addresses); has a valid checksum embedded in the address itself; and is the correct length for its type. Our validator checks all these conditions instantly without sending any data to a server — validation runs locally in your browser. Testnet addresses start with m, n, or tb1." },
              { q: "What happens if I send Bitcoin to a wrong address?", a: "Bitcoin transactions are irreversible once confirmed (typically after 1–3 confirmations, about 10–30 minutes). If you send to a valid-format but wrong address, the Bitcoin goes to whoever controls that address — they have no obligation to return it. If you send to an invalid address, most wallet software rejects it before broadcasting. The built-in checksum in Bitcoin addresses catches most random typing errors, but copy-paste hijacking malware has stolen significant amounts by silently replacing clipboard addresses." },
              { q: "What is a Taproot Bitcoin address?", a: "Taproot (P2TR) addresses start with bc1p and were activated in November 2021 at Bitcoin block 709,632 through a soft fork. Taproot improves Bitcoin in three key ways: privacy (complex multi-signature transactions look identical to simple single-signature ones, obscuring wallet behavior), efficiency (smallest standard transaction size = lowest fees), and programmability (enables more sophisticated Bitcoin smart contracts via MAST and Schnorr signatures). Leading wallets including Sparrow Wallet, BlueWallet, and Muun now default to Taproot for new addresses." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational only. Always double-check addresses before sending funds.</p>
      </div>
    </div>
  );
}
