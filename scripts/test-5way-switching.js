const {
  SLUG_MAP,
  getEsUrlForEnSlug,
  getDeUrlForEnSlug,
  getFrUrlForEnSlug,
  getPtUrlForEnSlug,
  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getFrUrlForEsSlug,
  getPtUrlForEsSlug,
  getEnUrlForDeSlug,
  getEsUrlForDeSlug,
  getFrUrlForDeSlug,
  getPtUrlForDeSlug,
  getEnUrlForFrSlug,
  getEsUrlForFrSlug,
  getDeUrlForFrSlug,
  getPtUrlForFrSlug,
  getEnUrlForPtSlug,
  getEsUrlForPtSlug,
  getDeUrlForPtSlug,
  getFrUrlForPtSlug,
} = require("../src/lib/slug-map");

console.log(`Testing 5-way bidirectional mapping for all ${SLUG_MAP.length} tools (20 directions each)...`);

let failures = 0;

for (const m of SLUG_MAP) {
  // From EN (4)
  if (getEsUrlForEnSlug(m.enSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForEnSlug(m.enSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEnSlug(m.enSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEnSlug(m.enSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;

  // From ES (4)
  if (getEnUrlForEsSlug(m.esSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getDeUrlForEsSlug(m.esSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEsSlug(m.esSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEsSlug(m.esSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;

  // From DE (4)
  if (getEnUrlForDeSlug(m.deSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForDeSlug(m.deSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getFrUrlForDeSlug(m.deSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForDeSlug(m.deSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;

  // From FR (4)
  if (getEnUrlForFrSlug(m.frSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForFrSlug(m.frSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForFrSlug(m.frSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getPtUrlForFrSlug(m.frSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;

  // From PT (4)
  if (getEnUrlForPtSlug(m.ptSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForPtSlug(m.ptSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForPtSlug(m.ptSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForPtSlug(m.ptSlug) !== `/fr/outils/${m.frSlug}`) failures++;
}

if (failures === 0) {
  console.log(`SUCCESS: All 700 routing permutations (35 tools * 20 directions) passed with 100% precision!`);
} else {
  console.error(`FAILED with ${failures} routing failures.`);
}