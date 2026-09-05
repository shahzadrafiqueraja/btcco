const {
  SLUG_MAP,
  getEsUrlForEnSlug,
  getDeUrlForEnSlug,
  getFrUrlForEnSlug,
  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getFrUrlForEsSlug,
  getEnUrlForDeSlug,
  getEsUrlForDeSlug,
  getFrUrlForDeSlug,
  getEnUrlForFrSlug,
  getEsUrlForFrSlug,
  getDeUrlForFrSlug,
} = require("../src/lib/slug-map");

console.log(`Testing 4-way bidirectional mapping for all ${SLUG_MAP.length} tools (12 directions each)...`);

let failures = 0;

for (const m of SLUG_MAP) {
  // From EN
  if (getEsUrlForEnSlug(m.enSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForEnSlug(m.enSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEnSlug(m.enSlug) !== `/fr/outils/${m.frSlug}`) failures++;

  // From ES
  if (getEnUrlForEsSlug(m.esSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getDeUrlForEsSlug(m.esSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEsSlug(m.esSlug) !== `/fr/outils/${m.frSlug}`) failures++;

  // From DE
  if (getEnUrlForDeSlug(m.deSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForDeSlug(m.deSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getFrUrlForDeSlug(m.deSlug) !== `/fr/outils/${m.frSlug}`) failures++;

  // From FR
  if (getEnUrlForFrSlug(m.frSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForFrSlug(m.frSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForFrSlug(m.frSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
}

if (failures === 0) {
  console.log(`SUCCESS: All 420 routing permutations (35 tools * 12 directions) passed with 100% precision!`);
} else {
  console.error(`FAILED with ${failures} routing failures.`);
}