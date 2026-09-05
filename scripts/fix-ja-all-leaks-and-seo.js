const fs = require('fs');
const path = require('path');

const JA_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'ja', 'tsuru');
const dirs = fs.readdirSync(JA_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Japanese tools...`);

const japaneseDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ 本ツールは情報提供および教育のみを目的としており、金融アドバイスや投資推奨を構成するものではありません。暗号資産取引には元本を失う高いリスクが伴います。
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(JA_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(JA_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Japanese disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('情報提供および教育のみを目的') && !pageContent.includes('金融アドバイス')) {
      pageContent = pageContent.replace(
        /<RelatedToolsJa currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsJa currentSlug={SLUG} />\n${japaneseDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="ビットコインアドレスを入力..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="購入時のBTC価格を入力"')
      .replace(/Live BTC Price/g, 'リアルタイムBTC価格')
      .replace(/Live BTC:/g, 'リアルタイムBTC価格:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("有効な投資額を入力してください。")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("リアルタイム価格を取得できませんでした。結果は概算です。")')
      .replace(/>Refresh</g, '>更新<')
      .replace(/>🔄 Refresh</g, '>🔄 更新<')
      .replace(/Margin \/ Collateral \(USD\)/g, '証拠金 / コラテラル (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "実効レバレッジ"')
      .replace(/>Results</g, '>計算結果<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, '暗号資産 難平（ナンピン）平均取得単価計算機 — 正確な簿価と損益分岐点')
      .replace(/Liquidation Price \(\{direction\}\)/g, "強制決済（ロスカット）価格 ({direction === 'long' ? 'ロング（買い）' : 'ショート（売り）'})")
      .replace(/Pérdida Máxima \(Margen Aislado\)/g, '最大損失額（分離マージン）')
      .replace(/Pérdida máxima:/g, '最大損失額:')
      .replace(/Pérdida Máxima/g, '最大損失額')
      .replace(/Ganancia Potencial/g, '潜在利益')
      .replace(/↓ bajo la entrada/g, '↓ エントリー価格の下')
      .replace(/↑ sobre la entrada/g, '↑ エントリー価格の上')
      .replace(/\(\{risk\}% of account\)/g, '（口座資金の{risk}%）')
      .replace(/>Publicidad</g, '>広告<')
      .replace(/>Publicidade</g, '>広告<')
      .replace(/>Publicité</g, '>広告<')
      .replace(/Publicidad\b/g, '広告');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Japanese tools leaks and disclaimers.');
