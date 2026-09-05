const { SLUG_MAP, getMappingByZhSlug, getZhUrlForEnSlug, getEnUrlForZhSlug } = require("../src/lib/slug-map.ts");

console.log("Total tools in SLUG_MAP:", SLUG_MAP.length);

if (SLUG_MAP.length !== 35) {
  console.error("FAIL: Expected 35 tools, got", SLUG_MAP.length);
  process.exit(1);
}

const seenSlugs = new Set();

for (const tool of SLUG_MAP) {
  if (!tool.zhSlug) {
    console.error(`FAIL: Missing zhSlug for ${tool.enSlug}`);
    process.exit(1);
  }
  if (!tool.nameZh) {
    console.error(`FAIL: Missing nameZh for ${tool.enSlug}`);
    process.exit(1);
  }
  if (!tool.descZh) {
    console.error(`FAIL: Missing descZh for ${tool.enSlug}`);
    process.exit(1);
  }
  if (!tool.categoryZh) {
    console.error(`FAIL: Missing categoryZh for ${tool.enSlug}`);
    process.exit(1);
  }
  if (seenSlugs.has(tool.zhSlug)) {
    console.error(`FAIL: Duplicate zhSlug: ${tool.zhSlug}`);
    process.exit(1);
  }
  seenSlugs.add(tool.zhSlug);

  const mapped = getMappingByZhSlug(tool.zhSlug);
  if (!mapped || mapped.enSlug !== tool.enSlug) {
    console.error(`FAIL: getMappingByZhSlug failed for ${tool.zhSlug}`);
    process.exit(1);
  }

  const zhUrl = getZhUrlForEnSlug(tool.enSlug);
  if (zhUrl !== `/zh/gongju/${tool.zhSlug}`) {
    console.error(`FAIL: getZhUrlForEnSlug incorrect: ${zhUrl} vs /zh/gongju/${tool.zhSlug}`);
    process.exit(1);
  }

  const enUrl = getEnUrlForZhSlug(tool.zhSlug);
  if (enUrl !== `/tools/${tool.enSlug}`) {
    console.error(`FAIL: getEnUrlForZhSlug incorrect: ${enUrl} vs /tools/${tool.enSlug}`);
    process.exit(1);
  }
}

console.log("PASS: All 35 tools verified for Chinese (zh) with 100% precision!");
