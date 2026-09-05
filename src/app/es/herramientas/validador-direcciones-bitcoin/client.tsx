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

  return { valid: false, type: "Unknown", network: "Unknown", info: "No parece ser una dirección válida de la red Bitcoin." };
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
            Publicidad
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
              placeholder="Introduce la dirección de Bitcoin..."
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
            Publicidad
</div>
</div>
</div>
</div>
  );
}
