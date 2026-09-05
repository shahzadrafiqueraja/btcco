const fs = require('fs');
const path = require('path');

const UK_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'uk', 'instrumenty');
const dirs = fs.readdirSync(UK_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Ukrainian tools...`);

const ukrainianDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Виключно в інформаційних та освітніх цілях. Не є фінансовою або інвестиційною порадою. Торгівля криптовалютами пов'язана з високим ризиком втрати капіталу.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(UK_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(UK_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Ukrainian disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Виключно в інформаційних') && !pageContent.includes('фінансовою або інвестиційною')) {
      pageContent = pageContent.replace(
        /<RelatedToolsUk currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsUk currentSlug={SLUG} />\n${ukrainianDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Введіть адресу Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Введіть ціну купівлі BTC"')
      .replace(/Live BTC Price/g, 'Поточна ціна BTC')
      .replace(/Live BTC:/g, 'Поточна ціна BTC:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Введіть коректну суму інвестицій.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Не вдалося завантажити ціни в реальному часі — результати можуть бути приблизними.")')
      .replace(/>Refresh</g, '>Оновити<')
      .replace(/>🔄 Refresh</g, '>🔄 Оновити<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Маржа / Застава (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Фактичне кредитне плече"')
      .replace(/>Results</g, '>Результати<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Безубыток After Multiple Buys/g, 'Калькулятор Усереднення Криптовалюти — Точна Середня Ціна та Беззбитковість')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Ціна ліквідації ({direction === 'long' ? 'Long (Купівля)' : 'Short (Продаж)'})")
      .replace(/\+25% de ganancia/g, '+25% прибутку')
      .replace(/\+50% de ganancia/g, '+50% прибутку')
      .replace(/GANANCIA NETA TOTAL/g, 'ЗАГАЛЬНИЙ ЧИСТИЙ ПРИБУТОК')
      .replace(/PÉRDIDA NETA TOTAL/g, 'ЗАГАЛЬНИЙ ЧИСТИЙ ЗБИТОК')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Ваш прибуток становить +${fmt(Math.abs(breakEvenDist), 1)}%` : `📉 Потрібно ще ${fmt(Math.abs(breakEvenDist), 1)}% до беззбитковості`}")
      .replace(/↓ bajo la entrada/g, '↓ нижче точки входу')
      .replace(/↑ sobre la entrada/g, '↑ вище точки входу')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} прибутку')
      .replace(/>Publicidad</g, '>Реклама<')
      .replace(/>Publicidade</g, '>Реклама<')
      .replace(/>Publicité</g, '>Реклама<')
      .replace(/Publicidad\b/g, 'Реклама');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Ukrainian tools leaks and disclaimers.');
