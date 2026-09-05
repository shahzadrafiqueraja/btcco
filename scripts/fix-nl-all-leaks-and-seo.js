const fs = require('fs');
const path = require('path');

const NL_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'nl', 'tools');
const dirs = fs.readdirSync(NL_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Dutch tools...`);

const dutchDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Uitsluitend voor informatieve en educatieve doeleinden. Geen financieel of beleggingsadvies. Handelen in cryptocurrency brengt een aanzienlijk risico op kapitaalverlies met zich mee.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(NL_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(NL_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Dutch disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Uitsluitend voor informatieve') && !pageContent.includes('financieel of beleggingsadvies')) {
      pageContent = pageContent.replace(
        /<RelatedToolsNl currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsNl currentSlug={SLUG} />\n${dutchDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Voer Bitcoin-adres in..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Voer BTC-aankoopprijs in"')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, 'Vergelijk de koopkracht van Bitcoin met de inflatie van de Amerikaanse dollar (CPI). Bekijk exact hoeveel koopkracht de dollar heeft verloren versus de prestaties van BTC.')
      .replace(/Live BTC Price/g, 'Actuele BTC Koers')
      .replace(/Live BTC:/g, 'Actuele BTC Koers:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Voer een geldig inlegbedrag in.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Kon realtime koersen niet laden — resultaten zijn bij benadering.")')
      .replace(/>Refresh</g, '>Vernieuwen<')
      .replace(/>🔄 Refresh</g, '>🔄 Vernieuwen<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Marge / Onderpand (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Geïmpliceerde Hefboom"')
      .replace(/>Results</g, '>Resultaten<')
      .replace(/Berekenen your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Bereken je werkelijke gemiddelde aankoopprijs over meerdere crypto-aankopen. Vind je break-even prijs en bekijk je werkelijke winst en verlies. 100% gratis en zonder registratie.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Crypto Gemiddelde Aankoopprijs Calculator — Exacte Kostprijs en Break-Even na Meerdere Aankopen')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Liquidatieprijs ({direction === 'long' ? 'Long (Kopen)' : 'Short (Verkopen)'})")
      .replace(/\+25% de ganancia/g, '+25% winst')
      .replace(/\+50% de ganancia/g, '+50% winst')
      .replace(/GANANCIA NETA TOTAL/g, 'TOTALE NETTOWINST')
      .replace(/PÉRDIDA NETA TOTAL/g, 'TOTAAL NETTOVERLIES')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Je staat op +${fmt(Math.abs(breakEvenDist), 1)}% winst` : `📉 Nog ${fmt(Math.abs(breakEvenDist), 1)}% nodig tot break-even`}")
      .replace(/↓ bajo la entrada/g, '↓ onder de instap')
      .replace(/↑ sobre la entrada/g, '↑ boven de instap')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} winst')
      .replace(/>Publicidad</g, '>Advertentie<')
      .replace(/>Publicidade</g, '>Advertentie<')
      .replace(/>Publicité</g, '>Advertentie<')
      .replace(/Publicidad\b/g, 'Advertentie');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Dutch tools leaks and disclaimers.');
