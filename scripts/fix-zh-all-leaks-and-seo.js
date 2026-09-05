const fs = require('fs');
const path = require('path');

const ZH_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'zh', 'gongju');
const dirs = fs.readdirSync(ZH_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Chinese tools...`);

const chineseDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ 仅供信息参考与教育用途，不构成任何投资或财务建议。加密货币交易具有高风险，可能导致本金完全损失。
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(ZH_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(ZH_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Chinese disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('仅供信息参考与教育用途') && !pageContent.includes('财务建议')) {
      pageContent = pageContent.replace(
        /<RelatedToolsZh currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsZh currentSlug={SLUG} />\n${chineseDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="输入比特币地址..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="输入买入时的BTC价格"')
      .replace(/Live BTC Price/g, '实时 BTC 价格')
      .replace(/Live BTC:/g, '实时 BTC 价格:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("请输入有效的定投金额。")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("无法加载实时价格 — 结果可能为估算值。")')
      .replace(/>Refresh</g, '>刷新<')
      .replace(/>🔄 Refresh</g, '>🔄 刷新<')
      .replace(/Margin \/ Collateral \(USD\)/g, '保证金 / 抵押品 (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "实际杠杆率"')
      .replace(/>Results</g, '>计算结果<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, '加密货币补仓均价计算器 — 精准持仓成本与保本价')
      .replace(/Liquidation Price \(\{direction\}\)/g, "强平清算价 ({direction === 'long' ? '多单 (做多)' : '空单 (做空)'})")
      .replace(/>Pérdida</g, '>亏损<')
      .replace(/Pérdida Máxima \(Margen Aislado\)/g, '最大亏损（逐仓保证金）')
      .replace(/Pérdida máxima:/g, '最大亏损：')
      .replace(/Pérdida Máxima/g, '最大亏损')
      .replace(/Ganancia Potencial/g, '潜在收益')
      .replace(/Ganancia 每日/g, '每日收益')
      .replace(/Ganancia 每月/g, '每月收益')
      .replace(/↓ bajo la entrada/g, '↓ 低于开仓价')
      .replace(/↑ sobre la entrada/g, '↑ 高于开仓价')
      .replace(/\(\{risk\}% of account\)/g, '（账户资金的 {risk}%）')
      .replace(/>Publicidad</g, '>广告<')
      .replace(/>Publicidade</g, '>广告<')
      .replace(/>Publicité</g, '>广告<')
      .replace(/Publicidad\b/g, '广告');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Chinese tools leaks and disclaimers.');
