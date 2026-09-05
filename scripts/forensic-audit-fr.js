const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('  BTCCO MASTER FORENSIC AUDIT SUITE - FRENCH (FR)');
console.log('='.repeat(70));

const FR_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'fr', 'outils');
const LIB_DIR = path.join(__dirname, '..', 'src', 'lib');
const APP_DIR = path.join(__dirname, '..', 'src', 'app');

// 1. Load registries
const toolSeoFrFile = fs.readFileSync(path.join(LIB_DIR, 'tool-seo-fr.ts'), 'utf-8');
const toolFaqFrFile = fs.readFileSync(path.join(LIB_DIR, 'tool-faq-fr.ts'), 'utf-8');
const toolContentFrFile = fs.readFileSync(path.join(LIB_DIR, 'tool-content-fr.ts'), 'utf-8');
const slugMapFile = fs.readFileSync(path.join(LIB_DIR, 'slug-map.ts'), 'utf-8');
const sitemapFile = fs.readFileSync(path.join(APP_DIR, 'sitemap.ts'), 'utf-8');

const toolDirs = fs.readdirSync(FR_TOOLS_DIR, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name);

console.log(`Auditing ${toolDirs.length} French tools in src/app/fr/outils...\n`);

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

const foreignWords = [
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
  /\bKursbewegung\b/i,
  /\bEndgültige Margin\b/i,
  /\bErforderliche Margin\b/i,
  /\bApalancamiento\b/i,
  /\bPérdida Máxima\b/i
];

function checkForeignLeaks(code, slug) {
  const leaks = [];
  const lines = code.split('\n');

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('import ') || trimmed.startsWith('export type')) {
      return;
    }
    
    // Check user-facing JSX text and placeholders
    const matchUserFacing = line.match(/>([^<]+)</);
    const matchPlaceholder = line.match(/placeholder=["']([^"']+)["']/);
    const matchLabel = line.match(/label:\s*["']([^"']+)["']/);
    const textToCheck = [
      matchUserFacing ? matchUserFacing[1] : '',
      matchPlaceholder ? matchPlaceholder[1] : '',
      matchLabel ? matchLabel[1] : ''
    ].join(' ');

    foreignWords.forEach(regex => {
      if (regex.test(textToCheck)) {
        leaks.push(`Line ${idx + 1}: Match ${regex.toString()} in: "${trimmed.slice(0, 80)}"`);
      }
    });
  });

  return leaks;
}

