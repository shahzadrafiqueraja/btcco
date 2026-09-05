const {
  SLUG_MAP,
  getEsUrlForEnSlug,
  getDeUrlForEnSlug,
  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getEnUrlForDeSlug,
  getEsUrlForDeSlug
} = require("../src/lib/slug-map");

console.log("Testing 3-way language switching mapping for all 35 tools...");

let failures = 0;
for (const tool of SLUG_MAP) {
  // Test from EN
  const esFromEn = getEsUrlForEnSlug(tool.enSlug);
  const deFromEn = getDeUrlForEnSlug(tool.enSlug);
  if (esFromEn !== `/es/herramientas/${tool.esSlug}`) {
    console.error(`FAIL: getEsUrlForEnSlug(${tool.enSlug}) -> ${esFromEn}`);
    failures++;
  }
  if (deFromEn !== `/de/werkzeuge/${tool.deSlug}`) {
    console.error(`FAIL: getDeUrlForEnSlug(${tool.enSlug}) -> ${deFromEn}`);
    failures++;
  }

  // Test from ES
  const enFromEs = getEnUrlForEsSlug(tool.esSlug);
  const deFromEs = getDeUrlForEsSlug(tool.esSlug);
  if (enFromEs !== `/tools/${tool.enSlug}`) {
    console.error(`FAIL: getEnUrlForEsSlug(${tool.esSlug}) -> ${enFromEs}`);
    failures++;
  }
  if (deFromEs !== `/de/werkzeuge/${tool.deSlug}`) {
    console.error(`FAIL: getDeUrlForEsSlug(${tool.esSlug}) -> ${deFromEs}`);
    failures++;
  }

  // Test from DE
  const enFromDe = getEnUrlForDeSlug(tool.deSlug);
  const esFromDe = getEsUrlForDeSlug(tool.deSlug);
  if (enFromDe !== `/tools/${tool.enSlug}`) {
    console.error(`FAIL: getEnUrlForDeSlug(${tool.deSlug}) -> ${enFromDe}`);
    failures++;
  }
  if (esFromDe !== `/es/herramientas/${tool.esSlug}`) {
    console.error(`FAIL: getEsUrlForDeSlug(${tool.deSlug}) -> ${esFromDe}`);
    failures++;
  }
}

if (failures === 0) {
  console.log("SUCCESS: All 35 tools have 100% perfect, bidirectional, 3-way mapping between EN, ES, and DE!");
} else {
  console.error(`FAILED with ${failures} errors.`);
}