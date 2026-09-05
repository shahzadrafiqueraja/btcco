const {
  SLUG_MAP,
  getEsUrlForEnSlug,
  getDeUrlForEnSlug,
  getFrUrlForEnSlug,
  getPtUrlForEnSlug,
  getItUrlForEnSlug,
  getNlUrlForEnSlug,
  getPlUrlForEnSlug,
  getTrUrlForEnSlug,

  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getFrUrlForEsSlug,
  getPtUrlForEsSlug,
  getItUrlForEsSlug,
  getNlUrlForEsSlug,
  getPlUrlForEsSlug,
  getTrUrlForEsSlug,

  getEnUrlForDeSlug,
  getEsUrlForDeSlug,
  getFrUrlForDeSlug,
  getPtUrlForDeSlug,
  getItUrlForDeSlug,
  getNlUrlForDeSlug,
  getPlUrlForDeSlug,
  getTrUrlForDeSlug,

  getEnUrlForFrSlug,
  getEsUrlForFrSlug,
  getDeUrlForFrSlug,
  getPtUrlForFrSlug,
  getItUrlForFrSlug,
  getNlUrlForFrSlug,
  getPlUrlForFrSlug,
  getTrUrlForFrSlug,

  getEnUrlForPtSlug,
  getEsUrlForPtSlug,
  getDeUrlForPtSlug,
  getFrUrlForPtSlug,
  getItUrlForPtSlug,
  getNlUrlForPtSlug,
  getPlUrlForPtSlug,
  getTrUrlForPtSlug,

  getEnUrlForItSlug,
  getEsUrlForItSlug,
  getDeUrlForItSlug,
  getFrUrlForItSlug,
  getPtUrlForItSlug,
  getNlUrlForItSlug,
  getPlUrlForItSlug,
  getTrUrlForItSlug,

  getEnUrlForNlSlug,
  getEsUrlForNlSlug,
  getDeUrlForNlSlug,
  getFrUrlForNlSlug,
  getPtUrlForNlSlug,
  getItUrlForNlSlug,
  getPlUrlForNlSlug,
  getTrUrlForNlSlug,

  getEnUrlForPlSlug,
  getEsUrlForPlSlug,
  getDeUrlForPlSlug,
  getFrUrlForPlSlug,
  getPtUrlForPlSlug,
  getItUrlForPlSlug,
  getNlUrlForPlSlug,
  getTrUrlForPlSlug,

  getEnUrlForTrSlug,
  getEsUrlForTrSlug,
  getDeUrlForTrSlug,
  getFrUrlForTrSlug,
  getPtUrlForTrSlug,
  getItUrlForTrSlug,
  getNlUrlForTrSlug,
  getPlUrlForTrSlug,
} = require("../src/lib/slug-map");

console.log(`Testing 9-way bidirectional mapping for all ${SLUG_MAP.length} tools (72 directions each = 2,520 tests)...`);

let failures = 0;

for (const m of SLUG_MAP) {
  // From EN (8)
  if (getEsUrlForEnSlug(m.enSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForEnSlug(m.enSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEnSlug(m.enSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEnSlug(m.enSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEnSlug(m.enSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForEnSlug(m.enSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForEnSlug(m.enSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForEnSlug(m.enSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From ES (8)
  if (getEnUrlForEsSlug(m.esSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getDeUrlForEsSlug(m.esSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEsSlug(m.esSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEsSlug(m.esSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEsSlug(m.esSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForEsSlug(m.esSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForEsSlug(m.esSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForEsSlug(m.esSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From DE (8)
  if (getEnUrlForDeSlug(m.deSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForDeSlug(m.deSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getFrUrlForDeSlug(m.deSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForDeSlug(m.deSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForDeSlug(m.deSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForDeSlug(m.deSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForDeSlug(m.deSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForDeSlug(m.deSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From FR (8)
  if (getEnUrlForFrSlug(m.frSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForFrSlug(m.frSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForFrSlug(m.frSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getPtUrlForFrSlug(m.frSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForFrSlug(m.frSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForFrSlug(m.frSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForFrSlug(m.frSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForFrSlug(m.frSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From PT (8)
  if (getEnUrlForPtSlug(m.ptSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForPtSlug(m.ptSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForPtSlug(m.ptSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForPtSlug(m.ptSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getItUrlForPtSlug(m.ptSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForPtSlug(m.ptSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForPtSlug(m.ptSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForPtSlug(m.ptSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From IT (8)
  if (getEnUrlForItSlug(m.itSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForItSlug(m.itSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForItSlug(m.itSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForItSlug(m.itSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForItSlug(m.itSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getNlUrlForItSlug(m.itSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForItSlug(m.itSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForItSlug(m.itSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From NL (8)
  if (getEnUrlForNlSlug(m.nlSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForNlSlug(m.nlSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForNlSlug(m.nlSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForNlSlug(m.nlSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForNlSlug(m.nlSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForNlSlug(m.nlSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getPlUrlForNlSlug(m.nlSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForNlSlug(m.nlSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From PL (8)
  if (getEnUrlForPlSlug(m.plSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForPlSlug(m.plSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForPlSlug(m.plSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForPlSlug(m.plSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForPlSlug(m.plSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForPlSlug(m.plSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForPlSlug(m.plSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getTrUrlForPlSlug(m.plSlug) !== `/tr/araclar/${m.trSlug}`) failures++;

  // From TR (8)
  if (getEnUrlForTrSlug(m.trSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForTrSlug(m.trSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForTrSlug(m.trSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForTrSlug(m.trSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForTrSlug(m.trSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForTrSlug(m.trSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForTrSlug(m.trSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForTrSlug(m.trSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
}

if (failures === 0) {
  console.log(`SUCCESS: All 2,520 routing permutations (35 tools * 72 directions) passed with 100% precision!`);
} else {
  console.error(`FAILED with ${failures} routing failures.`);
}