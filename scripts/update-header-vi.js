const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports from slug-map
const viImports = `  getViUrlForEnSlug,
  getViUrlForEsSlug,
  getViUrlForDeSlug,
  getViUrlForFrSlug,
  getViUrlForPtSlug,
  getViUrlForItSlug,
  getViUrlForNlSlug,
  getViUrlForPlSlug,
  getViUrlForTrSlug,
  getViUrlForSvSlug,
  getViUrlForRoSlug,
  getViUrlForIdSlug,
  getViUrlForRuSlug,
  getViUrlForUkSlug,
  getEnUrlForViSlug,
  getEsUrlForViSlug,
  getDeUrlForViSlug,
  getFrUrlForViSlug,
  getPtUrlForViSlug,
  getItUrlForViSlug,
  getNlUrlForViSlug,
  getPlUrlForViSlug,
  getTrUrlForViSlug,
  getSvUrlForViSlug,
  getRoUrlForViSlug,
  getIdUrlForViSlug,
  getRuUrlForViSlug,
  getUkUrlForViSlug,
`;

c = c.replace(
  '  getRoUrlForUkSlug,\n  getIdUrlForUkSlug,\n  getRuUrlForUkSlug,\n',
  '  getRoUrlForUkSlug,\n  getIdUrlForUkSlug,\n  getRuUrlForUkSlug,\n' + viImports
);

// 2. isVi detection
c = c.replace(
  'const isUk = cleanPath.startsWith("/uk");',
  'const isUk = cleanPath.startsWith("/uk");\n  const isVi = cleanPath.startsWith("/vi");'
);

// 3. Document lang sync
c = c.replace(
  'document.documentElement.lang = isUk ? "uk"',
  'document.documentElement.lang = isVi ? "vi" : isUk ? "uk"'
);
c = c.replace(
  '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu, isUk]);',
  '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu, isUk, isVi]);'
);

// 4. let viUrl
c = c.replace(
  'let ukUrl = "/uk";',
  'let ukUrl = "/uk";\n  let viUrl = "/vi";'
);

// 5. Vietnamese routing block
const viBlock = `  if (isVi) {
    viUrl = cleanPath;

    if (cleanPath === "/vi") {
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
      ukUrl = "/uk";
    } else if (cleanPath.startsWith("/vi/cong-cu/")) {
      const viSlug = cleanPath.replace("/vi/cong-cu/", "");
      enUrl = getEnUrlForViSlug(viSlug);
      esUrl = getEsUrlForViSlug(viSlug);
      deUrl = getDeUrlForViSlug(viSlug);
      frUrl = getFrUrlForViSlug(viSlug);
      ptUrl = getPtUrlForViSlug(viSlug);
      itUrl = getItUrlForViSlug(viSlug);
      nlUrl = getNlUrlForViSlug(viSlug);
      plUrl = getPlUrlForViSlug(viSlug);
      trUrl = getTrUrlForViSlug(viSlug);
      svUrl = getSvUrlForViSlug(viSlug);
      roUrl = getRoUrlForViSlug(viSlug);
      idUrl = getIdUrlForViSlug(viSlug);
      ruUrl = getRuUrlForViSlug(viSlug);
      ukUrl = getUkUrlForViSlug(viSlug);
    } else if (cleanPath === "/vi/cong-cu") {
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
      ukUrl = "/uk/instrumenty";
    } else if (cleanPath === "/vi/ve-chung-toi") {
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
      ukUrl = "/uk/pro-nas";
    } else if (cleanPath === "/vi/chinh-sach-bao-mat") {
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
      ukUrl = "/uk/polityka-konfidentsiinosti";
    } else if (cleanPath === "/vi/dieu-khoan-su-dung") {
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
      ukUrl = "/uk/umovy-vykorystannya";
    } else {
      enUrl = cleanPath.replace(/^\\/vi/, "") || "/";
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
      ukUrl = "/uk" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isUk) {', viBlock + 'if (isUk) {');

// 6. Add viUrl to Ukrainian block
c = c.replace(
  '      ruUrl = "/ru";\n    } else if (cleanPath.startsWith("/uk/instrumenty/")) {',
  '      ruUrl = "/ru";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/uk/instrumenty/")) {'
);
c = c.replace(
  '      ruUrl = getRuUrlForUkSlug(ukSlug);\n    } else if (cleanPath === "/uk/instrumenty") {',
  '      ruUrl = getRuUrlForUkSlug(ukSlug);\n      viUrl = getViUrlForUkSlug(ukSlug);\n    } else if (cleanPath === "/uk/instrumenty") {'
);
c = c.replace(
  '      ruUrl = "/ru/instrumenty";\n    } else if (cleanPath === "/uk/pro-nas") {',
  '      ruUrl = "/ru/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/uk/pro-nas") {'
);
c = c.replace(
  '      ruUrl = "/ru/o-nas";\n    } else if (cleanPath === "/uk/polityka-konfidentsiinosti") {',
  '      ruUrl = "/ru/o-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/uk/polityka-konfidentsiinosti") {'
);
c = c.replace(
  '      ruUrl = "/ru/politika-konfidencialnosti";\n    } else if (cleanPath === "/uk/umovy-vykorystannya") {',
  '      ruUrl = "/ru/politika-konfidencialnosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/uk/umovy-vykorystannya") {'
);
c = c.replace(
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n    } else {',
  '      ruUrl = "/ru/usloviya-ispolzovaniya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRu) {',
  '      ruUrl = `/ru${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRu) {'
);

