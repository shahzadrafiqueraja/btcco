const fs = require('fs');
const path = require('path');

const IT_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'it', 'strumenti');
const dirs = fs.readdirSync(IT_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Italian tools...`);

const italianDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Solo a scopo informativo ed educativo. Non costituisce consulenza finanziaria o di investimento. Il trading di criptovalute comporta un elevato rischio di perdita di capitale.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(IT_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(IT_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Italian disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Solo a scopo informativo') && !pageContent.includes('consulenza finanziaria')) {
      pageContent = pageContent.replace(
        /<RelatedToolsIt currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsIt currentSlug={SLUG} />\n${italianDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Inserisci l\'indirizzo Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Inserisci il prezzo di acquisto di BTC"')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, "Confronta il potere d'acquisto di Bitcoin con l'inflazione del dollaro USA (CPI). Scopri quanto potere d'acquisto ha perso il dollaro rispetto all'andamento di BTC.")
      .replace(/Live BTC Price/g, 'Prezzo BTC in Tempo Reale')
      .replace(/Live BTC:/g, 'Prezzo BTC in Tempo Reale:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Inserisci un importo di investimento valido.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Impossibile caricare i prezzi in tempo reale — i risultati potrebbero essere approssimativi.")')
      .replace(/>Refresh</g, '>Aggiorna<')
      .replace(/>🔄 Refresh</g, '>🔄 Aggiorna<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Margine / Collaterale (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Leva Implicita"')
      .replace(/>Results</g, '>Risultati<')
      .replace(/Calcola your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Calcola il tuo vero prezzo medio di carico su più acquisti crypto. Trova il prezzo di pareggio e visualizza il tuo P&L reale. 100% gratuito e senza registrazione.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Calcolatore Prezzo Medio Crypto — Costo Medio Effettivo e Pareggio Dopo Più Acquisti')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Prezzo di Liquidazione ({direction === 'long' ? 'Long (Acquisto)' : 'Short (Vendita)'})")
      .replace(/\+25% de ganancia/g, '+25% di profitto')
      .replace(/\+50% de ganancia/g, '+50% di profitto')
      .replace(/GANANCIA NETA TOTAL/g, 'PROFITTO NETTO TOTALE')
      .replace(/PÉRDIDA NETA TOTAL/g, 'PERDITA NETTA TOTALE')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Sei in profitto del +${fmt(Math.abs(breakEvenDist), 1)}%` : `📉 Manca il ${fmt(Math.abs(breakEvenDist), 1)}% per il pareggio`}")
      .replace(/↓ bajo la entrada/g, "↓ sotto l'entrata")
      .replace(/↑ sobre la entrada/g, "↑ sopra l'entrata")
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} di profitto')
      .replace(/>Publicidad</g, '>Pubblicità<')
      .replace(/>Publicidade</g, '>Pubblicità<')
      .replace(/Publicidad\b/g, 'Pubblicità');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Italian tools leaks and disclaimers.');
