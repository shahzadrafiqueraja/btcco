const fs = require('fs');
const path = require('path');

const PT_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'pt', 'ferramentas');
const dirs = fs.readdirSync(PT_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Portuguese tools...`);

const portugueseDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Apenas para fins informativos e educacionais. Não constitui consultoria financeira ou de investimento. A negociação de criptomoedas envolve alto risco de perda de capital.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(PT_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(PT_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Portuguese disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Apenas para fins informativos') && !pageContent.includes('consultoria financeira')) {
      pageContent = pageContent.replace(
        /<RelatedToolsPt currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsPt currentSlug={SLUG} />\n${portugueseDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Digite o endereço Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Digite o preço de compra do BTC"')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, 'Compare o poder de compra do Bitcoin com a inflação do dólar americano (IPCA/CPI). Veja exatamente quanto poder de compra o dólar perdeu em relação ao desempenho do BTC.')
      .replace(/Live BTC Price/g, 'Preço do BTC em Tempo Real')
      .replace(/Live BTC:/g, 'Preço do BTC em Tempo Real:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Digite um valor de investimento válido.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Não foi possível carregar os preços em tempo real — os resultados podem ser aproximados.")')
      .replace(/>Refresh</g, '>Atualizar<')
      .replace(/>🔄 Refresh</g, '>🔄 Atualizar<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Margem / Colateral (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Alavancagem Implícita"')
      .replace(/>Results</g, '>Resultados<')
      .replace(/Calcular your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Calcule seu custo médio real em várias compras de cripto. Encontre seu preço de equilíbrio e acompanhe seu lucro ou prejuízo real. 100% gratuito e sem cadastro.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Ponto de Equilíbrio After Multiple Buys/g, 'Calculadora de Preço Médio Cripto — Custo Médio Exato e Ponto de Equilíbrio Após Múltiplas Compras')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Preço de Liquidação ({direction === 'long' ? 'Long (Compra)' : 'Short (Venda)'})")
      .replace(/\+25% de ganancia/g, '+25% de lucro')
      .replace(/\+50% de ganancia/g, '+50% de lucro')
      .replace(/GANANCIA NETA TOTAL/g, 'LUCRO LÍQUIDO TOTAL')
      .replace(/PÉRDIDA NETA TOTAL/g, 'PREJUÍZO LÍQUIDO TOTAL')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Você está com +${fmt(Math.abs(breakEvenDist), 1)}% de lucro` : `📉 Faltam ${fmt(Math.abs(breakEvenDist), 1)}% para atingir o ponto de equilíbrio`}")
      .replace(/↓ bajo la entrada/g, '↓ abaixo da entrada')
      .replace(/↑ sobre la entrada/g, '↑ acima da entrada')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} de lucro')
      .replace(/>Publicidad</g, '>Publicidade<')
      .replace(/Publicidad\b/g, 'Publicidade');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Portuguese tools leaks and disclaimers.');
