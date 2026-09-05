const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports from slug-map
const ukImports = `  getUkUrlForEnSlug,
  getUkUrlForEsSlug,
  getUkUrlForDeSlug,
  getUkUrlForFrSlug,
  getUkUrlForPtSlug,
  getUkUrlForItSlug,
  getUkUrlForNlSlug,
  getUkUrlForPlSlug,
  getUkUrlForTrSlug,
  getUkUrlForSvSlug,
  getUkUrlForRoSlug,
  getUkUrlForIdSlug,
  getUkUrlForRuSlug,
  getEnUrlForUkSlug,
  getEsUrlForUkSlug,
  getDeUrlForUkSlug,
  getFrUrlForUkSlug,
  getPtUrlForUkSlug,
  getItUrlForUkSlug,
  getNlUrlForUkSlug,
  getPlUrlForUkSlug,
  getTrUrlForUkSlug,
  getSvUrlForUkSlug,
  getRoUrlForUkSlug,
  getIdUrlForUkSlug,
  getRuUrlForUkSlug,
`;

c = c.replace(
  '  getRoUrlForRuSlug,\n  getIdUrlForRuSlug,\n',
  '  getRoUrlForRuSlug,\n  getIdUrlForRuSlug,\n' + ukImports
);

// 2. isUk detection
c = c.replace(
  'const isRu = cleanPath.startsWith("/ru");',
  'const isRu = cleanPath.startsWith("/ru");\n  const isUk = cleanPath.startsWith("/uk");'
);

// 3. Document lang sync
c = c.replace(
  'document.documentElement.lang = isRu ? "ru"',
  'document.documentElement.lang = isUk ? "uk" : isRu ? "ru"'
);
c = c.replace(
  '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu]);',
  '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu, isUk]);'
);

// 4. let ukUrl
c = c.replace(
  'let ruUrl = "/ru";',
  'let ruUrl = "/ru";\n  let ukUrl = "/uk";'
);

// 5. Ukrainian routing block
const ukBlock = `  if (isUk) {
    ukUrl = cleanPath;

    if (cleanPath === "/uk") {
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
      ruUrl = "/ru";
    } else if (cleanPath.startsWith("/uk/instrumenty/")) {
      const ukSlug = cleanPath.replace("/uk/instrumenty/", "");
      enUrl = getEnUrlForUkSlug(ukSlug);
      esUrl = getEsUrlForUkSlug(ukSlug);
      deUrl = getDeUrlForUkSlug(ukSlug);
      frUrl = getFrUrlForUkSlug(ukSlug);
      ptUrl = getPtUrlForUkSlug(ukSlug);
      itUrl = getItUrlForUkSlug(ukSlug);
      nlUrl = getNlUrlForUkSlug(ukSlug);
      plUrl = getPlUrlForUkSlug(ukSlug);
      trUrl = getTrUrlForUkSlug(ukSlug);
      svUrl = getSvUrlForUkSlug(ukSlug);
      roUrl = getRoUrlForUkSlug(ukSlug);
      idUrl = getIdUrlForUkSlug(ukSlug);
      ruUrl = getRuUrlForUkSlug(ukSlug);
    } else if (cleanPath === "/uk/instrumenty") {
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
      ruUrl = "/ru/instrumenty";
    } else if (cleanPath === "/uk/pro-nas") {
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
      ruUrl = "/ru/o-nas";
    } else if (cleanPath === "/uk/polityka-konfidentsiinosti") {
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
      ruUrl = "/ru/politika-konfidencialnosti";
    } else if (cleanPath === "/uk/umovy-vykorystannya") {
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
      ruUrl = "/ru/usloviya-ispolzovaniya";
    } else {
      enUrl = cleanPath.replace(/^\\/uk/, "") || "/";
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
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isRu) {', ukBlock + 'if (isRu) {');

// 6. Add ukUrl to Russian block
c = c.replace(
  '      idUrl = "/id";\n    } else if (cleanPath.startsWith("/ru/instrumenty/")) {',
  '      idUrl = "/id";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/ru/instrumenty/")) {'
);
c = c.replace(
  '      idUrl = getIdUrlForRuSlug(ruSlug);\n    } else if (cleanPath === "/ru/instrumenty") {',
  '      idUrl = getIdUrlForRuSlug(ruSlug);\n      ukUrl = getUkUrlForRuSlug(ruSlug);\n    } else if (cleanPath === "/ru/instrumenty") {'
);
c = c.replace(
  '      idUrl = "/id/alat";\n    } else if (cleanPath === "/ru/o-nas") {',
  '      idUrl = "/id/alat";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/ru/o-nas") {'
);
c = c.replace(
  '      idUrl = "/id/tentang-kami";\n    } else if (cleanPath === "/ru/politika-konfidencialnosti") {',
  '      idUrl = "/id/tentang-kami";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/ru/politika-konfidencialnosti") {'
);
c = c.replace(
  '      idUrl = "/id/kebijakan-privasi";\n    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {',
  '      idUrl = "/id/kebijakan-privasi";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {'
);
c = c.replace(
  '      idUrl = "/id/syarat-ketentuan";\n    } else {',
  '      idUrl = "/id/syarat-ketentuan";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isId) {',
  '      idUrl = `/id${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isId) {'
);