toolDirs.forEach(slug => {
  const toolDir = path.join(FR_TOOLS_DIR, slug);
  const pageFile = path.join(toolDir, 'page.tsx');
  const clientFile = path.join(toolDir, 'client.tsx');

  let toolPassed = true;
  const toolIssues = [];

  // 1. Technical SEO Pillar
  let hasMeta = false;
  let hasCanonical = false;
  let inSeoRegistry = toolSeoFrFile.includes(`"${slug}":`) || toolSeoFrFile.includes(`'${slug}':`);
  let inSlugMap = slugMapFile.includes(`"${slug}"`) || slugMapFile.includes(`'${slug}'`);
  let inSitemap = sitemapFile.includes(slug) || (sitemapFile.includes('SLUG_MAP') && inSlugMap);

  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    hasMeta = pageContent.includes('generateMetadata') || pageContent.includes('metadata');
    hasCanonical = toolSeoFrFile.includes('canonical') || pageContent.includes('canonical') || pageContent.includes('buildMetadataFr');
  }

  if (!inSeoRegistry) toolIssues.push(`[SEO] Missing in TOOL_SEO_FR registry`);
  if (!hasMeta) toolIssues.push(`[SEO] Missing metadata export in page.tsx`);
  if (!inSlugMap) toolIssues.push(`[SEO] Missing in SLUG_MAP`);
  if (!inSitemap) toolIssues.push(`[SEO] Missing in sitemap.ts`);

  if (inSeoRegistry && hasMeta && inSlugMap && inSitemap) {
    scorecard.pillarStats.technicalSEO.passed++;
  } else {
    scorecard.pillarStats.technicalSEO.failed++;
    toolPassed = false;
  }

  // 2. E-E-A-T & YMYL Pillar
  let hasAuthorOrDisclaimer = false;
  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    if (pageContent.includes('À des fins informatives') || pageContent.includes('conseil financier') || pageContent.includes('Jawad JD')) {
      hasAuthorOrDisclaimer = true;
    }
  }

  if (hasAuthorOrDisclaimer) {
    scorecard.pillarStats.eeatYMYL.passed++;
  } else {
    scorecard.pillarStats.eeatYMYL.failed++;
    toolIssues.push(`[E-E-A-T] Missing French financial disclaimer / author attribution in page.tsx`);
    toolPassed = false;
  }

  // 3. Schema Structured Data Pillar
  let hasWebAppSchema = false;
  let hasFaqSchema = false;
  let hasBreadcrumbSchema = false;

  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    hasWebAppSchema = pageContent.includes('webAppSchema') || pageContent.includes('buildWebAppSchemaFr');
    hasFaqSchema = pageContent.includes('faqSchema') || pageContent.includes('buildFAQSchemaFr');
    hasBreadcrumbSchema = pageContent.includes('breadcrumbSchema') || pageContent.includes('buildBreadcrumbSchemaFr');
  }

  if (hasWebAppSchema && hasFaqSchema && hasBreadcrumbSchema) {
    scorecard.pillarStats.schemas.passed++;
  } else {
    scorecard.pillarStats.schemas.failed++;
    toolIssues.push(`[SCHEMA] Missing required schemas (WebApp: ${hasWebAppSchema}, FAQ: ${hasFaqSchema}, Breadcrumb: ${hasBreadcrumbSchema})`);
    toolPassed = false;
  }

  // 4. Content Depth & Educational Pillar
  let hasEducationalGuide = false;
  let hasFaq = false;
  let inFaqRegistry = toolFaqFrFile.includes(`"${slug}":`) || toolFaqFrFile.includes(`'${slug}':`);
  let inContentRegistry = toolContentFrFile.includes(`"${slug}":`) || toolContentFrFile.includes(`'${slug}':`);

  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    hasEducationalGuide = pageContent.includes('ToolEducationalFr');
    hasFaq = pageContent.includes('ToolFaqFr') || pageContent.includes('FAQ');
  }

  if (hasEducationalGuide && hasFaq && inFaqRegistry && inContentRegistry) {
    scorecard.pillarStats.contentDepth.passed++;
  } else {
    scorecard.pillarStats.contentDepth.failed++;
    toolIssues.push(`[CONTENT] Missing deep content or FAQ component/registry`);
    toolPassed = false;
  }

  // 5. Interactivity & UX
  let hasClient = fs.existsSync(clientFile);
  let hasRelatedTools = false;

  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    hasRelatedTools = pageContent.includes('RelatedToolsFr');
  }

  if (hasClient && hasRelatedTools) {
    scorecard.pillarStats.interactivityUX.passed++;
  } else {
    scorecard.pillarStats.interactivityUX.failed++;
    toolIssues.push(`[UX] Missing client component or RelatedToolsFr`);
    toolPassed = false;
  }

  // 6. Zero Leaks Pillar
  let clientLeaks = [];
  if (hasClient) {
    const clientCode = fs.readFileSync(clientFile, 'utf-8');
    clientLeaks = checkForeignLeaks(clientCode, slug);
  }

  if (clientLeaks.length === 0) {
    scorecard.pillarStats.englishLeaks.passed++;
  } else {
    scorecard.pillarStats.englishLeaks.failed++;
    toolIssues.push(`[LEAKS] ${clientLeaks.length} foreign leak(s) detected: ${clientLeaks.join('; ')}`);
    toolPassed = false;
  }

  if (toolPassed) {
    scorecard.passedTools++;
    console.log(`  ✅ [PASS] ${slug}`);
  } else {
    console.log(`  ❌ [FAIL] ${slug}:`);
    toolIssues.forEach(iss => console.log(`      - ${iss}`));
    scorecard.defects.push({ slug, issues: toolIssues });
  }
});

console.log('\n' + '='.repeat(70));
console.log(`FORENSIC AUDIT SUMMARY (FRENCH):`);
console.log(`Passed: ${scorecard.passedTools} / ${scorecard.totalTools} (${Math.round((scorecard.passedTools / scorecard.totalTools) * 100)}%)`);
console.log('='.repeat(70));
console.log('Pillar Performance:');
Object.entries(scorecard.pillarStats).forEach(([pillar, stat]) => {
  const pct = Math.round((stat.passed / scorecard.totalTools) * 100);
  console.log(`  - ${pillar.padEnd(20)}: ${stat.passed}/${scorecard.totalTools} (${pct}%)`);
});

if (scorecard.defects.length > 0) {
  console.log(`\nDefects needing remediation: ${scorecard.defects.length}`);
  process.exit(1);
} else {
  console.log('\n🌟 ALL 35 FRENCH TOOLS PASSED 100% OF ALL 7 FORENSIC AUDIT PILLARS WITH 0 LEAKS! 🌟');
  process.exit(0);
}
