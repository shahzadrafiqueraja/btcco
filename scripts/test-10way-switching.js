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
  getSvUrlForEnSlug,

  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getFrUrlForEsSlug,
  getPtUrlForEsSlug,
  getItUrlForEsSlug,
  getNlUrlForEsSlug,
  getPlUrlForEsSlug,
  getTrUrlForEsSlug,
  getSvUrlForEsSlug,

  getEnUrlForDeSlug,
  getEsUrlForDeSlug,
  getFrUrlForDeSlug,
  getPtUrlForDeSlug,
  getItUrlForDeSlug,
  getNlUrlForDeSlug,
  getPlUrlForDeSlug,
  getTrUrlForDeSlug,
  getSvUrlForDeSlug,

  getEnUrlForFrSlug,
  getEsUrlForFrSlug,
  getDeUrlForFrSlug,
  getPtUrlForFrSlug,
  getItUrlForFrSlug,
  getNlUrlForFrSlug,
  getPlUrlForFrSlug,
  getTrUrlForFrSlug,
  getSvUrlForFrSlug,

  getEnUrlForPtSlug,
  getEsUrlForPtSlug,
  getDeUrlForPtSlug,
  getFrUrlForPtSlug,
  getItUrlForPtSlug,
  getNlUrlForPtSlug,
  getPlUrlForPtSlug,
  getTrUrlForPtSlug,
  getSvUrlForPtSlug,

  getEnUrlForItSlug,
  getEsUrlForItSlug,
  getDeUrlForItSlug,
  getFrUrlForItSlug,
  getPtUrlForItSlug,
  getNlUrlForItSlug,
  getPlUrlForItSlug,
  getTrUrlForItSlug,
  getSvUrlForItSlug,

  getEnUrlForNlSlug,
  getEsUrlForNlSlug,
  getDeUrlForNlSlug,
  getFrUrlForNlSlug,
  getPtUrlForNlSlug,
  getItUrlForNlSlug,
  getPlUrlForNlSlug,
  getTrUrlForNlSlug,
  getSvUrlForNlSlug,

  getEnUrlForPlSlug,
  getEsUrlForPlSlug,
  getDeUrlForPlSlug,
  getFrUrlForPlSlug,
  getPtUrlForPlSlug,
  getItUrlForPlSlug,
  getNlUrlForPlSlug,
  getTrUrlForPlSlug,
  getSvUrlForPlSlug,

  getEnUrlForTrSlug,
  getEsUrlForTrSlug,
  getDeUrlForTrSlug,
  getFrUrlForTrSlug,
  getPtUrlForTrSlug,
  getItUrlForTrSlug,
  getNlUrlForTrSlug,
  getPlUrlForTrSlug,
  getSvUrlForTrSlug,

  getEnUrlForSvSlug,
  getEsUrlForSvSlug,
  getDeUrlForSvSlug,
  getFrUrlForSvSlug,
  getPtUrlForSvSlug,
  getItUrlForSvSlug,
  getNlUrlForSvSlug,
  getPlUrlForSvSlug,
  getTrUrlForSvSlug,
} = require("../src/lib/slug-map");

console.log(`Testing 10-way bidirectional mapping for all ${SLUG_MAP.length} tools (90 directions each = 3,150 tests)...`);

let failures = 0;

