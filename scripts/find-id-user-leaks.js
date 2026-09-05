const fs = require('fs');
const path = require('path');

const ID_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'id', 'alat');
const dirs = fs.readdirSync(ID_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

const englishRegexes = [
  /\bCalculate\b/i,
  /\bBuy Price\b/i,
  /\bSell Price\b/i,
  /\bInvestment Amount\b/i,
  /\bTrading Details\b/i,
  /\bTrade Details\b/i,
  /\bCurrent Holdings\b/i,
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
  /\bLiquidation Price\b/i,
  /\bLive BTC Price\b/i,
  /\bLive BTC:\b/i,
  /\bAdd Coin:\b/i,
  /\bResults\b/i,
  /\bRefresh\b/i,
  /\bEnter Bitcoin address\b/i,
  /\bEnter BTC price\b/i,
  /\bMargin \/ Collateral\b/i,
  /\bImplied Leverage\b/i,
  /\bEndgültige Margin\b/i,
  /\bErforderliche Margin\b/i,
  /\bPublicidad\b/i,
  /\bPublicité\b/i,
  /\bPublicidade\b/i,
  /\bReklama\b/i,
  /\bGanancia\b/i,
  /\bPérdida\b/i
];

let totalLeaks = 0;
let toolsWithLeaks = 0;
let details = [];

dirs.forEach(slug => {
  const clientPath = path.join(ID_TOOLS_DIR, slug, 'client.tsx');
  if (!fs.existsSync(clientPath)) return;

  const content = fs.readFileSync(clientPath, 'utf-8');
  const lines = content.split('\n');
  let toolLeaks = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('import ') || trimmed.startsWith('export type')) {
      return;
    }

    const matchUserFacing = line.match(/>([^<]+)</);
    const matchPlaceholder = line.match(/placeholder=["']([^"']+)["']/);
    const matchLabel = line.match(/label:\s*["']([^"']+)["']/);
    const matchSetError = line.match(/setError\(["']([^"']+)["']/);
    const matchTitle = line.match(/title:\s*["']([^"']+)["']/);

    const userFacingSnippets = [
      matchUserFacing ? matchUserFacing[1] : '',
      matchPlaceholder ? matchPlaceholder[1] : '',
      matchLabel ? matchLabel[1] : '',
      matchSetError ? matchSetError[1] : '',
      matchTitle ? matchTitle[1] : ''
    ].filter(Boolean);

    for (const text of userFacingSnippets) {
      if (slug === 'kalkulator-average-down-kripto' && text.includes('Average Down')) continue;
      for (const regex of englishRegexes) {
        if (regex.test(text)) {
          toolLeaks.push({
            lineNum: idx + 1,
            text: text.trim(),
            regex: regex.toString()
          });
          break;
        }
      }
    }
  });

  if (toolLeaks.length > 0) {
    toolsWithLeaks++;
    totalLeaks += toolLeaks.length;
    details.push({ slug, toolLeaks });
  }
});

console.log(`Total real user-facing English/foreign leaks found in Indonesian: ${totalLeaks} across ${toolsWithLeaks} tools.\n`);
details.forEach(({ slug, toolLeaks }) => {
  console.log(`Tool: [${slug}] (${toolLeaks.length} leaks):`);
  toolLeaks.forEach(l => console.log(`  L${l.lineNum}: ${l.text}`));
  console.log('');
});
