const fs = require('fs');
const path = require('path');

const RU_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'ru', 'instrumenty');
const dirs = fs.readdirSync(RU_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Russian tools...`);

const russianDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Исключительно в информационных и образовательных целях. Не является финансовой или инвестиционной рекомендацией. Торговля криптовалютами сопряжена с высоким риском потери капитала.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(RU_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(RU_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Russian disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Исключительно в информационных') && !pageContent.includes('финансовой или инвестиционной')) {
      pageContent = pageContent.replace(
        /<RelatedToolsRu currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsRu currentSlug={SLUG} />\n${russianDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Введите адрес Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Введите цену покупки BTC"')
      .replace(/Live BTC Price/g, 'Текущая цена BTC')
      .replace(/Live BTC:/g, 'Текущая цена BTC:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Введите корректную сумму инвестиций.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Не удалось загрузить цены в реальном времени — результаты могут быть приблизительными.")')
      .replace(/>Refresh</g, '>Обновить<')
      .replace(/>🔄 Refresh</g, '>🔄 Обновить<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Маржа / Залог (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Фактическое кредитное плечо"')
      .replace(/>Results</g, '>Результаты<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Безубыток After Multiple Buys/g, 'Калькулятор Усреднения Криптовалюты — Точная Средняя Цена и Безубыток')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Цена ликвидации ({direction === 'long' ? 'Long (Покупка)' : 'Short (Продажа)'})")
      .replace(/\+25% de ganancia/g, '+25% прибыли')
      .replace(/\+50% de ganancia/g, '+50% прибыли')
      .replace(/GANANCIA NETA TOTAL/g, 'ИТОГОВАЯ ЧИСТАЯ ПРИБЫЛЬ')
      .replace(/PÉRDIDA NETA TOTAL/g, 'ИТОГОВЫЙ ЧИСТЫЙ УБЫТОК')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Ваша прибыль составляет +${fmt(Math.abs(breakEvenDist), 1)}%` : `📉 Нужно ещё ${fmt(Math.abs(breakEvenDist), 1)}% до безубытка`}")
      .replace(/↓ bajo la entrada/g, '↓ ниже точки входа')
      .replace(/↑ sobre la entrada/g, '↑ выше точки входа')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} прибыли')
      .replace(/>Publicidad</g, '>Реклама<')
      .replace(/>Publicidade</g, '>Реклама<')
      .replace(/>Publicité</g, '>Реклама<')
      .replace(/>Reklama</g, '>Реклама<')
      .replace(/Publicidad\b/g, 'Реклама');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Russian tools leaks and disclaimers.');
