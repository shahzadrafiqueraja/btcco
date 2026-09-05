const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports from slug-map
c = c.replace(
  '  getSvUrlForRoSlug,\n',
  '  getSvUrlForRoSlug,\n  getIdUrlForEnSlug,\n  getIdUrlForEsSlug,\n  getIdUrlForDeSlug,\n  getIdUrlForFrSlug,\n  getIdUrlForPtSlug,\n  getIdUrlForItSlug,\n  getIdUrlForNlSlug,\n  getIdUrlForPlSlug,\n  getIdUrlForTrSlug,\n  getIdUrlForSvSlug,\n  getIdUrlForRoSlug,\n  getEnUrlForIdSlug,\n  getEsUrlForIdSlug,\n  getDeUrlForIdSlug,\n  getFrUrlForIdSlug,\n  getPtUrlForIdSlug,\n  getItUrlForIdSlug,\n  getNlUrlForIdSlug,\n  getPlUrlForIdSlug,\n  getTrUrlForIdSlug,\n  getSvUrlForIdSlug,\n  getRoUrlForIdSlug,\n'
);

// 2. isId
c = c.replace('const isRo = cleanPath.startsWith("/ro");', 'const isRo = cleanPath.startsWith("/ro");\n  const isId = cleanPath.startsWith("/id");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isRo ? "ro"',
  'document.documentElement.lang = isId ? "id" : isRo ? "ro"'
);
c = c.replace('}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo]);', '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId]);');

// 4. let idUrl
c = c.replace('let roUrl = "/ro";', 'let roUrl = "/ro";\n  let idUrl = "/id";');

// 5. Indonesian routing block
const idBlock = `  if (isId) {
    idUrl = cleanPath;

    if (cleanPath === "/id") {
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
    } else if (cleanPath.startsWith("/id/alat/")) {
      const idSlug = cleanPath.replace("/id/alat/", "");
      enUrl = getEnUrlForIdSlug(idSlug);
      esUrl = getEsUrlForIdSlug(idSlug);
      deUrl = getDeUrlForIdSlug(idSlug);
      frUrl = getFrUrlForIdSlug(idSlug);
      ptUrl = getPtUrlForIdSlug(idSlug);
      itUrl = getItUrlForIdSlug(idSlug);
      nlUrl = getNlUrlForIdSlug(idSlug);
      plUrl = getPlUrlForIdSlug(idSlug);
      trUrl = getTrUrlForIdSlug(idSlug);
      svUrl = getSvUrlForIdSlug(idSlug);
      roUrl = getRoUrlForIdSlug(idSlug);
    } else if (cleanPath === "/id/alat") {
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
    } else if (cleanPath === "/id/tentang-kami") {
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
    } else if (cleanPath === "/id/kebijakan-privasi") {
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
    } else if (cleanPath === "/id/syarat-ketentuan") {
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
    } else {
      enUrl = cleanPath.replace(/^\\/id/, "") || "/";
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
    }
  } else `;

c = c.replace('  if (isRo) {', idBlock + 'if (isRo) {');

// 6. Add idUrl to Romanian block
c = c.replace('      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {', '      svUrl = "/sv";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {');
c = c.replace('      svUrl = getSvUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {', '      svUrl = getSvUrlForRoSlug(roSlug);\n      idUrl = getIdUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {');
c = c.replace('      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/ro/despre-noi") {', '      svUrl = "/sv/verktyg";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/ro/despre-noi") {');
c = c.replace('      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {', '      svUrl = "/sv/om-oss";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {');
c = c.replace('      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {', '      svUrl = "/sv/integritetspolicy";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {');
c = c.replace('      svUrl = "/sv/anvandarvillkor";\n    } else {', '      svUrl = "/sv/anvandarvillkor";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {', '      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {');

// 7. Add idUrl to SV block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {');
c = c.replace('      roUrl = getRoUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {', '      roUrl = getRoUrlForSvSlug(svSlug);\n      idUrl = getIdUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/sv/om-oss") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/sv/om-oss") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/sv/integritetspolicy") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/sv/integritetspolicy") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/sv/anvandarvillkor") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/sv/anvandarvillkor") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {');

// 8. Add idUrl to TR block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {');
c = c.replace('      roUrl = getRoUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {', '      roUrl = getRoUrlForTrSlug(trSlug);\n      idUrl = getIdUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/tr/hakkimizda") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/tr/hakkimizda") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/tr/gizlilik") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/tr/gizlilik") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/tr/kosullar") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/tr/kosullar") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {');

// 9. Add idUrl to PL block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {');
c = c.replace('      roUrl = getRoUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {', '      roUrl = getRoUrlForPlSlug(plSlug);\n      idUrl = getIdUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/pl/o-nas") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/pl/o-nas") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/pl/prywatnosc") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/pl/prywatnosc") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/pl/regulamin") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/pl/regulamin") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {');