for (const m of SLUG_MAP) {
  // From EN (9)
  if (getEsUrlForEnSlug(m.enSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForEnSlug(m.enSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEnSlug(m.enSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEnSlug(m.enSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEnSlug(m.enSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForEnSlug(m.enSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForEnSlug(m.enSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForEnSlug(m.enSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForEnSlug(m.enSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From ES (9)
  if (getEnUrlForEsSlug(m.esSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getDeUrlForEsSlug(m.esSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForEsSlug(m.esSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForEsSlug(m.esSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForEsSlug(m.esSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForEsSlug(m.esSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForEsSlug(m.esSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForEsSlug(m.esSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForEsSlug(m.esSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From DE (9)
  if (getEnUrlForDeSlug(m.deSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForDeSlug(m.deSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getFrUrlForDeSlug(m.deSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForDeSlug(m.deSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForDeSlug(m.deSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForDeSlug(m.deSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForDeSlug(m.deSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForDeSlug(m.deSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForDeSlug(m.deSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From FR (9)
  if (getEnUrlForFrSlug(m.frSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForFrSlug(m.frSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForFrSlug(m.frSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getPtUrlForFrSlug(m.frSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForFrSlug(m.frSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForFrSlug(m.frSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForFrSlug(m.frSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForFrSlug(m.frSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForFrSlug(m.frSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From PT (9)
  if (getEnUrlForPtSlug(m.ptSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForPtSlug(m.ptSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForPtSlug(m.ptSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForPtSlug(m.ptSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getItUrlForPtSlug(m.ptSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForPtSlug(m.ptSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForPtSlug(m.ptSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForPtSlug(m.ptSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForPtSlug(m.ptSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From IT (9)
  if (getEnUrlForItSlug(m.itSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForItSlug(m.itSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForItSlug(m.itSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForItSlug(m.itSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForItSlug(m.itSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getNlUrlForItSlug(m.itSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForItSlug(m.itSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForItSlug(m.itSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForItSlug(m.itSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From NL (9)
  if (getEnUrlForNlSlug(m.nlSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForNlSlug(m.nlSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForNlSlug(m.nlSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForNlSlug(m.nlSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForNlSlug(m.nlSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForNlSlug(m.nlSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getPlUrlForNlSlug(m.nlSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForNlSlug(m.nlSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForNlSlug(m.nlSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From PL (9)
  if (getEnUrlForPlSlug(m.plSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForPlSlug(m.plSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForPlSlug(m.plSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForPlSlug(m.plSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForPlSlug(m.plSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForPlSlug(m.plSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForPlSlug(m.plSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getTrUrlForPlSlug(m.plSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
  if (getSvUrlForPlSlug(m.plSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From TR (9)
  if (getEnUrlForTrSlug(m.trSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForTrSlug(m.trSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForTrSlug(m.trSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForTrSlug(m.trSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForTrSlug(m.trSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForTrSlug(m.trSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForTrSlug(m.trSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForTrSlug(m.trSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getSvUrlForTrSlug(m.trSlug) !== `/sv/verktyg/${m.svSlug}`) failures++;

  // From SV (9)
  if (getEnUrlForSvSlug(m.svSlug) !== `/tools/${m.enSlug}`) failures++;
  if (getEsUrlForSvSlug(m.svSlug) !== `/es/herramientas/${m.esSlug}`) failures++;
  if (getDeUrlForSvSlug(m.svSlug) !== `/de/werkzeuge/${m.deSlug}`) failures++;
  if (getFrUrlForSvSlug(m.svSlug) !== `/fr/outils/${m.frSlug}`) failures++;
  if (getPtUrlForSvSlug(m.svSlug) !== `/pt/ferramentas/${m.ptSlug}`) failures++;
  if (getItUrlForSvSlug(m.svSlug) !== `/it/strumenti/${m.itSlug}`) failures++;
  if (getNlUrlForSvSlug(m.svSlug) !== `/nl/tools/${m.nlSlug}`) failures++;
  if (getPlUrlForSvSlug(m.svSlug) !== `/pl/narzedzia/${m.plSlug}`) failures++;
  if (getTrUrlForSvSlug(m.svSlug) !== `/tr/araclar/${m.trSlug}`) failures++;
}

if (failures === 0) {
  console.log(`SUCCESS: All 3,150 routing permutations (35 tools * 90 directions) passed with 100% precision!`);
} else {
  console.error(`FAILED with ${failures} routing failures.`);
  process.exit(1);
}