// 7. Add ukUrl to Indonesian block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/id/alat/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/id/alat/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {',
  '      ruUrl = getRuUrlForIdSlug(idSlug);\n      ukUrl = getUkUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/id/tentang-kami") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/id/tentang-kami") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/id/kebijakan-privasi") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/id/kebijakan-privasi") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/id/syarat-ketentuan") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/id/syarat-ketentuan") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {'
);

// 8. Add ukUrl to RO block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {',
  '      ruUrl = getRuUrlForRoSlug(roSlug);\n      ukUrl = getUkUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/ro/despre-noi") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/ro/despre-noi") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {'
);

// 9. Add ukUrl to SV block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {',
  '      ruUrl = getRuUrlForSvSlug(svSlug);\n      ukUrl = getUkUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/sv/om-oss") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/sv/om-oss") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/sv/integritetspolicy") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/sv/integritetspolicy") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/sv/anvandarvillkor") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/sv/anvandarvillkor") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {'
);

// 10. Add ukUrl to TR block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {',
  '      ruUrl = getRuUrlForTrSlug(trSlug);\n      ukUrl = getUkUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/tr/hakkimizda") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/tr/hakkimizda") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/tr/gizlilik") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/tr/gizlilik") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/tr/kosullar") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/tr/kosullar") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {'
);

// 11. Add ukUrl to PL block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {',
  '      ruUrl = getRuUrlForPlSlug(plSlug);\n      ukUrl = getUkUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/pl/o-nas") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/pl/o-nas") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/pl/prywatnosc") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/pl/prywatnosc") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/pl/regulamin") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/pl/regulamin") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {'
);

// 12. Add ukUrl to NL block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/nl/tools/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/nl/tools/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {',
  '      ruUrl = getRuUrlForNlSlug(nlSlug);\n      ukUrl = getUkUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/nl/over-ons") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/nl/over-ons") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/nl/privacy") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/nl/privacy") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/nl/voorwaarden") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/nl/voorwaarden") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {'
);

// 13. Add ukUrl to IT block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {',
  '      ruUrl = getRuUrlForItSlug(itSlug);\n      ukUrl = getUkUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/it/chi-siamo") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/it/chi-siamo") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/it/privacy") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/it/privacy") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/it/termini") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/it/termini") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {'
);

// 14. Add ukUrl to PT block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {',
  '      ruUrl = getRuUrlForPtSlug(ptSlug);\n      ukUrl = getUkUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/pt/sobre-nos") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/pt/sobre-nos") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/pt/privacidade") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/pt/privacidade") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/pt/termos") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/pt/termos") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {'
);

