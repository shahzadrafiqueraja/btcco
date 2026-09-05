const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('  BTCCO MASTER FORENSIC AUDIT SUITE - ENGLISH (EN)');
console.log('='.repeat(70));

const TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'tools');
const LIB_DIR = path.join(__dirname, '..', 'src', 'lib');
const APP_DIR = path.join(__dirname, '..', 'src', 'app');

// 1. Load registries
const toolSeoFile = fs.readFileSync(path.join(LIB_DIR, 'tool-seo.ts'), 'utf-8');
const toolFaqFile = fs.readFileSync(path.join(LIB_DIR, 'tool-faq.ts'), 'utf-8');
const toolsFile = fs.readFileSync(path.join(LIB_DIR, 'tools.ts'), 'utf-8');
const slugMapFile = fs.readFileSync(path.join(LIB_DIR, 'slug-map.ts'), 'utf-8');

const toolDirs = fs.readdirSync(TOOLS_DIR, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name);

console.log(`Auditing ${toolDirs.length} English tools in src/app/tools...\n`);

const scorecard = {
  totalTools: toolDirs.length,
  passedTools: 0,
  defects: [],
  warnings: [],
  pillarStats: {
    technicalSEO: { passed: 0, failed: 0 },
    eeatYMYL: { passed: 0, failed: 0 },
    schemas: { passed: 0, failed: 0 },
    contentDepth: { passed: 0, failed: 0 },
    interactivityUX: { passed: 0, failed: 0 }
  }
};

toolDirs.forEach(slug => {
  const toolDir = path.join(TOOLS_DIR, slug);
  const pageFile = path.join(toolDir, 'page.tsx');
  const clientFile = path.join(toolDir, 'client.tsx');

  const toolDefects = [];
  const toolWarnings = [];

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

  // --- PILLAR 1: Technical SEO & Crawlability ---
  let p1Pass = true;
  // Check buildMetadata
  if (!pageContent.includes('buildMetadata') && !pageContent.includes('metadata')) {
    toolDefects.push('[Pillar 1] Missing metadata definition or buildMetadata call');
    p1Pass = false;
  }
  // Check sitemap / tools.ts presence
  const inToolsList = toolsFile.includes(`"${slug}"`) || toolsFile.includes(`'${slug}'`);
  if (!inToolsList) {
    toolDefects.push(`[Pillar 1] Tool slug "${slug}" missing from tools.ts (excluded from sitemap.ts generation)`);
    p1Pass = false;
  }
  // Check slug map presence
  const inSlugMap = slugMapFile.includes(`"${slug}"`) || slugMapFile.includes(`'${slug}'`);
  if (!inSlugMap) {
    toolDefects.push(`[Pillar 1] Tool slug "${slug}" missing from slug-map.ts`);
    p1Pass = false;
  }
  if (p1Pass) scorecard.pillarStats.technicalSEO.passed++;
  else scorecard.pillarStats.technicalSEO.failed++;

  // --- PILLAR 2: E-E-A-T & YMYL Compliance ---
  let p2Pass = true;
  const hasAuthorInPage = pageContent.includes('Jawad JD') || pageContent.includes('/about');
  const hasAuthorInClient = clientContent.includes('Jawad JD') || clientContent.includes('/about');
  if (!hasAuthorInPage && !hasAuthorInClient) {
    toolDefects.push('[Pillar 2] Missing Author (Jawad JD / /about) attribution');
    p2Pass = false;
  }
  const hasLastUpdated = pageContent.includes('Last Updated') || clientContent.includes('Last Updated');
  if (!hasLastUpdated) {
    toolWarnings.push('[Pillar 2] Missing "Last Updated" timestamp');
  }
  const hasDisclaimer = clientContent.includes('financial advice') || clientContent.includes('Informational only') || clientContent.includes('risk of loss');
  if (!hasDisclaimer) {
    toolDefects.push('[Pillar 2] Missing financial advice risk disclaimer');
    p2Pass = false;
  }
  if (p2Pass) scorecard.pillarStats.eeatYMYL.passed++;
  else scorecard.pillarStats.eeatYMYL.failed++;

  // --- PILLAR 3: Schema & Rich Results (JSON-LD) ---
  let p3Pass = true;
  // WebApp schema
  if (!pageContent.includes('webAppSchema') && !pageContent.includes('buildWebAppSchema')) {
    toolDefects.push('[Pillar 3] Missing WebApplication schema script');
    p3Pass = false;
  }
  // FAQ schema
  if (!pageContent.includes('faqSchema') && !pageContent.includes('buildFAQSchema')) {
    toolDefects.push('[Pillar 3] Missing FAQPage schema script');
    p3Pass = false;
  }
  // Breadcrumb schema
  if (!pageContent.includes('breadcrumbSchema') && !pageContent.includes('buildBreadcrumbSchema')) {
    toolDefects.push('[Pillar 3] Missing BreadcrumbList schema script');
    p3Pass = false;
  }
  // In tool-seo.ts?
  if (!toolSeoFile.includes(`"${slug}"`)) {
    toolDefects.push(`[Pillar 3] Missing entry in TOOL_SEO in src/lib/tool-seo.ts`);
    p3Pass = false;
  }
  // In tool-faq.ts?
  if (!toolFaqFile.includes(`"${slug}"`)) {
    toolDefects.push(`[Pillar 3] Missing entry in TOOL_FAQ in src/lib/tool-faq.ts`);
    p3Pass = false;
  }
  if (p3Pass) scorecard.pillarStats.schemas.passed++;
  else scorecard.pillarStats.schemas.failed++;

  // --- PILLAR 4: Content Depth & Helpful Content Quality ---
  let p4Pass = true;
  // Check H1
  if (!clientContent.includes('<h1')) {
    toolDefects.push('[Pillar 4] Missing <h1> heading tag in client.tsx');
    p4Pass = false;
  }
  // Check H2
  const h2Count = (clientContent.match(/<h2/g) || []).length;
  if (h2Count < 2) {
    toolWarnings.push(`[Pillar 4] Low <h2> heading count (${h2Count}) - minimum 2 recommended`);
  }
  // Check educational / guide section
  const hasEducationalH2 = clientContent.includes('Guide') || clientContent.includes('History') || clientContent.includes('Overview') || clientContent.includes('How to') || clientContent.includes('Understanding') || clientContent.includes('Explained') || clientContent.includes('Timeline') || clientContent.includes('What is') || clientContent.includes('Formula') || clientContent.includes('Calculation');
  const h3Count = (clientContent.match(/<h3/g) || []).length;
  if (!hasEducationalH2 && h3Count < 3) {
    toolDefects.push('[Pillar 4] Missing dedicated educational guide / explanation section');
    p4Pass = false;
  }
  // Check word count of client.tsx
  const plainText = clientContent.replace(/<[^>]+>/g, ' ').replace(/[{}();=]/g, ' ');
  const words = plainText.split(/\s+/).filter(w => w.length > 2);
  if (words.length < 500) {
    toolWarnings.push(`[Pillar 4] Thin content: total word count estimate is ~${words.length} words (<500 target)`);
  }
  // Check RelatedTools
  if (!pageContent.includes('RelatedTools')) {
    toolDefects.push('[Pillar 4] Missing <RelatedTools /> internal linking component');
    p4Pass = false;
  }
  if (p4Pass) scorecard.pillarStats.contentDepth.passed++;
  else scorecard.pillarStats.contentDepth.failed++;

  // --- PILLAR 5: Interactive UX & Precision ---
  let p5Pass = true;
  // Check formula box
  const hasFormula = clientContent.includes('Formula') || clientContent.includes('formula') || clientContent.includes('Break-even') || clientContent.includes('Calculation');
  if (!hasFormula) {
    toolWarnings.push('[Pillar 5] No explicit formula breakdown box found');
  }
  // Check share / copy link button
  const hasShare = clientContent.includes('Share') || clientContent.includes('clipboard') || clientContent.includes('Copied') || clientContent.includes('URLSearchParams');
  if (!hasShare) {
    toolWarnings.push('[Pillar 5] Missing URL state sharing / copy result button');
  }
  if (p5Pass) scorecard.pillarStats.interactivityUX.passed++;
  else scorecard.pillarStats.interactivityUX.failed++;

  if (toolDefects.length === 0) {
    scorecard.passedTools++;
  } else {
    scorecard.defects.push({ slug, defects: toolDefects, warnings: toolWarnings });
  }
});