// 10. Add idUrl to NL block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/nl/tools/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/nl/tools/")) {');
c = c.replace('      roUrl = getRoUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {', '      roUrl = getRoUrlForNlSlug(nlSlug);\n      idUrl = getIdUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/nl/over-ons") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/nl/over-ons") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/nl/privacy") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/nl/privacy") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/nl/voorwaarden") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/nl/voorwaarden") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {');

// 11. Add idUrl to IT block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {');
c = c.replace('      roUrl = getRoUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {', '      roUrl = getRoUrlForItSlug(itSlug);\n      idUrl = getIdUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/it/chi-siamo") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/it/chi-siamo") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/it/privacy") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/it/privacy") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/it/termini") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/it/termini") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {');

// 12. Add idUrl to PT block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace('      roUrl = getRoUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {', '      roUrl = getRoUrlForPtSlug(ptSlug);\n      idUrl = getIdUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/pt/sobre-nos") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/pt/privacidade") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/pt/termos") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {');

// 13. Add idUrl to FR block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      roUrl = getRoUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      roUrl = getRoUrlForFrSlug(frSlug);\n      idUrl = getIdUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/fr/a-propos") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/fr/confidentialite") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/fr/conditions") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 14. Add idUrl to DE block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      roUrl = getRoUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      roUrl = getRoUrlForDeSlug(deSlug);\n      idUrl = getIdUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/de/ueber-uns") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/de/datenschutz") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 15. Add idUrl to ES block
c = c.replace('      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      roUrl = "/ro";\n      idUrl = "/id";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      roUrl = getRoUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      roUrl = getRoUrlForEsSlug(esSlug);\n      idUrl = getIdUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/es/privacidad") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/es/terminos") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 16. Add idUrl to EN block
c = c.replace('    roUrl = "/ro";\n    if (cleanPath.startsWith("/tools/")) {', '    roUrl = "/ro";\n    idUrl = "/id";\n    if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      roUrl = getRoUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      roUrl = getRoUrlForEnSlug(enSlug);\n      idUrl = getIdUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/about") {', '      roUrl = "/ro/instrumente";\n      idUrl = "/id/alat";\n    } else if (cleanPath === "/about") {');
c = c.replace('      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/privacy") {', '      roUrl = "/ro/despre-noi";\n      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/terms") {', '      roUrl = "/ro/politica-de-confidentialitate";\n      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      roUrl = "/ro/termeni-si-conditii";\n    } else {', '      roUrl = "/ro/termeni-si-conditii";\n      idUrl = "/id/syarat-ketentuan";\n    } else {');
c = c.replace('      roUrl = `/ro${cleanPath}`;\n    }\n  }', '      roUrl = `/ro${cleanPath}`;\n      idUrl = `/id${cleanPath}`;\n    }\n  }');

// 17. Nav links
c = c.replace('const homeHref = isRo ? "/ro"', 'const homeHref = isId ? "/id" : isRo ? "/ro"');
c = c.replace('const toolsHref = isRo ? "/ro/instrumente"', 'const toolsHref = isId ? "/id/alat" : isRo ? "/ro/instrumente"');
c = c.replace('const homeLabel = isRo ? "Acasă"', 'const homeLabel = isId ? "Beranda" : isRo ? "Acasă"');
c = c.replace('const toolsLabel = isRo ? "Instrumente"', 'const toolsLabel = isId ? "Alat" : isRo ? "Instrumente"');
c = c.replace('const langLabel = isRo ? "🇷🇴 RO"', 'const langLabel = isId ? "🇮🇩 ID" : isRo ? "🇷🇴 RO"');

// 18. Dropdown condition for EN
c = c.replace('&& !isRo ?', '&& !isRo && !isId ?');
c = c.replace('&& !isRo && <span', '&& !isRo && !isId && <span');

// 19. Dropdown Indonesian item
const idDropdown = `                <a
                  href={idUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isId ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇮🇩</span>
                    <span>Bahasa Indonesia</span>
                  </span>
                  {isId && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={roUrl}', idDropdown + '\n                <a\n                  href={roUrl}');

// 20. Mobile Drawer
c = c.replace('isRo ? "Limbă / Language" :', 'isId ? "Bahasa / Language" : isRo ? "Limbă / Language" :');
c = c.replace('&& !isRo\n', '&& !isRo && !isId\n');

const idMobile = `                <a
                  href={idUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isId
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇮🇩</span>
                  <span>ID</span>
                </a>`;

c = c.replace('                <a\n                  href={roUrl}', idMobile + '\n                <a\n                  href={roUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Successfully updated Header.tsx with 12-way language switcher!");
