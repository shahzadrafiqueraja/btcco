const {
  SLUG_MAP,
  getEsUrlForEnSlug,
  getDeUrlForEnSlug,
  getFrUrlForEnSlug,
  getPtUrlForEnSlug,
  getItUrlForEnSlug,

  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getFrUrlForEsSlug,
  getPtUrlForEsSlug,
  getItUrlForEsSlug,

  getEnUrlForDeSlug,
  getEsUrlForDeSlug,
  getFrUrlForDeSlug,
  getPtUrlForDeSlug,
  getItUrlForDeSlug,

  getEnUrlForFrSlug,
  getEsUrlForFrSlug,
  getDeUrlForFrSlug,
  getPtUrlForFrSlug,
  getItUrlForFrSlug,

  getEnUrlForPtSlug,
  getEsUrlForPtSlug,
  getDeUrlForPtSlug,
  getFrUrlForPtSlug,
  getItUrlForPtSlug,

  getEnUrlForItSlug,
  getEsUrlForItSlug,
  getDeUrlForItSlug,
  getFrUrlForItSlug,
  getPtUrlForItSlug,
} = require("../src/lib/slug-map");

console.log(`Testing 6-way bidirectional mapping for all ${SLUG_MAP.length} tools (30 directions each = 1,050 tests)...`);

let failures = 0;

for (const m of SLUG_MAP) {
  // From EN (5)
  if (getEsUrlForEnSlug(m.enSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForEnSlug(m.enSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEnSlug(m.enSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEnSlug(m.enSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEnSlug(m.enSlug) !== `/it/strumenti/${m.itSlug}`) failures++;

  // From ES (5)
  if (getEnUrlForEsSlug(m.esSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getDeUrlForEsSlug(m.esSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEsSlug(m.esSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEsSlug(m.esSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEsSlug(m.esSlug) !== `/it/strumenti/${m.itSlug}`) failures++;

  // From DE (5)
  if (getEnUrlForDeSlug(m.deSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForDeSlug(m.deSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getFrUrlForDeSlug(m.deSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForDeSlug(m.deSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForDeSlug(m.deSlug) !== `/it/strumenti/${m.itSlug}`) failures++;

  // From FR (5)
  if (getEnUrlForFrSlug(m.frSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForFrSlug(m.frSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForFrSlug(m.frSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getPtUrlForFrSlug(m.frSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForFrSlug(m.frSlug) !== `/it/strumenti/${m.itSlug}`) failures++;

  // From PT (5)
  if (getEnUrlForPtSlug(m.ptSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForPtSlug(m.ptSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForPtSlug(m.ptSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForPtSlug(m.ptSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getItUrlForPtSlug(m.ptSlug) !== `/it/strumenti/${m.itSlug}`) failures++;

  // From IT (5)
  if (getEnUrlForItSlug(m.itSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForItSlug(m.itSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForItSlug(m.itSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForItSlug(m.itSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForItSlug(m.itSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
}

if (failures === 0) {
  console.log(`SUCCESS: All 1,050 routing permutations (35 tools * 30 directions) passed with 100% precision!`);
} else {
  console.error(`FAILED with ${failures} routing failures.`);
}