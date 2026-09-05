const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('  BTCCO MASTER FORENSIC AUDIT SUITE - ARABIC (AR)');
console.log('='.repeat(70));

const AR_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'ar', 'adawat');
const LIB_DIR = path.join(__dirname, '..', 'src', 'lib');
const APP_DIR = path.join(__dirname, '..', 'src', 'app');

// 1. Load registries
const toolSeoArFile = fs.readFileSync(path.join(LIB_DIR, 'tool-seo-ar.ts'), 'utf-8');
const toolFaqArFile = fs.readFileSync(path.join(LIB_DIR, 'tool-faq-ar.ts'), 'utf-8');
const toolContentArFile = fs.readFileSync(path.join(LIB_DIR, 'tool-content-ar.ts'), 'utf-8');
const slugMapFile = fs.readFileSync(path.join(LIB_DIR, 'slug-map.ts'), 'utf-8');
const sitemapFile = fs.readFileSync(path.join(APP_DIR, 'sitemap.ts'), 'utf-8');
const layoutArFile = fs.readFileSync(path.join(APP_DIR, 'ar', 'layout.tsx'), 'utf-8');

const toolDirs = fs.readdirSync(AR_TOOLS_DIR, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name);

console.log(`Auditing ${toolDirs.length} Arabic tools in src/app/ar/adawat...\n`);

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
    englishLeaks: { passed: 0, failed: 0 },
    rtlSupport: { passed: 0, failed: 0 }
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
  /\bLive BTC Price\b/i,
  /\bPublicidad\b/i,
  /\bPublicité\b/i,
  /\bPublicidade\b/i,
  /\bReklama\b/i,
  /\bGanancia\b/i,
  /\bPérdida\b/i
];

function checkForeignLeaks(code) {
  const leaks = [];
  const lines = code.split('\n');

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('import ') || trimmed.startsWith('export type')) {
      return;
    }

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

// RTL verification
const hasRtlLayout = layoutArFile.includes('dir="rtl"') && layoutArFile.includes('rtl');

toolDirs.forEach(slug => {
  const toolDir = path.join(AR_TOOLS_DIR, slug);
  const pageFile = path.join(toolDir, 'page.tsx');
  const clientFile = path.join(toolDir, 'client.tsx');

  let toolPassed = true;
  const toolIssues = [];

  // 1. Technical SEO Pillar
  let hasMeta = false;
  let inSeoRegistry = toolSeoArFile.includes(`"${slug}":`) || toolSeoArFile.includes(`'${slug}':`);
  let inSlugMap = slugMapFile.includes(`"${slug}"`) || slugMapFile.includes(`'${slug}'`);
  let inSitemap = sitemapFile.includes(slug) || (sitemapFile.includes('SLUG_MAP') && inSlugMap);

  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    hasMeta = pageContent.includes('generateMetadata') || pageContent.includes('metadata');
  }

  if (!inSeoRegistry) toolIssues.push(`[SEO] Missing in TOOL_SEO_AR registry`);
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
    if (pageContent.includes('مخصص لأغراض المعلومات') || pageContent.includes('نصيحة مالية') || pageContent.includes('Jawad JD')) {
      hasAuthorOrDisclaimer = true;
    }
  }

  if (hasAuthorOrDisclaimer) {
    scorecard.pillarStats.eeatYMYL.passed++;
  } else {
    scorecard.pillarStats.eeatYMYL.failed++;
    toolIssues.push(`[E-E-A-T] Missing Arabic financial disclaimer in page.tsx`);
    toolPassed = false;
  }

  // 3. Schema Structured Data Pillar
  let hasWebAppSchema = false;
  let hasFaqSchema = false;
  let hasBreadcrumbSchema = false;

  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    hasWebAppSchema = pageContent.includes('webAppSchema') || pageContent.includes('buildWebAppSchemaAr');
    hasFaqSchema = pageContent.includes('faqSchema') || pageContent.includes('buildFAQSchemaAr');
    hasBreadcrumbSchema = pageContent.includes('breadcrumbSchema') || pageContent.includes('buildBreadcrumbSchemaAr');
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
  let inFaqRegistry = toolFaqArFile.includes(`"${slug}":`) || toolFaqArFile.includes(`'${slug}':`);
  let inContentRegistry = toolContentArFile.includes(`"${slug}":`) || toolContentArFile.includes(`'${slug}':`);

  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    hasEducationalGuide = pageContent.includes('ToolEducationalAr');
    hasFaq = pageContent.includes('ToolFaqAr') || pageContent.includes('FAQ');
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
    hasRelatedTools = pageContent.includes('RelatedToolsAr');
  }

  if (hasClient && hasRelatedTools) {
    scorecard.pillarStats.interactivityUX.passed++;
  } else {
    scorecard.pillarStats.interactivityUX.failed++;
    toolIssues.push(`[UX] Missing client component or RelatedToolsAr`);
    toolPassed = false;
  }

  // 6. Zero Leaks Pillar
  let clientLeaks = [];
  if (hasClient) {
    const clientCode = fs.readFileSync(clientFile, 'utf-8');
    clientLeaks = checkForeignLeaks(clientCode);
  }

  if (clientLeaks.length === 0) {
    scorecard.pillarStats.englishLeaks.passed++;
  } else {
    scorecard.pillarStats.englishLeaks.failed++;
    toolIssues.push(`[LEAKS] ${clientLeaks.length} foreign leak(s) detected: ${clientLeaks.join('; ')}`);
    toolPassed = false;
  }

  // 7. RTL Support Pillar
  let pageHasRtl = false;
  if (fs.existsSync(pageFile)) {
    const pageContent = fs.readFileSync(pageFile, 'utf-8');
    pageHasRtl = pageContent.includes('dir="rtl"') || hasRtlLayout;
  }

  if (pageHasRtl) {
    scorecard.pillarStats.rtlSupport.passed++;
  } else {
    scorecard.pillarStats.rtlSupport.failed++;
    toolIssues.push(`[RTL] Missing dir="rtl" in Arabic tool`);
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
console.log(`FORENSIC AUDIT SUMMARY (ARABIC):`);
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
  console.log('\n🌟 ALL 35 ARABIC TOOLS PASSED 100% OF ALL 7 FORENSIC AUDIT PILLARS (WITH FULL RTL SUPPORT) WITH 0 LEAKS! 🌟');
  process.exit(0);
}
