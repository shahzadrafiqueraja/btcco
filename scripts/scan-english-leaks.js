const fs = require("fs");
const path = require("path");

function getFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFiles(filePath, fileList);
    } else if (filePath.endsWith(".tsx") || filePath.endsWith(".ts")) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const files = getFiles("src/app/es");

// Look for common English words that indicate untranslated UI
const englishPatterns = [
  /\bCalculate\b/i,
  /\bBuy Price\b/i,
  /\bSell Price\b/i,
  /\bInvestment\b/i,
  /\bEnter \w+/i,
  /\bInitial\b/i,
  /\bCurrent\b/i,
  /\bHolding\b/i,
  /\bProfit\b/i,
  /\bLoss\b/i,
  /\bResults\b/i,
  /\bTotal\b/i,
  /\bAmount\b/i,
  /\bPrice\b/i,
  /\bAnnual\b/i,
  /\bReturn\b/i,
  /\bTarget\b/i,
  /\bDaily\b/i,
  /\bWeekly\b/i,
  /\bMonthly\b/i,
  /\bYearly\b/i,
  /\bYears\b/i,
  /\bMonths\b/i,
  /\bDays\b/i,
  /\bFee\b/i,
  /\bFees\b/i,
  /\bBreak-Even\b/i,
  /\bOverview\b/i,
  /\bSummary\b/i,
  /\bChart\b/i,
  /\bTable\b/i,
  /\bBreakdown\b/i,
  /\bAverage\b/i,
  /\bShare\b/i,
  /\bCopy\b/i,
  /\bCopied\b/i,
  /\bExport\b/i,
  /\bDownload\b/i,
  /\bSettings\b/i,
  /\bAdvanced\b/i,
  /\bDisclaimer\b/i,
  /\bLoading\b/i,
  /\bFailed\b/i,
  /\bRetry\b/i,
  /\bLive\b/i,
  /\bEstimated\b/i,
  /\bBalance\b/i,
  /\bReward\b/i,
  /\bDifficulty\b/i,
  /\bHashrate\b/i,
  /\bPower\b/i,
  /\bElectricity\b/i,
  /\bCost\b/i,
  /\bNet\b/i,
  /\bGross\b/i,
  /\bGain\b/i,
  /\bPortfolio\b/i,
  /\bAllocation\b/i,
  /\bRebalance\b/i,
  /\bTax\b/i,
  /\bTaxes\b/i,
  /\bRate\b/i,
  /\bBracket\b/i,
  /\bIncome\b/i,
  /\bShort-term\b/i,
  /\bLong-term\b/i,
  /\bCapital\b/i,
  /\bPosition\b/i,
  /\bLeverage\b/i,
  /\bMargin\b/i,
  /\bLiquidation\b/i,
  /\bEntry\b/i,
  /\bExit\b/i,
  /\bStop Loss\b/i,
  /\bTake Profit\b/i,
  /\bStaking\b/i,
  /\bYield\b/i,
  /\bCompound\b/i,
  /\bFuture Value\b/i,
  /\bCAGR\b/i,
  /\bInflation\b/i,
  /\bPurchasing Power\b/i,
  /\bWhat if\b/i,
  /\bGoal\b/i,
  /\bMillionaire\b/i,
  /\bPercentile\b/i,
  /\bWealth\b/i,
  /\bRetirement\b/i,
  /\bWithdrawal\b/i,
  /\bExchange\b/i,
  /\bMaker\b/i,
  /\bTaker\b/i,
  /\bATM\b/i,
  /\bAddress\b/i,
  /\bValidator\b/i,
  /\bValid\b/i,
  /\bInvalid\b/i,
  /\bRainbow\b/i,
  /\bStock-to-Flow\b/i,
  /\bModel\b/i,
  /\bHalving\b/i,
  /\bCountdown\b/i,
  /\bBlock\b/i,
  /\bSats\b/i,
  /\bConverter\b/i,
  /\bCalculator\b/i,
  /\bEstimator\b/i,
  /\bIndex\b/i,
  /\bFear\b/i,
  /\bGreed\b/i,
  /\bNeutral\b/i,
  /\bExtreme\b/i
];

console.log(`Scanning ${files.length} files in src/app/es...`);
let totalLeaks = 0;
const leaksByFile = {};

for (const file of files) {
  if (file.includes("page.tsx")) continue; // page.tsx is already clean
  const content = fs.readFileSync(file, "utf-8");
  const lines = content.split("\n");
  const fileLeaks = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Ignore imports, CSS class names, comments
    if (line.trim().startsWith("import ")) continue;
    if (line.trim().startsWith("//")) continue;
    if (line.trim().startsWith("/*")) continue;

    // Check if line contains user-facing JSX text with English patterns
    // e.g. >...< or label="..." or placeholder="..."
    const jsxTextMatches = line.match(/>([^<>{}]*[a-zA-Z]{3,}[^<>{}]*)</g);
    const placeholderMatches = line.match(/placeholder=["']([^"']+)["']/g);
    const labelPropMatches = line.match(/\blabel:\s*["']([^"']+)["']/g);
    const titleMatches = line.match(/\btitle=["']([^"']+)["']/g);

    const checkStr = (str) => {
      // Check against english patterns
      for (const p of englishPatterns) {
        if (p.test(str)) {
          return true;
        }
      }
      return false;
    };

    if (jsxTextMatches) {
      for (const m of jsxTextMatches) {
        const text = m.slice(1, -1).trim();
        if (text && checkStr(text) && !text.includes("BTC") && !text.includes("USD") && !text.includes("EUR")) {
          fileLeaks.push({ line: i + 1, text });
        }
      }
    }
    if (placeholderMatches) {
      for (const m of placeholderMatches) {
        const text = m;
        if (checkStr(text)) {
          fileLeaks.push({ line: i + 1, text });
        }
      }
    }
    if (labelPropMatches) {
      for (const m of labelPropMatches) {
        const text = m;
        if (checkStr(text)) {
          fileLeaks.push({ line: i + 1, text });
        }
      }
    }
  }

  if (fileLeaks.length > 0) {
    leaksByFile[file] = fileLeaks;
    totalLeaks += fileLeaks.length;
  }
}

console.log(`Found ${totalLeaks} potential English text leaks across ${Object.keys(leaksByFile).length} files.`);
for (const [f, leaks] of Object.entries(leaksByFile).slice(0, 15)) {
  console.log(`\nFile: ${f} (${leaks.length} leaks)`);
  for (const l of leaks.slice(0, 5)) {
    console.log(`  L${l.line}: ${l.text}`);
  }
}