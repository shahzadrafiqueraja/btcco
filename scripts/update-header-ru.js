const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports from slug-map
c = c.replace(
  '  getRoUrlForIdSlug,\n',
  '  getRoUrlForIdSlug,\n  getRuUrlForEnSlug,\n  getRuUrlForEsSlug,\n  getRuUrlForDeSlug,\n  getRuUrlForFrSlug,\n  getRuUrlForPtSlug,\n  getRuUrlForItSlug,\n  getRuUrlForNlSlug,\n  getRuUrlForPlSlug,\n  getRuUrlForTrSlug,\n  getRuUrlForSvSlug,\n  getRuUrlForRoSlug,\n  getRuUrlForIdSlug,\n  getEnUrlForRuSlug,\n  getEsUrlForRuSlug,\n  getDeUrlForRuSlug,\n  getFrUrlForRuSlug,\n  getPtUrlForRuSlug,\n  getItUrlForRuSlug,\n  getNlUrlForRuSlug,\n  getPlUrlForRuSlug,\n  getTrUrlForRuSlug,\n  getSvUrlForRuSlug,\n  getRoUrlForRuSlug,\n  getIdUrlForRuSlug,\n'
);

// 2. isRu
c = c.replace('const isId = cleanPath.startsWith("/id");', 'const isId = cleanPath.startsWith("/id");\n  const isRu = cleanPath.startsWith("/ru");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isId ? "id"',
  'document.documentElement.lang = isRu ? "ru" : isId ? "id"'
);
c = c.replace('}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId]);', '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu]);');

// 4. let ruUrl
c = c.replace('let idUrl = "/id";', 'let idUrl = "/id";\n  let ruUrl = "/ru";');

