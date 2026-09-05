const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports from slug-map
const jaImports = `  getJaUrlForEnSlug,
  getJaUrlForEsSlug,
  getJaUrlForDeSlug,
  getJaUrlForFrSlug,
  getJaUrlForPtSlug,
  getJaUrlForItSlug,
  getJaUrlForNlSlug,
  getJaUrlForPlSlug,
  getJaUrlForTrSlug,
  getJaUrlForSvSlug,
  getJaUrlForRoSlug,
  getJaUrlForIdSlug,
  getJaUrlForRuSlug,
  getJaUrlForUkSlug,
  getJaUrlForViSlug,
  getEnUrlForJaSlug,
  getEsUrlForJaSlug,
  getDeUrlForJaSlug,
  getFrUrlForJaSlug,
  getPtUrlForJaSlug,
  getItUrlForJaSlug,
  getNlUrlForJaSlug,
  getPlUrlForJaSlug,
  getTrUrlForJaSlug,
  getSvUrlForJaSlug,
  getRoUrlForJaSlug,
  getIdUrlForJaSlug,
  getRuUrlForJaSlug,
  getUkUrlForJaSlug,
  getViUrlForJaSlug,
`;

c = c.replace(
  '  getRuUrlForViSlug,\n  getUkUrlForViSlug,\n',
  '  getRuUrlForViSlug,\n  getUkUrlForViSlug,\n' + jaImports
);

// 2. isJa detection
c = c.replace(
  'const isVi = cleanPath.startsWith("/vi");',
  'const isVi = cleanPath.startsWith("/vi");\n  const isJa = cleanPath.startsWith("/ja");'
);

// 3. Document lang sync
c = c.replace(
  'document.documentElement.lang = isVi ? "vi"',
  'document.documentElement.lang = isJa ? "ja" : isVi ? "vi"'
);
c = c.replace(
  '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu, isUk, isVi]);',
  '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu, isUk, isVi, isJa]);'
);

// 4. let jaUrl
c = c.replace(
  'let viUrl = "/vi";',
  'let viUrl = "/vi";\n  let jaUrl = "/ja";'
);

// 5. Japanese routing block
const jaBlock = `  if (isJa) {
    jaUrl = cleanPath;

    if (cleanPath === "/ja") {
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
      viUrl = "/vi";
    } else if (cleanPath.startsWith("/ja/tsuru/")) {
      const jaSlug = cleanPath.replace("/ja/tsuru/", "");
      enUrl = getEnUrlForJaSlug(jaSlug);
      esUrl = getEsUrlForJaSlug(jaSlug);
      deUrl = getDeUrlForJaSlug(jaSlug);
      frUrl = getFrUrlForJaSlug(jaSlug);
      ptUrl = getPtUrlForJaSlug(jaSlug);
      itUrl = getItUrlForJaSlug(jaSlug);
      nlUrl = getNlUrlForJaSlug(jaSlug);
      plUrl = getPlUrlForJaSlug(jaSlug);
      trUrl = getTrUrlForJaSlug(jaSlug);
      svUrl = getSvUrlForJaSlug(jaSlug);
      roUrl = getRoUrlForJaSlug(jaSlug);
      idUrl = getIdUrlForJaSlug(jaSlug);
      ruUrl = getRuUrlForJaSlug(jaSlug);
      ukUrl = getUkUrlForJaSlug(jaSlug);
      viUrl = getViUrlForJaSlug(jaSlug);
    } else if (cleanPath === "/ja/tsuru") {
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
      viUrl = "/vi/cong-cu";
    } else if (cleanPath === "/ja/watashitachi-ni-tsuite") {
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
      viUrl = "/vi/ve-chung-toi";
    } else if (cleanPath === "/ja/puraibasi-porisi") {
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
      viUrl = "/vi/chinh-sach-bao-mat";
    } else if (cleanPath === "/ja/riyou-kiyaku") {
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
      viUrl = "/vi/dieu-khoan-su-dung";
    } else {
      enUrl = cleanPath.replace(/^\\/ja/, "") || "/";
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
      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isVi) {', jaBlock + 'if (isVi) {');

// 6. Add jaUrl to Vietnamese block
c = c.replace(
  '      ukUrl = "/uk";\n    } else if (cleanPath.startsWith("/vi/cong-cu/")) {',
  '      ukUrl = "/uk";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/vi/cong-cu/")) {'
);
c = c.replace(
  '      ukUrl = getUkUrlForViSlug(viSlug);\n    } else if (cleanPath === "/vi/cong-cu") {',
  '      ukUrl = getUkUrlForViSlug(viSlug);\n      jaUrl = getJaUrlForViSlug(viSlug);\n    } else if (cleanPath === "/vi/cong-cu") {'
);
c = c.replace(
  '      ukUrl = "/uk/instrumenty";\n    } else if (cleanPath === "/vi/ve-chung-toi") {',
  '      ukUrl = "/uk/instrumenty";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/vi/ve-chung-toi") {'
);
c = c.replace(
  '      ukUrl = "/uk/pro-nas";\n    } else if (cleanPath === "/vi/chinh-sach-bao-mat") {',
  '      ukUrl = "/uk/pro-nas";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/vi/chinh-sach-bao-mat") {'
);
c = c.replace(
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n    } else if (cleanPath === "/vi/dieu-khoan-su-dung") {',
  '      ukUrl = "/uk/polityka-konfidentsiinosti";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/vi/dieu-khoan-su-dung") {'
);
c = c.replace(
  '      ukUrl = "/uk/umovy-vykorystannya";\n    } else {',
  '      ukUrl = "/uk/umovy-vykorystannya";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isUk) {',
  '      ukUrl = `/uk${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isUk) {'
);

