const fs = require('fs');
const path = require('path');

const ID_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'id', 'alat');
const dirs = fs.readdirSync(ID_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Indonesian tools...`);

const indonesianDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Hanya untuk tujuan informasi dan edukasi. Bukan merupakan nasihat keuangan atau rekomendasi investasi. Perdagangan kripto memiliki risiko kehilangan modal yang tinggi.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(ID_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(ID_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Indonesian disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Hanya untuk tujuan informasi') && !pageContent.includes('nasihat keuangan')) {
      pageContent = pageContent.replace(
        /<RelatedToolsId currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsId currentSlug={SLUG} />\n${indonesianDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Masukkan alamat Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Masukkan harga beli BTC"')
      .replace(/Live BTC Price/g, 'Harga BTC Terkini')
      .replace(/Live BTC:/g, 'Harga BTC Terkini:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Masukkan jumlah investasi yang valid.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Gagal memuat harga real-time — hasil mungkin perkiraan.")')
      .replace(/>Refresh</g, '>Segarkan<')
      .replace(/>🔄 Refresh</g, '>🔄 Segarkan<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Margin / Jaminan (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Leverage Efektif"')
      .replace(/>Results</g, '>Hasil<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Kalkulator Average Down Kripto — Harga Rata-Rata Akurat & Titik Impas')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Harga Likuidasi ({direction === 'long' ? 'Long (Beli)' : 'Short (Jual)'})")
      .replace(/\+25% de ganancia/g, '+25% profit')
      .replace(/\+50% de ganancia/g, '+50% profit')
      .replace(/GANANCIA NETA TOTAL/g, 'TOTAL KEUNTUNGAN BERSIH')
      .replace(/PÉRDIDA NETA TOTAL/g, 'TOTAL KERUGIAN BERSIH')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Anda sedang profit +${fmt(Math.abs(breakEvenDist), 1)}%` : `📉 Butuh ${fmt(Math.abs(breakEvenDist), 1)}% lagi untuk balik modal (break-even)`}")
      .replace(/↓ bajo la entrada/g, '↓ di bawah harga masuk')
      .replace(/↑ sobre la entrada/g, '↑ di atas harga masuk')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} profit')
      .replace(/>Publicidad</g, '>Iklan<')
      .replace(/>Publicidade</g, '>Iklan<')
      .replace(/>Publicité</g, '>Iklan<')
      .replace(/>Reklama</g, '>Iklan<')
      .replace(/Publicidad\b/g, 'Iklan');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Indonesian tools leaks and disclaimers.');
