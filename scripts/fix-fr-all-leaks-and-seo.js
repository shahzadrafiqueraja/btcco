const fs = require('fs');
const path = require('path');

const FR_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'fr', 'outils');
const dirs = fs.readdirSync(FR_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} French tools...`);

const frenchDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ À des fins informatives et éducatives uniquement. Ne constitue pas un conseil financier ou en investissement. Le trading de cryptomonnaies comporte un risque important de perte en capital.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(FR_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(FR_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include French disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('À des fins informatives et éducatives uniquement') && !pageContent.includes('conseil financier')) {
      pageContent = pageContent.replace(
        /<RelatedToolsFr currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsFr currentSlug={SLUG} />\n${frenchDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Entrez l\'adresse Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Entrez le prix d\'achat du BTC"')
      .replace(/Live countdown to the next Bitcoin halving event — block 1,050,000 \(~April 2028\)\./g, 'Compte à rebours en direct du prochain halving Bitcoin — bloc 1 050 000 (~avril 2028).')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, "Comparez le pouvoir d'achat du Bitcoin à l'inflation du dollar américain (IPC). Découvrez exactement combien de pouvoir d'achat le dollar a perdu par rapport aux performances du BTC.")
      .replace(/Live BTC Price/g, 'Prix du BTC en direct')
      .replace(/Live BTC:/g, 'Prix du BTC en direct :')
      .replace(/See where Bitcoin's current price sits on the Rainbow Chart price cycle model\. Updated with live prices\./g, 'Visualisez la position actuelle du prix du Bitcoin sur le modèle de cycle Rainbow Chart. Mis à jour en direct.')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Veuillez entrer un montant d\'investissement valide.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Impossible de charger les prix en direct — les résultats peuvent être approximatifs.")')
      .replace(/>Refresh</g, '>Actualiser<')
      .replace(/>🔄 Refresh</g, '>🔄 Actualiser<')
      .replace(/Enter any denomination &mdash; all others update instantly/g, 'Entrez n\'importe quelle unité &mdash; toutes les autres se mettent à jour instantanément')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Marge / Collatéral (USD)')
      .replace(/>Coin</g, '>Crypto<')
      .replace(/Leverage: <span/g, 'Effet de levier : <span')
      .replace(/Add Coin:/g, 'Ajouter une crypto :')
      .replace(/label: "Implied Leverage"/g, 'label: "Effet de levier implicite"')
      .replace(/>Results</g, '>Résultats<')
      .replace(/Calculer your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, "Calculez votre coût de base réel sur plusieurs achats de crypto. Trouvez votre seuil de rentabilité et visualisez vos gains et pertes réels. 100% gratuit et sans inscription.")
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Seuil de rentabilité After Multiple Buys/g, 'Calculateur de Moyenne à la Baisse Crypto — Coût de Base Réel et Seuil de Rentabilité')
      .replace(/Kursbewegung/g, 'Variation du cours')
      .replace(/Leveraged Move/g, 'Variation avec levier')
      .replace(/Endgültige Margin/g, 'Marge finale')
      .replace(/Apalancamiento/g, 'Effet de levier')
      .replace(/Erforderliche Margin/g, 'Marge requise')
      .replace(/Pérdida Máxima \(Margen Aislado\)/g, 'Perte maximale (Marge isolée)')
      .replace(/% del Saldo en Riesgo/g, '% du solde à risque');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing French tools leaks and disclaimers.');