// 7. Add jaUrl to Ukrainian block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/uk/instrumenty/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/uk/instrumenty/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForUkSlug(ukSlug);\n    } else if (cleanPath === "/uk/instrumenty") {',
  '      viUrl = getViUrlForUkSlug(ukSlug);\n      jaUrl = getJaUrlForUkSlug(ukSlug);\n    } else if (cleanPath === "/uk/instrumenty") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/uk/pro-nas") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/uk/pro-nas") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/uk/polityka-konfidentsiinosti") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/uk/polityka-konfidentsiinosti") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/uk/umovy-vykorystannya") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/uk/umovy-vykorystannya") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRu) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRu) {'
);

// 8. Add jaUrl to Russian block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/ru/instrumenty/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/ru/instrumenty/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForRuSlug(ruSlug);\n    } else if (cleanPath === "/ru/instrumenty") {',
  '      viUrl = getViUrlForRuSlug(ruSlug);\n      jaUrl = getJaUrlForRuSlug(ruSlug);\n    } else if (cleanPath === "/ru/instrumenty") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/ru/o-nas") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/ru/o-nas") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/ru/politika-konfidencialnosti") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/ru/politika-konfidencialnosti") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isId) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isId) {'
);

// 9. Add jaUrl to Indonesian block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/id/alat/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/id/alat/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {',
  '      viUrl = getViUrlForIdSlug(idSlug);\n      jaUrl = getJaUrlForIdSlug(idSlug);\n    } else if (cleanPath === "/id/alat") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/id/tentang-kami") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/id/tentang-kami") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/id/kebijakan-privasi") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/id/kebijakan-privasi") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/id/syarat-ketentuan") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/id/syarat-ketentuan") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isRo) {'
);

// 10. Add jaUrl to Romanian block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/ro/instrumente/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {',
  '      viUrl = getViUrlForRoSlug(roSlug);\n      jaUrl = getJaUrlForRoSlug(roSlug);\n    } else if (cleanPath === "/ro/instrumente") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/ro/despre-noi") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/ro/despre-noi") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/ro/politica-de-confidentialitate") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/ro/termeni-si-conditii") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isSv) {'
);

// 11. Add jaUrl to Swedish block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {',
  '      viUrl = getViUrlForSvSlug(svSlug);\n      jaUrl = getJaUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/sv/om-oss") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/sv/om-oss") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/sv/integritetspolicy") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/sv/integritetspolicy") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/sv/anvandarvillkor") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/sv/anvandarvillkor") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {'
);

// 12. Add jaUrl to Turkish block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {',
  '      viUrl = getViUrlForTrSlug(trSlug);\n      jaUrl = getJaUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/tr/hakkimizda") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/tr/hakkimizda") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/tr/gizlilik") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/tr/gizlilik") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/tr/kosullar") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/tr/kosullar") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {'
);

// 13. Add jaUrl to Polish block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {',
  '      viUrl = getViUrlForPlSlug(plSlug);\n      jaUrl = getJaUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/pl/o-nas") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/pl/o-nas") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/pl/prywatnosc") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/pl/prywatnosc") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/pl/regulamin") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/pl/regulamin") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {'
);