// 7. Add viUrl to Russian block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/ru/instrumenty/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/ru/instrumenty/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForRuSlug(ruSlug);\n    } else if (cleanPath === "/ru/instrumenty") {',
  '      ukUrl = getUkUrlForRuSlug(ruSlug);\n      viUrl = getViUrlForRuSlug(ruSlug);\n    } else if (cleanPath === "/ru/instrumenty") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/ru/o-nas") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/ru/o-nas") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/ru/politika-konfidencialnosti") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/ru/politika-konfidencialnosti") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isId) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isId) {'
);

// 8. Add viUrl to Indonesian block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/id/alat/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/id/alat/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {',
  '      ukUrl = getUkUrlForIdSlug(idSlug);\n      viUrl = getViUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/id/tentang-kami") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/id/tentang-kami") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/id/kebijakan-privasi") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/id/kebijakan-privasi") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/id/syarat-ketentuan") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/id/syarat-ketentuan") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {'
);

// 9. Add viUrl to RO block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {',
  '      ukUrl = getUkUrlForRoSlug(roSlug);\n      viUrl = getViUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/ro/despre-noi") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/ro/despre-noi") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {'
);

// 10. Add viUrl to SV block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {',
  '      ukUrl = getUkUrlForSvSlug(svSlug);\n      viUrl = getViUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/sv/om-oss") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/sv/om-oss") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/sv/integritetspolicy") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/sv/integritetspolicy") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/sv/anvandarvillkor") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/sv/anvandarvillkor") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {'
);

// 11. Add viUrl to TR block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {',
  '      ukUrl = getUkUrlForTrSlug(trSlug);\n      viUrl = getViUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/tr/hakkimizda") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/tr/hakkimizda") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/tr/gizlilik") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/tr/gizlilik") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/tr/kosullar") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/tr/kosullar") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {'
);

// 12. Add viUrl to PL block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {',
  '      ukUrl = getUkUrlForPlSlug(plSlug);\n      viUrl = getViUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/pl/o-nas") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/pl/o-nas") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/pl/prywatnosc") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/pl/prywatnosc") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/pl/regulamin") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/pl/regulamin") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {'
);

// 13. Add viUrl to NL block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/nl/tools/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/nl/tools/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {',
  '      ukUrl = getUkUrlForNlSlug(nlSlug);\n      viUrl = getViUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/nl/over-ons") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/nl/over-ons") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/nl/privacy") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/nl/privacy") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/nl/voorwaarden") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/nl/voorwaarden") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {'
);

// 14. Add viUrl to IT block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {',
  '      ukUrl = getUkUrlForItSlug(itSlug);\n      viUrl = getViUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/it/chi-siamo") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/it/chi-siamo") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/it/privacy") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/it/privacy") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/it/termini") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/it/termini") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {'
);

