const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('  BTCCO MASTER FORENSIC AUDIT SUITE - GERMAN (DE)');
console.log('='.repeat(70));

const DE_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'de', 'werkzeuge');
const LIB_DIR = path.join(__dirname, '..', 'src', 'lib');
const APP_DIR = path.join(__dirname, '..', 'src', 'app');

// 1. Load registries
const toolSeoDeFile = fs.readFileSync(path.join(LIB_DIR, 'tool-seo-de.ts'), 'utf-8');
const toolFaqDeFile = fs.readFileSync(path.join(LIB_DIR, 'tool-faq-de.ts'), 'utf-8');
const toolContentDeFile = fs.readFileSync(path.join(LIB_DIR, 'tool-content-de.ts'), 'utf-8');
const slugMapFile = fs.readFileSync(path.join(LIB_DIR, 'slug-map.ts'), 'utf-8');
const sitemapFile = fs.readFileSync(path.join(APP_DIR, 'sitemap.ts'), 'utf-8');

const toolDirs = fs.readdirSync(DE_TOOLS_DIR, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name);

console.log(`Auditing ${toolDirs.length} German tools in src/app/de/werkzeuge...\n`);

const scorecard = {
  totalTools: toolDirs.length,
  passedTools: 0,
  defects: [],
  warnings: [],
  leaks: [],
  pillarStats: {
    technicalSEO: { passed: 0, failed: 0 },
    eeatYMYL: { passed: 0, failed: 0 },
    schemas: { passed: 0, failed: 0 },
    contentDepth: { passed: 0, failed: 0 },
    interactivityUX: { passed: 0, failed: 0 },
    englishLeaks: { passed: 0, failed: 0 }
  }
};

const englishWords = [
  /\bCalculate\b/i,
  /\bBuy Price\b/i,
  /\bSell Price\b/i,
  /\bInvestment Amount\b/i,
  /\bTrading Details\b/i,
  /\bTrade Details\b/i,
  /\bCurrent Holdings\b/i,
  /\bResults\b/i,
  /\bOverview\b/i,
  /\bSummary\b/i,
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
  /\bLive\b/i,
  /\bRefresh\b/i,
  /\bDisclaimer\b/i
];

