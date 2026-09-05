const fs = require('fs');
const path = require('path');

const FR_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'fr', 'outils');
const dirs = fs.readdirSync(FR_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

const englishWords = [
  /\bCalculate\b/i,
  /\bBuy Price\b/i,
  /\bSell Price\b/i,
  /\bInvestment Amount\b/i,
  /\bTrading Details\b/i,
  /\bTrade Details\b/i,
  /\bCurrent Holdings\b/i,
  /\bProfit\b/i,
  /\bLoss\b/i,
  /\bResults\b/i,
  /\bOverview\b/i,
  /\bSummary\b/i,
  /\bBreak-even\b/i,
  /\bShare these results\b/i,
  /\bLink copied\b/i,
  /\bAdvertisement\b/i,
  /\bElectricity Cost\b/i,
  /\bPower Consumption\b/i,
  /\bPool Fee\b/i,
  /\bCost Basis\b/i,
  /\bAverage Down\b/i,
  /\bFuture Value\b/i,
  /\bPurchasing Power\b/i,
  /\bPrice Scenarios\b/i,
  /\bAll-Time High\b/i,
  /\bRecovery Timeline\b/i,
  /\bStaking APY\b/i,
  /\bLiquidation Price\b/i,
  /\bLeverage\b/i,
  /\bMargin\b/i,
  /\bStop Loss\b/i,
  /\bTake Profit\b/i,
  /\bEnter \w+/i,
  /\bCompare Bitcoin\b/i,
  /\bProject the future\b/i,
  /\bCoin\b/i,
  /\bLive\b/i,
  /\bRefresh\b/i,
  /\bDisclaimer\b/i,
  /\bEstimated\b/i
];

let totalRealLeaks = 0;
const leaksByTool = {};

dirs.forEach(slug => {
  const clientPath = path.join(FR_TOOLS_DIR, slug, 'client.tsx');
  if (!fs.existsSync(clientPath)) return;
  const content = fs.readFileSync(clientPath, 'utf-8');
  const lines = content.split('\n');

  const toolLeaks = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('import ') || trimmed.startsWith('interface ') || trimmed.startsWith('type ')) return;

    const jsxMatches = line.match(/>([^<>{}]*[a-zA-Z]{3,}[^<>{}]*)</g);
    const placeholderMatches = line.match(/placeholder=["']([^"']+)["']/g);
    const propMatches = line.match(/\b(?:label|title|error|text|placeholder):\s*["']([^"']+)["']/g);
    const stringCallMatches = line.match(/(?:setError|alert|confirm)\(["']([^"']+)["']/g);

    const candidates = [];
    if (jsxMatches) jsxMatches.forEach(m => candidates.push(m.slice(1, -1).trim()));
    if (placeholderMatches) placeholderMatches.forEach(m => candidates.push(m));
    if (propMatches) propMatches.forEach(m => candidates.push(m));
    if (stringCallMatches) stringCallMatches.forEach(m => candidates.push(m));

    candidates.forEach(cand => {
      if (cand === 'BTC' || cand === 'USD' || cand === 'EUR' || cand === 'ETH' || cand === 'SOL' || cand === 'BNB' || cand === 'ADA') return;
      if (cand === 'CoinGecko' || cand === 'Binance' || cand === 'Coinbase' || cand === 'Kraken' || cand === 'Koinly') return;
      if (cand === 'Total' || cand === 'total' || cand === 'TOTAL') return;
      if (cand.includes('Prix') || cand.includes('Gain') || cand.includes('Perte') || cand.includes('Résultat') || cand.includes('Achat') || cand.includes('Vente') || cand.includes('Total') || cand.includes('Frais') || cand.includes('Montant')) {
        if (!/\b(Buy Price|Sell Price|Investment Amount|Trading Details|Trade Details|Results|Break-Even|Compare|purchasing power|Project|Calculate|Enter|Advertisement|Share these results|Link copied)\b/i.test(cand)) {
          return;
        }
      }

      for (const p of englishWords) {
        if (p.test(cand)) {
          toolLeaks.push({ line: idx + 1, text: cand });
          break;
        }
      }
    });
  });

  if (toolLeaks.length > 0) {
    leaksByTool[slug] = toolLeaks;
    totalRealLeaks += toolLeaks.length;
  }
});

console.log(`Total real user-facing English leaks found in French: ${totalRealLeaks} across ${Object.keys(leaksByTool).length} tools.\n`);
for (const [slug, leaks] of Object.entries(leaksByTool)) {
  console.log(`\nTool: [${slug}] (${leaks.length} leaks):`);
  leaks.forEach(l => console.log(`  L${l.line}: ${l.text}`));
}