// 15. Add viUrl to PT block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {',
  '      ukUrl = getUkUrlForPtSlug(ptSlug);\n      viUrl = getViUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/pt/sobre-nos") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/pt/sobre-nos") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/pt/privacidade") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/pt/privacidade") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/pt/termos") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/pt/termos") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {'
);

// 16. Add viUrl to FR block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/fr/outils/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/fr/outils/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {',
  '      ukUrl = getUkUrlForFrSlug(frSlug);\n      viUrl = getViUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/fr/a-propos") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/fr/a-propos") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/fr/confidentialite") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/fr/confidentialite") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/fr/conditions") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/fr/conditions") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {'
);

// 17. Add viUrl to DE block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {',
  '      ukUrl = getUkUrlForDeSlug(deSlug);\n      viUrl = getViUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/de/ueber-uns") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/de/ueber-uns") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/de/datenschutz") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/de/datenschutz") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {'
);

// 18. Add viUrl to ES block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {',
  '      ukUrl = getUkUrlForEsSlug(esSlug);\n      viUrl = getViUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/es/sobre-nosotros") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/es/sobre-nosotros") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/es/privacidad") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/es/privacidad") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/es/terminos") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/es/terminos") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {'
);

// 19. Add viUrl to EN block (default)
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/tools/")) {',
  '      ukUrl = "/uk";\n      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/tools/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {',
  '      ukUrl = getUkUrlForEnSlug(enSlug);\n      viUrl = getViUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/about") {',
  '      ukUrl = "/uk/instrumenty";\n      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/about") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/privacy") {',
  '      ukUrl = "/uk/pro-nas";\n      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/privacy") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/terms") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/terms") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${cleanPath === "/" ? "" : cleanPath}`;\n    }\n  }',
  '      ukUrl = `/uk${cleanPath === "/" ? "" : cleanPath}`;\n      viUrl = `/vi${cleanPath === "/" ? "" : cleanPath}`;\n    }\n  }'
);

// 20. Update langLabel
c = c.replace(
  'const langLabel = isUk ? "🇺🇦 UK"',
  'const langLabel = isVi ? "🇻🇳 VI" : isUk ? "🇺🇦 UK"'
);

// 21. Update nav links in Header
c = c.replace(
  'isUk ? "/uk" :',
  'isVi ? "/vi" : isUk ? "/uk" :'
);
c = c.replace(
  'isUk ? "/uk/instrumenty" :',
  'isVi ? "/vi/cong-cu" : isUk ? "/uk/instrumenty" :'
);
c = c.replace(
  'isUk ? "Інструменти" :',
  'isVi ? "Công cụ" : isUk ? "Інструменти" :'
);

// 22. Add Vietnamese to language dropdowns
const desktopViLink = `                  <Link
                    href={viUrl}
                    onClick={() => setIsLangOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-[var(--card-border)]/50 transition-colors"
                    style={{
                      color: isVi ? "var(--accent)" : "var(--foreground)",
                      fontWeight: isVi ? 600 : 400,
                    }}
                  >
                    <span>🇻🇳</span>
                    <span>Tiếng Việt</span>
                    {isVi && <span className="ml-auto text-[10px]">✓</span>}
                  </Link>\n`;

c = c.replace(
  '                  <Link\n                    href={ukUrl}',
  desktopViLink + '                  <Link\n                    href={ukUrl}'
);

const mobileViLink = `                <Link
                  href={viUrl}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors"
                  style={{
                    backgroundColor: isVi ? "var(--accent)" : "transparent",
                    color: isVi ? "#000" : "var(--foreground)",
                    fontWeight: isVi ? 600 : 400,
                  }}
                >
                  <span>🇻🇳</span>
                  <span>Tiếng Việt</span>
                  {isVi && <span className="ml-auto text-[10px]">✓</span>}
                </Link>\n`;

c = c.replace(
  '                <Link\n                  href={ukUrl}',
  mobileViLink + '                <Link\n                  href={ukUrl}'
);

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Successfully updated Header.tsx for Vietnamese!");