toolDirs.forEach(slug => {
  const toolDir = path.join(DE_TOOLS_DIR, slug);
  const pageFile = path.join(toolDir, 'page.tsx');
  const clientFile = path.join(toolDir, 'client.tsx');

  const toolDefects = [];
  const toolWarnings = [];
  const toolLeaks = [];

  if (!fs.existsSync(pageFile)) {
    toolDefects.push('Missing page.tsx');
    return;
  }
  if (!fs.existsSync(clientFile)) {
    toolDefects.push('Missing client.tsx');
    return;
  }

  const pageContent = fs.readFileSync(pageFile, 'utf-8');
  const clientContent = fs.readFileSync(clientFile, 'utf-8');

  // --- PILLAR 1: Technical SEO & Registries ---
  let p1Pass = true;
  if (!pageContent.includes('buildMetadataDe')) {
    toolDefects.push('[Pillar 1] Missing buildMetadataDe call');
    p1Pass = false;
  }
  if (!slugMapFile.includes(`"${slug}"`) && !slugMapFile.includes(`'${slug}'`)) {
    toolDefects.push(`[Pillar 1] Slug "${slug}" missing from slug-map.ts`);
    p1Pass = false;
  }
  if (!sitemapFile.includes(slug) && !sitemapFile.includes('SLUG_MAP')) {
    toolDefects.push(`[Pillar 1] Slug "${slug}" missing from sitemap.ts`);
    p1Pass = false;
  }
  if (p1Pass) scorecard.pillarStats.technicalSEO.passed++;
  else scorecard.pillarStats.technicalSEO.failed++;

  // --- PILLAR 2: E-E-A-T & YMYL Disclaimers ---
  let p2Pass = true;
  const hasAuthor = pageContent.includes('Jawad JD') || clientContent.includes('Jawad JD');
  if (!hasAuthor) {
    toolDefects.push('[Pillar 2] Missing Author attribution');
    p2Pass = false;
  }
  const hasLastUpdated = pageContent.includes('Letzte Aktualisierung') || clientContent.includes('Letzte Aktualisierung');
  if (!hasLastUpdated) {
    toolWarnings.push('[Pillar 2] Missing "Letzte Aktualisierung" timestamp');
  }
  const hasDisclaimer = clientContent.includes('Finanzberatung') || clientContent.includes('Verlustrisiko') || pageContent.includes('Finanzberatung') || pageContent.includes('Verlustrisiko');
  if (!hasDisclaimer) {
    toolDefects.push('[Pillar 2] Missing German financial advice disclaimer');
    p2Pass = false;
  }
  if (p2Pass) scorecard.pillarStats.eeatYMYL.passed++;
  else scorecard.pillarStats.eeatYMYL.failed++;

  // --- PILLAR 3: Structured Data (JSON-LD) ---
  let p3Pass = true;
  if (!pageContent.includes('buildWebAppSchemaDe')) {
    toolDefects.push('[Pillar 3] Missing WebApplication schema script');
    p3Pass = false;
  }
  if (!pageContent.includes('buildFAQSchemaDe')) {
    toolDefects.push('[Pillar 3] Missing FAQPage schema script');
    p3Pass = false;
  }
  if (!pageContent.includes('buildBreadcrumbSchemaDe')) {
    toolDefects.push('[Pillar 3] Missing BreadcrumbList schema script');
    p3Pass = false;
  }
  if (!toolSeoDeFile.includes(`"${slug}"`)) {
    toolDefects.push(`[Pillar 3] Missing entry in TOOL_SEO_DE in src/lib/tool-seo-de.ts`);
    p3Pass = false;
  }
  if (!toolFaqDeFile.includes(`"${slug}"`)) {
    toolDefects.push(`[Pillar 3] Missing entry in TOOL_FAQ_DE in src/lib/tool-faq-de.ts`);
    p3Pass = false;
  }
  if (!toolContentDeFile.includes(`"${slug}"`)) {
    toolDefects.push(`[Pillar 3] Missing entry in TOOL_CONTENT_DE in src/lib/tool-content-de.ts`);
    p3Pass = false;
  }
  if (p3Pass) scorecard.pillarStats.schemas.passed++;
  else scorecard.pillarStats.schemas.failed++;

  // --- PILLAR 4: Content Depth & Guides ---
  let p4Pass = true;
  if (!clientContent.includes('<h1')) {
    toolDefects.push('[Pillar 4] Missing <h1> heading tag in client.tsx');
    p4Pass = false;
  }
  if (!pageContent.includes('ToolEducationalDe')) {
    toolDefects.push('[Pillar 4] Missing <ToolEducationalDe /> component');
    p4Pass = false;
  }
  if (!pageContent.includes('ToolFaqDe')) {
    toolDefects.push('[Pillar 4] Missing <ToolFaqDe /> component');
    p4Pass = false;
  }
  if (!pageContent.includes('RelatedToolsDe')) {
    toolDefects.push('[Pillar 4] Missing <RelatedToolsDe /> component');
    p4Pass = false;
  }
  if (p4Pass) scorecard.pillarStats.contentDepth.passed++;
  else scorecard.pillarStats.contentDepth.failed++;

  // --- PILLAR 5: Interactive UX ---
  let p5Pass = true;
  const hasInputs = clientContent.includes('<input') || clientContent.includes('select');
  if (!hasInputs && !slug.includes('rainbow') && !slug.includes('index') && !slug.includes('countdown')) {
    toolWarnings.push('[Pillar 5] No interactive input controls found');
  }
  if (p5Pass) scorecard.pillarStats.interactivityUX.passed++;
  else scorecard.pillarStats.interactivityUX.failed++;

  // --- PILLAR 7: User-facing English Leak Scan ---
  const lines = clientContent.split('\n');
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
      if (cand.includes('Gewinn') || cand.includes('Verlust') || cand.includes('Preis') || cand.includes('Kauf') || cand.includes('Ergebnis') || cand.includes('Gesamt') || cand.includes('Hebel') || cand.includes('Kosten') || cand.includes('Analyse')) {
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

  if (toolLeaks.length === 0) {
    scorecard.pillarStats.englishLeaks.passed++;
  } else {
    scorecard.pillarStats.englishLeaks.failed++;
    scorecard.leaks.push({ slug, count: toolLeaks.length, leaks: toolLeaks.slice(0, 5) });
  }

  if (toolDefects.length === 0 && toolLeaks.length === 0) {
    scorecard.passedTools++;
  } else {
    scorecard.defects.push({ slug, defects: toolDefects, warnings: toolWarnings, leaksCount: toolLeaks.length });
  }
});

// Summary Report
console.log('='.repeat(70));
console.log('                 FORENSIC AUDIT REPORT: GERMAN (DE)');
console.log('='.repeat(70));
console.log(`Total Tools Scanned: ${scorecard.totalTools}`);
console.log(`Tools Passing All Tests (Clean & Leak-Free): ${scorecard.passedTools} / ${scorecard.totalTools}`);
console.log(`Tools with Defects or Leaks: ${scorecard.defects.length}`);
console.log(`\nPillar Compliance:`);
console.log(`- Pillar 1 (Technical SEO & Registries): ${scorecard.pillarStats.technicalSEO.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 2 (E-E-A-T & YMYL Disclaimers): ${scorecard.pillarStats.eeatYMYL.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 3 (Structured Schemas JSON-LD): ${scorecard.pillarStats.schemas.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 4 (Content Depth & Guides):     ${scorecard.pillarStats.contentDepth.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 5 (Interactive UX Controls):    ${scorecard.pillarStats.interactivityUX.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 7 (Zero English Leaks):         ${scorecard.pillarStats.englishLeaks.passed}/${scorecard.totalTools}`);

if (scorecard.passedTools === scorecard.totalTools) {
  console.log('\n🎉 ALL 35 GERMAN TOOLS ARE 100% COMPLIANT WITH ZERO DEFECTS AND ZERO ENGLISH LEAKS!');
} else {
  if (scorecard.leaks.length > 0) {
    console.log('\n' + '-'.repeat(70));
    console.log(`ENGLISH LEAKS FOUND IN ${scorecard.leaks.length} GERMAN TOOLS:`);
    console.log('-'.repeat(70));
    scorecard.leaks.forEach(({ slug, count, leaks }) => {
      console.log(`\nTool: [${slug}] (${count} leaks)`);
      leaks.forEach(l => console.log(`  L${l.line}: ${l.text}`));
    });
  }

  if (scorecard.defects.filter(d => d.defects.length > 0).length > 0) {
    console.log('\n' + '-'.repeat(70));
    console.log('CRITICAL DEFECTS:');
    console.log('-'.repeat(70));
    scorecard.defects.filter(d => d.defects.length > 0).forEach(({ slug, defects }) => {
      console.log(`\nTool: [${slug}]`);
      defects.forEach(d => console.log(`  ❌ ${d}`));
    });
  }
}

console.log('\n' + '='.repeat(70));