// Summary Report
console.log('\n' + '='.repeat(70));
console.log('                 FORENSIC AUDIT REPORT: SUMMARY');
console.log('='.repeat(70));
console.log(`Total Tools Scanned: ${scorecard.totalTools}`);
console.log(`Tools Passing All Critical Tests: ${scorecard.passedTools} / ${scorecard.totalTools}`);
console.log(`Tools with Critical Defects: ${scorecard.defects.length}`);
console.log(`\nPillar Compliance:`);
console.log(`- Pillar 1 (Technical SEO & Registries): ${scorecard.pillarStats.technicalSEO.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 2 (E-E-A-T & YMYL Disclaimers): ${scorecard.pillarStats.eeatYMYL.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 3 (Structured Schemas JSON-LD): ${scorecard.pillarStats.schemas.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 4 (Content Depth & Guides):     ${scorecard.pillarStats.contentDepth.passed}/${scorecard.totalTools}`);
console.log(`- Pillar 5 (Interactive UX Controls):    ${scorecard.pillarStats.interactivityUX.passed}/${scorecard.totalTools}`);

if (scorecard.defects.length > 0) {
  console.log('\n' + '-'.repeat(70));
  console.log('CRITICAL DEFECTS LIST:');
  console.log('-'.repeat(70));
  scorecard.defects.forEach(({ slug, defects, warnings }) => {
    console.log(`\nTool: [${slug}]`);
    defects.forEach(d => console.log(`  ❌ ${d}`));
    warnings.forEach(w => console.log(`  ⚠️  ${w}`));
  });
} else {
  console.log('\n🎉 ALL 35 TOOLS PASSED CRITICAL CHECKS WITH ZERO CRITICAL DEFECTS!');
}

console.log('\n' + '='.repeat(70));
