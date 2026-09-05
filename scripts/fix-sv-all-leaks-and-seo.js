const fs = require('fs');
const path = require('path');

const SV_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'sv', 'verktyg');
const dirs = fs.readdirSync(SV_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Swedish tools...`);

const swedishDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Endast i informations- och utbildningssyfte. Utgör inte finansiell rådgivning eller investeringsrekommendation. Handel med kryptovalutor innebär betydande risk för kapitalförlust.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(SV_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(SV_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Swedish disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Endast i informations- och utbildningssyfte') && !pageContent.includes('finansiell rådgivning')) {
      pageContent = pageContent.replace(
        /<RelatedToolsSv currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsSv currentSlug={SLUG} />\n${swedishDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Ange Bitcoin-adress..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Ange BTC-köpkurs"')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, 'Jämför Bitcoins köpkraft mot den amerikanska dollarns inflation (KPI/CPI). Se exakt hur mycket köpkraft dollarn har förlorat jämfört med Bitcoins utveckling.')
      .replace(/Live BTC Price/g, 'Aktuellt BTC-pris')
      .replace(/Live BTC:/g, 'Aktuellt BTC-pris:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Ange ett giltigt investeringsbelopp.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Kunde inte läsa in realtidspriser — resultaten kan vara ungefärliga.")')
      .replace(/>Refresh</g, '>Uppdatera<')
      .replace(/>🔄 Refresh</g, '>🔄 Uppdatera<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Säkerhetskrav / Marginal (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Effektiv Hävstång"')
      .replace(/>Results</g, '>Resultat<')
      .replace(/Beräkna your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Beräkna ditt verkliga genomsnittliga inköpspris över flera kryptoköp. Hitta ditt nollresultat (break-even) och se din faktiska vinst/förlust. 100% gratis och utan registrering.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Krypto Snitta Ner Kalkylator — Exakt Anskaffningsvärde och Break-Even efter Flera Köp')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Likvideringspris ({direction === 'long' ? 'Long (Köp)' : 'Short (Sälj)'})")
      .replace(/\+25% de ganancia/g, '+25% vinst')
      .replace(/\+50% de ganancia/g, '+50% vinst')
      .replace(/GANANCIA NETA TOTAL/g, 'TOTAL NETTOVINST')
      .replace(/PÉRDIDA NETA TOTAL/g, 'TOTAL NETTOFÖRLUST')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Du har +${fmt(Math.abs(breakEvenDist), 1)}% i vinst` : `📉 Behöver ${fmt(Math.abs(breakEvenDist), 1)}% till för nollresultat (break-even)`}")
      .replace(/↓ bajo la entrada/g, '↓ under ingångskurs')
      .replace(/↑ sobre la entrada/g, '↑ över ingångskurs')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} vinst')
      .replace(/>Publicidad</g, '>Annons<')
      .replace(/>Publicidade</g, '>Annons<')
      .replace(/>Publicité</g, '>Annons<')
      .replace(/>Reklama</g, '>Annons<')
      .replace(/Publicidad\b/g, 'Annons');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Swedish tools leaks and disclaimers.');