// 5. Russian routing block
const ruBlock = `  if (isRu) {
    ruUrl = cleanPath;

    if (cleanPath === "/ru") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
    } else if (cleanPath.startsWith("/ru/instrumenty/")) {
      const ruSlug = cleanPath.replace("/ru/instrumenty/", "");
      enUrl = getEnUrlForRuSlug(ruSlug);
      esUrl = getEsUrlForRuSlug(ruSlug);
      deUrl = getDeUrlForRuSlug(ruSlug);
      frUrl = getFrUrlForRuSlug(ruSlug);
      ptUrl = getPtUrlForRuSlug(ruSlug);
      itUrl = getItUrlForRuSlug(ruSlug);
      nlUrl = getNlUrlForRuSlug(ruSlug);
      plUrl = getPlUrlForRuSlug(ruSlug);
      trUrl = getTrUrlForRuSlug(ruSlug);
      svUrl = getSvUrlForRuSlug(ruSlug);
      roUrl = getRoUrlForRuSlug(ruSlug);
      idUrl = getIdUrlForRuSlug(ruSlug);
    } else if (cleanPath === "/ru/instrumenty") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
    } else if (cleanPath === "/ru/o-nas") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
    } else if (cleanPath === "/ru/politika-konfidencialnosti") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
    } else {
      enUrl = cleanPath.replace(/^\\/ru/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isId) {', ruBlock + 'if (isId) {');

// 6. Add ruUrl to Indonesian block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/id/alat/")) {', '      roUrl = "/ro";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/id/alat/")) {');
c = c.replace('      roUrl = getRoUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {', '      roUrl = getRoUrlForIdSlug(idSlug);\n      ruUrl = getRuUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/id/tentang-kami") {', '      roUrl = "/ro/instrumente";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/id/tentang-kami") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/id/kebijakan-privasi") {', '      roUrl = "/ro/despre-noi";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/id/kebijakan-privasi") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/id/syarat-ketentuan") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/id/syarat-ketentuan") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {');

// 7. Add ruUrl to RO block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {');
c = c.replace('      idUrl = getIdUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {', '      idUrl = getIdUrlForRoSlug(roSlug);\n      ruUrl = getRuUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/ro/despre-noi") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/ro/despre-noi") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {');

// 8. Add ruUrl to SV block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {');
c = c.replace('      idUrl = getIdUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {', '      idUrl = getIdUrlForSvSlug(svSlug);\n      ruUrl = getRuUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/sv/om-oss") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/sv/om-oss") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/sv/integritetspolicy") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/sv/integritetspolicy") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/sv/anvandarvillkor") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/sv/anvandarvillkor") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {');

// 9. Add ruUrl to TR block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {');
c = c.replace('      idUrl = getIdUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {', '      idUrl = getIdUrlForTrSlug(trSlug);\n      ruUrl = getRuUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/tr/hakkimizda") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/tr/hakkimizda") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/tr/gizlilik") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/tr/gizlilik") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/tr/kosullar") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/tr/kosullar") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {');

// 10. Add ruUrl to PL block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {');
c = c.replace('      idUrl = getIdUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {', '      idUrl = getIdUrlForPlSlug(plSlug);\n      ruUrl = getRuUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/pl/o-nas") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/pl/o-nas") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/pl/prywatnosc") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/pl/prywatnosc") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/pl/regulamin") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/pl/regulamin") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {');

// 11. Add ruUrl to NL block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/nl/tools/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/nl/tools/")) {');
c = c.replace('      idUrl = getIdUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {', '      idUrl = getIdUrlForNlSlug(nlSlug);\n      ruUrl = getRuUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/nl/over-ons") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/nl/over-ons") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/nl/privacy") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/nl/privacy") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/nl/voorwaarden") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/nl/voorwaarden") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {');

// 12. Add ruUrl to IT block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {');
c = c.replace('      idUrl = getIdUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {', '      idUrl = getIdUrlForItSlug(itSlug);\n      ruUrl = getRuUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/it/chi-siamo") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/it/chi-siamo") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/it/privacy") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/it/privacy") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/it/termini") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/it/termini") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {');

// 13. Add ruUrl to PT block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace('      idUrl = getIdUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {', '      idUrl = getIdUrlForPtSlug(ptSlug);\n      ruUrl = getRuUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/pt/sobre-nos") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/pt/privacidade") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/pt/termos") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {');

// 14. Add ruUrl to FR block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      idUrl = getIdUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      idUrl = getIdUrlForFrSlug(frSlug);\n      ruUrl = getRuUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/fr/a-propos") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/fr/confidentialite") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/fr/conditions") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 15. Add ruUrl to DE block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      idUrl = getIdUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      idUrl = getIdUrlForDeSlug(deSlug);\n      ruUrl = getRuUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/de/ueber-uns") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/de/datenschutz") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 16. Add ruUrl to ES block
c = c.replace('      idUrl = "/id";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      idUrl = "/id";\n      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      idUrl = getIdUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      idUrl = getIdUrlForEsSlug(esSlug);\n      ruUrl = getRuUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/es/privacidad") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/es/terminos") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 17. Add ruUrl to EN block
c = c.replace('    idUrl = "/id";\n    if (cleanPath.startsWith("/tools/")) {', '    idUrl = "/id";\n    ruUrl = "/ru";\n    if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      idUrl = getIdUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      idUrl = getIdUrlForEnSlug(enSlug);\n      ruUrl = getRuUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      idUrl = "/id/alat";\n    } else if (cleanPath === "/about") {', '      idUrl = "/id/alat";\n      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/about") {');
c = c.replace('      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/privacy") {', '      idUrl = "/id/tentang-kami";\n      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/terms") {', '      idUrl = "/id/kebijakan-privasi";\n      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      idUrl = "/id/syarat-ketentuan";\n    } else {', '      idUrl = "/id/syarat-ketentuan";\n      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {');
c = c.replace('      idUrl = `/id${cleanPath}`;\n    }\n  }', '      idUrl = `/id${cleanPath}`;\n      ruUrl = `/ru${cleanPath}`;\n    }\n  }');

// 18. Nav links
c = c.replace('const homeHref = isId ? "/id"', 'const homeHref = isRu ? "/ru" : isId ? "/id"');
c = c.replace('const toolsHref = isId ? "/id/alat"', 'const toolsHref = isRu ? "/ru/instrumenty" : isId ? "/id/alat"');
c = c.replace('const homeLabel = isId ? "Beranda"', 'const homeLabel = isRu ? "Главная" : isId ? "Beranda"');
c = c.replace('const toolsLabel = isId ? "Alat"', 'const toolsLabel = isRu ? "Инструменты" : isId ? "Alat"');
c = c.replace('const langLabel = isId ? "🇮🇩 ID"', 'const langLabel = isRu ? "🇷🇺 RU" : isId ? "🇮🇩 ID"');

// 19. Dropdown condition for EN
c = c.replace('&& !isId ?', '&& !isId && !isRu ?');
c = c.replace('&& !isId && <span', '&& !isId && !isRu && <span');

// 20. Dropdown Russian item
const ruDropdown = `                <a
                  href={ruUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isRu ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇷🇺</span>
                    <span>Русский</span>
                  </span>
                  {isRu && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={idUrl}', ruDropdown + '\n                <a\n                  href={idUrl}');

// 21. Mobile Drawer
c = c.replace('isId ? "Bahasa / Language" :', 'isRu ? "Язык / Language" : isId ? "Bahasa / Language" :');
c = c.replace('&& !isId\n', '&& !isId && !isRu\n');

const ruMobile = `                <a
                  href={ruUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isRu
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇷🇺</span>
                  <span>RU</span>
                </a>`;

c = c.replace('                <a\n                  href={idUrl}', ruMobile + '\n                <a\n                  href={idUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Successfully updated Header.tsx with 13-way language switcher!");
