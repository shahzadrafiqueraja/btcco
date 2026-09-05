const {
  SLUG_MAP,
  getEsUrlForEnSlug,
  getDeUrlForEnSlug,
  getFrUrlForEnSlug,
  getPtUrlForEnSlug,
  getItUrlForEnSlug,
  getNlUrlForEnSlug,

  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getFrUrlForEsSlug,
  getPtUrlForEsSlug,
  getItUrlForEsSlug,
  getNlUrlForEsSlug,

  getEnUrlForDeSlug,
  getEsUrlForDeSlug,
  getFrUrlForDeSlug,
  getPtUrlForDeSlug,
  getItUrlForDeSlug,
  getNlUrlForDeSlug,

  getEnUrlForFrSlug,
  getEsUrlForFrSlug,
  getDeUrlForFrSlug,
  getPtUrlForFrSlug,
  getItUrlForFrSlug,
  getNlUrlForFrSlug,

  getEnUrlForPtSlug,
  getEsUrlForPtSlug,
  getDeUrlForPtSlug,
  getFrUrlForPtSlug,
  getItUrlForPtSlug,
  getNlUrlForPtSlug,

  getEnUrlForItSlug,
  getEsUrlForItSlug,
  getDeUrlForItSlug,
  getFrUrlForItSlug,
  getPtUrlForItSlug,
  getNlUrlForItSlug,

  getEnUrlForNlSlug,
  getEsUrlForNlSlug,
  getDeUrlForNlSlug,
  getFrUrlForNlSlug,
  getPtUrlForNlSlug,
  getItUrlForNlSlug,
} = require("../src/lib/slug-map");

console.log(`Testing 7-way bidirectional mapping for all ${SLUG_MAP.length} tools (42 directions each = 1,470 tests)...`);

let failures = 0;

for (const m of SLUG_MAP) {
  // From EN (6)
  if (getEsUrlForEnSlug(m.enSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForEnSlug(m.enSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEnSlug(m.enSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEnSlug(m.enSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEnSlug(m.enSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForEnSlug(m.enSlug) !== `/nl/tools/${m.nlSlug}`) failures++;

  // From ES (6)
  if (getEnUrlForEsSlug(m.esSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getDeUrlForEsSlug(m.esSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEsSlug(m.esSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEsSlug(m.esSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEsSlug(m.esSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForEsSlug(m.esSlug) !== `/nl/tools/${m.nlSlug}`) failures++;

  // From DE (6)
  if (getEnUrlForDeSlug(m.deSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForDeSlug(m.deSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getFrUrlForDeSlug(m.deSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForDeSlug(m.deSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForDeSlug(m.deSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForDeSlug(m.deSlug) !== `/nl/tools/${m.nlSlug}`) failures++;

  // From FR (6)
  if (getEnUrlForFrSlug(m.frSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForFrSlug(m.frSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForFrSlug(m.frSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getPtUrlForFrSlug(m.frSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForFrSlug(m.frSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForFrSlug(m.frSlug) !== `/nl/tools/${m.nlSlug}`) failures++;

  // From PT (6)
  if (getEnUrlForPtSlug(m.ptSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForPtSlug(m.ptSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForPtSlug(m.ptSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForPtSlug(m.ptSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getItUrlForPtSlug(m.ptSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForPtSlug(m.ptSlug) !== `/nl/tools/${m.nlSlug}`) failures++;

  // From IT (6)
  if (getEnUrlForItSlug(m.itSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForItSlug(m.itSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForItSlug(m.itSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForItSlug(m.itSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForItSlug(m.itSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getNlUrlForItSlug(m.itSlug) !== `/nl/tools/${m.nlSlug}`) failures++;

  // From NL (6)
  if (getEnUrlForNlSlug(m.nlSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForNlSlug(m.nlSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForNlSlug(m.nlSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForNlSlug(m.nlSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForNlSlug(m.nlSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForNlSlug(m.nlSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
}

if (failures === 0) {
  console.log(`SUCCESS: All 1,470 routing permutations (35 tools * 42 directions) passed with 100% precision!`);
} else {
  console.error(`FAILED with ${failures} routing failures.`);
}