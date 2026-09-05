const fs = require('fs');
const path = require('path');

const PL_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'pl', 'narzedzia');
const dirs = fs.readdirSync(PL_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Polish tools...`);

const polishDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Wyłącznie do celów informacyjnych i edukacyjnych. Nie stanowi porady finansowej ani inwestycyjnej. Handel kryptowalutami wiąże się ze znacznym ryzykiem utraty kapitału.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(PL_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(PL_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Polish disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Wyłącznie do celów informacyjnych') && !pageContent.includes('porady finansowej')) {
      pageContent = pageContent.replace(
        /<RelatedToolsPl currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsPl currentSlug={SLUG} />\n${polishDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Wprowadź adres Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Wprowadź cenę zakupu BTC"')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, 'Porównaj siłę nabywczą Bitcoina z inflacją dolara amerykańskiego (CPI). Zobacz dokładnie, ile siły nabywczej stracił dolar w porównaniu z wynikami BTC.')
      .replace(/Live BTC Price/g, 'Aktualna cena BTC')
      .replace(/Live BTC:/g, 'Aktualna cena BTC:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Wprowadź prawidłową kwotę inwestycji.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Nie udało się załadować cen w czasie rzeczywistym — wyniki mogą być przybliżone.")')
      .replace(/>Refresh</g, '>Odśwież<')
      .replace(/>🔄 Refresh</g, '>🔄 Odśwież<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Depozyt zabezpieczający (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Dźwignia efektywna"')
      .replace(/>Results</g, '>Wyniki<')
      .replace(/Oblicz your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Oblicz rzeczywisty średni koszt zakupu przy wielu transakcjach krypto. Znajdź próg rentowności i sprawdź swój realny zysk lub stratę. 100% za darmo i bez rejestracji.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Kalkulator Uśredniania Ceny Krypto — Dokładna Podstawa Kosztowa i Próg Rentowności')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Cena likwidacji ({direction === 'long' ? 'Długa / Long' : 'Krótka / Short'})")
      .replace(/\+25% de ganancia/g, '+25% zysku')
      .replace(/\+50% de ganancia/g, '+50% zysku')
      .replace(/GANANCIA NETA TOTAL/g, 'CAŁKOWITY ZYSK NETTO')
      .replace(/PÉRDIDA NETA TOTAL/g, 'CAŁKOWITA STRATA NETTO')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Masz +${fmt(Math.abs(breakEvenDist), 1)}% zysku` : `📉 Brakuje ${fmt(Math.abs(breakEvenDist), 1)}% do progu rentowności`}")
      .replace(/↓ bajo la entrada/g, '↓ poniżej wejścia')
      .replace(/↑ sobre la entrada/g, '↑ powyżej wejścia')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} zysku')
      .replace(/>Publicidad</g, '>Reklama<')
      .replace(/>Publicidade</g, '>Reklama<')
      .replace(/>Publicité</g, '>Reklama<')
      .replace(/Publicidad\b/g, 'Reklama');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Polish tools leaks and disclaimers.');