// 14. Add jaUrl to Dutch block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/nl/tools/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/nl/tools/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {',
  '      viUrl = getViUrlForNlSlug(nlSlug);\n      jaUrl = getJaUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/nl/over-ons") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/nl/over-ons") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/nl/privacy") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/nl/privacy") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/nl/voorwaarden") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/nl/voorwaarden") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {'
);

// 15. Add jaUrl to Italian block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {',
  '      viUrl = getViUrlForItSlug(itSlug);\n      jaUrl = getJaUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/it/chi-siamo") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/it/chi-siamo") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/it/privacy") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/it/privacy") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/it/termini") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/it/termini") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {'
);

// 16. Add jaUrl to Portuguese block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {',
  '      viUrl = getViUrlForPtSlug(ptSlug);\n      jaUrl = getJaUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/pt/sobre-nos") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/pt/sobre-nos") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/pt/privacidade") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/pt/privacidade") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/pt/termos") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/pt/termos") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {'
);

// 17. Add jaUrl to French block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/fr/outils/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/fr/outils/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {',
  '      viUrl = getViUrlForFrSlug(frSlug);\n      jaUrl = getJaUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/fr/a-propos") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/fr/a-propos") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/fr/confidentialite") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/fr/confidentialite") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/fr/conditions") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/fr/conditions") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {'
);

// 18. Add jaUrl to German block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {',
  '      viUrl = getViUrlForDeSlug(deSlug);\n      jaUrl = getJaUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/de/ueber-uns") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/de/ueber-uns") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/de/datenschutz") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/de/datenschutz") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {'
);

// 19. Add jaUrl to Spanish block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {',
  '      viUrl = getViUrlForEsSlug(esSlug);\n      jaUrl = getJaUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/es/sobre-nosotros") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/es/sobre-nosotros") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/es/privacidad") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/es/privacidad") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/es/terminos") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/es/terminos") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {',
  '      viUrl = `/vi${enUrl === "/" ? "" : enUrl}`;\n      jaUrl = `/ja${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {'
);

// 20. Add jaUrl to English block
c = c.replace(
  '      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/tools/")) {',
  '      viUrl = "/vi";\n      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/tools/")) {'
);
c = c.replace(
  '      viUrl = getViUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {',
  '      viUrl = getViUrlForEnSlug(enSlug);\n      jaUrl = getJaUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {'
);
c = c.replace(
  '      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/about") {',
  '      viUrl = "/vi/cong-cu";\n      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/about") {'
);
c = c.replace(
  '      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/privacy") {',
  '      viUrl = "/vi/ve-chung-toi";\n      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/privacy") {'
);
c = c.replace(
  '      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/terms") {',
  '      viUrl = "/vi/chinh-sach-bao-mat";\n      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/terms") {'
);
c = c.replace(
  '      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {',
  '      viUrl = "/vi/dieu-khoan-su-dung";\n      jaUrl = "/ja/riyou-kiyaku";\n    } else {'
);
c = c.replace(
  '      viUrl = `/vi${cleanPath === "/" ? "" : cleanPath}`;\n    }\n  }',
  '      viUrl = `/vi${cleanPath === "/" ? "" : cleanPath}`;\n      jaUrl = `/ja${cleanPath === "/" ? "" : cleanPath}`;\n    }\n  }'
);

// 21. Update homeHref, toolsHref, homeLabel, toolsLabel, langLabel
c = c.replace(
  'const homeHref = isVi ? "/vi" :',
  'const homeHref = isJa ? "/ja" : isVi ? "/vi" :'
);
c = c.replace(
  'const toolsHref = isVi ? "/vi/cong-cu" :',
  'const toolsHref = isJa ? "/ja/tsuru" : isVi ? "/vi/cong-cu" :'
);
c = c.replace(
  'const homeLabel = isRu ? "Главная"',
  'const homeLabel = isJa ? "ホーム" : isRu ? "Главная"'
);
c = c.replace(
  'const toolsLabel = isVi ? "Công cụ" :',
  'const toolsLabel = isJa ? "ツール" : isVi ? "Công cụ" :'
);
c = c.replace(
  'const langLabel = isVi ? "🇻🇳 VI" :',
  'const langLabel = isJa ? "🇯🇵 JA" : isVi ? "🇻🇳 VI" :'
);

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Successfully updated Header.tsx logic for Japanese!");
