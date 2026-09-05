const fs = require('fs');
const path = require('path');

const RO_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'ro', 'instrumente');
const dirs = fs.readdirSync(RO_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Romanian tools...`);

const romanianDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Doar în scopuri informative și educaționale. Nu constituie consultanță financiară sau de investiții. Tranzacționarea criptomonedelor implică un risc semnificativ de pierdere a capitalului.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(RO_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(RO_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Romanian disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Doar în scopuri informative') && !pageContent.includes('consultanță financiară')) {
      pageContent = pageContent.replace(
        /<RelatedToolsRo currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsRo currentSlug={SLUG} />\n${romanianDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Introduceți adresa Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Introduceți prețul de achiziție al BTC"')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, 'Comparați puterea de cumpărare a Bitcoin cu inflația dolarului american (IPC/CPI). Vedeți exact câtă putere de cumpărare a pierdut dolarul în comparație cu performanța BTC.')
      .replace(/Live BTC Price/g, 'Preț BTC în timp real')
      .replace(/Live BTC:/g, 'Preț BTC în timp real:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Introduceți o sumă validă de investiție.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Nu s-au putut încărca prețurile în timp real — rezultatele pot fi aproximative.")')
      .replace(/>Refresh</g, '>Actualizează<')
      .replace(/>🔄 Refresh</g, '>🔄 Actualizează<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Marjă / Colateral (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Levier implicit"')
      .replace(/>Results</g, '>Rezultate<')
      .replace(/Calculează your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Calculați prețul mediu real de achiziție pentru mai multe tranzacții crypto. Aflați pragul de rentabilitate și vedeți profitul sau pierderea reală. 100% gratuit și fără înregistrare.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Calculator Scădere Preț Mediu Crypto — Cost Mediu Exact și Prag de Rentabilitate')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Preț de lichidare ({direction === 'long' ? 'Long (Cumpărare)' : 'Short (Vânzare)'})")
      .replace(/\+25% de ganancia/g, '+25% profit')
      .replace(/\+50% de ganancia/g, '+50% profit')
      .replace(/GANANCIA NETA TOTAL/g, 'PROFIT NET TOTAL')
      .replace(/PÉRDIDA NETA TOTAL/g, 'PIERDERE NETĂ TOTALĂ')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Ești pe profit cu +${fmt(Math.abs(breakEvenDist), 1)}%` : `📉 Mai ai nevoie de ${fmt(Math.abs(breakEvenDist), 1)}% pentru a atinge pragul de rentabilitate`}")
      .replace(/↓ bajo la entrada/g, '↓ sub intrare')
      .replace(/↑ sobre la entrada/g, '↑ deasupra intrării')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} profit')
      .replace(/>Publicidad</g, '>Publicitate<')
      .replace(/>Publicidade</g, '>Publicitate<')
      .replace(/>Publicité</g, '>Publicitate<')
      .replace(/>Reklama</g, '>Publicitate<')
      .replace(/Publicidad\b/g, 'Publicitate');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Romanian tools leaks and disclaimers.');
