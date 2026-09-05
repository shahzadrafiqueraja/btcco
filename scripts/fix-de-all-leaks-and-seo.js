const fs = require('fs');
const path = require('path');

const DE_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'de', 'werkzeuge');
const dirs = fs.readdirSync(DE_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} German tools...`);

const germanDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Nur zu Informations- und Bildungszwecken. Keine Anlage- oder Finanzberatung. Der Handel mit Kryptowährungen birgt ein hohes Verlustrisiko für Ihr Kapital.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(DE_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(DE_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include German disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Nur zu Informations- und Bildungszwecken') && !pageContent.includes('Finanzberatung')) {
      pageContent = pageContent.replace(
        /<RelatedToolsDe currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsDe currentSlug={SLUG} />\n${germanDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Bitcoin-Adresse eingeben..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Kaufpreis in USD eingeben"')
      .replace(/Live countdown to the next Bitcoin halving event — block 1,050,000 \(~April 2028\)\./g, 'Live-Countdown zum nächsten Bitcoin-Halving — Block 1.050.000 (~April 2028).')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, 'Vergleichen Sie die Kaufkraft von Bitcoin mit der US-Dollar-Inflation (VPI). Sehen Sie, wie viel Kaufkraft der Dollar verloren hat und wie sich BTC im Vergleich entwickelt hat.')
      .replace(/Live BTC Price/g, 'Aktueller Bitcoin-Preis')
      .replace(/See where Bitcoin's current price sits on the Rainbow Chart price cycle model\. Updated with live prices\./g, 'Sehen Sie, wo der aktuelle Bitcoin-Kurs im Rainbow-Chart-Modell liegt. Aktualisiert mit Live-Preisen.')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Bitte einen gültigen Sparbetrag eingeben.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Echtzeitpreise konnten nicht geladen werden — Ergebnisse sind Näherungswerte.")')
      .replace(/>Refresh</g, '>Aktualisieren<')
      .replace(/>🔄 Refresh</g, '>🔄 Aktualisieren<')
      .replace(/Enter any denomination &mdash; all others update instantly/g, 'Geben Sie eine beliebige Einheit ein &mdash; alle anderen aktualisieren sich sofort')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Margin / Sicherheitsleistung (USD)')
      .replace(/>Coin</g, '>Kryptowährung<')
      .replace(/Leverage: <span/g, 'Hebel: <span')
      .replace(/Add Coin:/g, 'Coin hinzufügen:')
      .replace(/label: "Implied Leverage"/g, 'label: "Effektiver Hebel"')
      .replace(/>Results</g, '>Ergebnisse<')
      .replace(/Live BTC:/g, 'Live BTC-Kurs:')
      .replace(/Berechnen your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Berechnen Sie Ihre tatsächliche Kostenbasis über mehrere Krypto-Käufe hinweg. Ermitteln Sie Ihren Break-Even-Kurs und Ihren realen Gewinn oder Verlust. Komplett kostenlos und ohne Registrierung.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Krypto Verbilligen Rechner — Exakte Kostenbasis und Gewinnschwelle nach Nachkäufen')
      .replace(/label: 'Break-Even-Analyse'/g, 'label: "Gewinnschwellen-Analyse (Break-Even)"')
      .replace(/>Break-Even-Analyse</g, '>Gewinnschwellen-Analyse (Break-Even)<')
      .replace(/Strom-Break-Even-Kurs/g, 'Strom-Gewinnschwelle');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing German tools leaks and disclaimers.');
