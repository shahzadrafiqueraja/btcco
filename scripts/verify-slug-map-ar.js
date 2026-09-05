const { SLUG_MAP, getMappingByArSlug, getArUrlForEnSlug, getEnUrlForArSlug } = require("../src/lib/slug-map.ts");

console.log("Total tools in SLUG_MAP:", SLUG_MAP.length);

if (SLUG_MAP.length !== 35) {
  console.error("FAIL: Expected 35 tools, got", SLUG_MAP.length);
  process.exit(1);
}

const seenSlugs = new Set();

for (const tool of SLUG_MAP) {
  if (!tool.arSlug) {
    console.error(`FAIL: Missing arSlug for ${tool.enSlug}`);
    process.exit(1);
  }
  if (!tool.nameAr) {
    console.error(`FAIL: Missing nameAr for ${tool.enSlug}`);
    process.exit(1);
  }
  if (!tool.descAr) {
    console.error(`FAIL: Missing descAr for ${tool.enSlug}`);
    process.exit(1);
  }
  if (!tool.categoryAr) {
    console.error(`FAIL: Missing categoryAr for ${tool.enSlug}`);
    process.exit(1);
  }
  if (seenSlugs.has(tool.arSlug)) {
    console.error(`FAIL: Duplicate arSlug: ${tool.arSlug}`);
    process.exit(1);
  }
  seenSlugs.add(tool.arSlug);

  const mapped = getMappingByArSlug(tool.arSlug);
  if (!mapped || mapped.enSlug !== tool.enSlug) {
    console.error(`FAIL: getMappingByArSlug failed for ${tool.arSlug}`);
    process.exit(1);
  }

  const arUrl = getArUrlForEnSlug(tool.enSlug);
  if (arUrl !== `/ar/adawat/${tool.arSlug}`) {
    console.error(`FAIL: getArUrlForEnSlug incorrect: ${arUrl} vs /ar/adawat/${tool.arSlug}`);
    process.exit(1);
  }

  const enUrl = getEnUrlForArSlug(tool.arSlug);
  if (enUrl !== `/tools/${tool.enSlug}`) {
    console.error(`FAIL: getEnUrlForArSlug incorrect: ${enUrl} vs /tools/${tool.enSlug}`);
    process.exit(1);
  }
}

console.log("PASS: All 35 tools verified for Arabic (ar) with 100% precision!");