// 15. Add ukUrl to FR block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/fr/outils/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/fr/outils/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {',
  '      ruUrl = getRuUrlForFrSlug(frSlug);\n      ukUrl = getUkUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/fr/a-propos") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/fr/a-propos") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/fr/confidentialite") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/fr/confidentialite") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/fr/conditions") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/fr/conditions") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {'
);

// 16. Add ukUrl to DE block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {',
  '      ruUrl = getRuUrlForDeSlug(deSlug);\n      ukUrl = getUkUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/de/ueber-uns") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/de/ueber-uns") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/de/datenschutz") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/de/datenschutz") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {'
);

// 17. Add ukUrl to ES block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {',
  '      ruUrl = getRuUrlForEsSlug(esSlug);\n      ukUrl = getUkUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/es/sobre-nosotros") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/es/sobre-nosotros") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/es/privacidad") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/es/privacidad") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/es/terminos") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/es/terminos") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {'
);

// 18. Add ukUrl to EN block (default)
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/tools/")) {',
  '      ruUrl = "/ru";\n      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/tools/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {',
  '      ruUrl = getRuUrlForEnSlug(enSlug);\n      ukUrl = getUkUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/about") {',
  '      ruUrl = "/ru/instrumenty";\n      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/about") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/privacy") {',
  '      ruUrl = "/ru/o-nas";\n      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/privacy") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/terms") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/terms") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      ukUrl = "/uk/umovy-vykorystannya";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${cleanPath === "/" ? "" : cleanPath}`;\n    }\n  }',
  '      ruUrl = `/ru${cleanPath === "/" ? "" : cleanPath}`;\n      ukUrl = `/uk${cleanPath === "/" ? "" : cleanPath}`;\n    }\n  }'
);

// 19. Update langLabel
c = c.replace(
  'const langLabel = isRu ? "🇷🇺 RU"',
  'const langLabel = isUk ? "🇺🇦 UK" : isRu ? "🇷🇺 RU"'
);

// 20. Update nav links in Header
c = c.replace(
  'isRu ? "/ru" :',
  'isUk ? "/uk" : isRu ? "/ru" :'
);
c = c.replace(
  'isRu ? "/ru/instrumenty" :',
  'isUk ? "/uk/instrumenty" : isRu ? "/ru/instrumenty" :'
);
c = c.replace(
  'isRu ? "Инструменты" :',
  'isUk ? "Інструменти" : isRu ? "Инструменты" :'
);

// 21. Add Ukrainian to language dropdowns
const desktopUkLink = `                  <Link
                    href={ukUrl}
                    onClick={() => setIsLangOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-[var(--card-border)]/50 transition-colors"
                    style={{
                      color: isUk ? "var(--accent)" : "var(--foreground)",
                      fontWeight: isUk ? 600 : 400,
                    }}
                  >
                    <span>🇺🇦</span>
                    <span>Українська</span>
                    {isUk && <span className="ml-auto text-[10px]">✓</span>}
                  </Link>\n`;

c = c.replace(
  '                  <Link\n                    href={ruUrl}',
  desktopUkLink + '                  <Link\n                    href={ruUrl}'
);

const mobileUkLink = `                <Link
                  href={ukUrl}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors"
                  style={{
                    backgroundColor: isUk ? "var(--accent)" : "transparent",
                    color: isUk ? "#000" : "var(--foreground)",
                    fontWeight: isUk ? 600 : 400,
                  }}
                >
                  <span>🇺🇦</span>
                  <span>Українська</span>
                  {isUk && <span className="ml-auto text-[10px]">✓</span>}
                </Link>\n`;

c = c.replace(
  '                <Link\n                  href={ruUrl}',
  mobileUkLink + '                <Link\n                  href={ruUrl}'
);

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Successfully updated Header.tsx for Ukrainian!");
