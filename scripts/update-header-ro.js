const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports
c = c.replace(
  '  getTrUrlForSvSlug,\n',
  '  getTrUrlForSvSlug,\n  getRoUrlForEnSlug,\n  getRoUrlForEsSlug,\n  getRoUrlForDeSlug,\n  getRoUrlForFrSlug,\n  getRoUrlForPtSlug,\n  getRoUrlForItSlug,\n  getRoUrlForNlSlug,\n  getRoUrlForPlSlug,\n  getRoUrlForTrSlug,\n  getRoUrlForSvSlug,\n  getEnUrlForRoSlug,\n  getEsUrlForRoSlug,\n  getDeUrlForRoSlug,\n  getFrUrlForRoSlug,\n  getPtUrlForRoSlug,\n  getItUrlForRoSlug,\n  getNlUrlForRoSlug,\n  getPlUrlForRoSlug,\n  getTrUrlForRoSlug,\n  getSvUrlForRoSlug,\n'
);

// 2. isRo
c = c.replace('const isSv = cleanPath.startsWith("/sv");', 'const isSv = cleanPath.startsWith("/sv");\n  const isRo = cleanPath.startsWith("/ro");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isSv ? "sv" : isTr ? "tr"',
  'document.documentElement.lang = isRo ? "ro" : isSv ? "sv" : isTr ? "tr"'
);
c = c.replace('}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv]);', '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo]);');

// 4. let roUrl
c = c.replace('let svUrl = "/sv";', 'let svUrl = "/sv";\n  let roUrl = "/ro";');

// 5. Romanian routing block
const roBlock = `  if (isRo) {
    roUrl = cleanPath;

    if (cleanPath === "/ro") {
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
    } else if (cleanPath.startsWith("/ro/instrumente/")) {
      const roSlug = cleanPath.replace("/ro/instrumente/", "");
      enUrl = getEnUrlForRoSlug(roSlug);
      esUrl = getEsUrlForRoSlug(roSlug);
      deUrl = getDeUrlForRoSlug(roSlug);
      frUrl = getFrUrlForRoSlug(roSlug);
      ptUrl = getPtUrlForRoSlug(roSlug);
      itUrl = getItUrlForRoSlug(roSlug);
      nlUrl = getNlUrlForRoSlug(roSlug);
      plUrl = getPlUrlForRoSlug(roSlug);
      trUrl = getTrUrlForRoSlug(roSlug);
      svUrl = getSvUrlForRoSlug(roSlug);
    } else if (cleanPath === "/ro/instrumente") {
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
    } else if (cleanPath === "/ro/despre-noi") {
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
    } else if (cleanPath === "/ro/politica-de-confidentialitate") {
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
    } else if (cleanPath === "/ro/termeni-si-conditii") {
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
    } else {
      enUrl = cleanPath.replace(/^\\/ro/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isSv) {', roBlock + 'if (isSv) {');

// 6. Add roUrl to SV block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {', '      trUrl = "/tr";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/sv/verktyg/")) {');
c = c.replace('      trUrl = getTrUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {', '      trUrl = getTrUrlForSvSlug(svSlug);\n      roUrl = getRoUrlForSvSlug(svSlug);\n    } else if (cleanPath === "/sv/verktyg") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/sv/om-oss") {', '      trUrl = "/tr/araclar";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/sv/om-oss") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/sv/integritetspolicy") {', '      trUrl = "/tr/hakkimizda";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/sv/integritetspolicy") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/sv/anvandarvillkor") {', '      trUrl = "/tr/gizlilik";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/sv/anvandarvillkor") {');
c = c.replace('      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      roUrl = `/ro${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isTr) {');

// 7. Add roUrl to TR block
c = c.replace('      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {', '      svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {');
c = c.replace('      svUrl = getSvUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {', '      svUrl = getSvUrlForTrSlug(trSlug);\n      roUrl = getRoUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {');
c = c.replace('      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/tr/hakkimizda") {', '      svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/tr/hakkimizda") {');
c = c.replace('      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/tr/gizlilik") {', '      svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/tr/gizlilik") {');
c = c.replace('      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/tr/kosullar") {', '      svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/tr/kosullar") {');
c = c.replace('      svUrl = "/sv/anvandarvillkor";\n    } else {\n      enUrl = cleanPath.replace(/^\\/tr/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isPl) {', '      svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/tr/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isPl) {');

// 8. Add roUrl to PL block
c = c.replace('      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {', '      svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {');
c = c.replace('      svUrl = getSvUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {', '      svUrl = getSvUrlForPlSlug(plSlug);\n      roUrl = getRoUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {');
c = c.replace('      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/pl/o-nas") {', '      svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/pl/o-nas") {');
c = c.replace('      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/pl/prywatnosc") {', '      svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/pl/prywatnosc") {');
c = c.replace('      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/pl/regulamin") {', '      svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/pl/regulamin") {');
c = c.replace('      svUrl = "/sv/anvandarvillkor";\n    } else {\n      enUrl = cleanPath.replace(/^\\/pl/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isNl) {', '      svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/pl/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isNl) {');

// 9. Add roUrl to NL block
c = c.replace('      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/nl/tools/")) {', '      svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/nl/tools/")) {');
c = c.replace('      svUrl = getSvUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {', '      svUrl = getSvUrlForNlSlug(nlSlug);\n      roUrl = getRoUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {');
c = c.replace('      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/nl/over-ons") {', '      svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/nl/over-ons") {');
c = c.replace('      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/nl/privacy") {', '      svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/nl/privacy") {');
c = c.replace('      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/nl/voorwaarden") {', '      svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/nl/voorwaarden") {');
c = c.replace('      svUrl = "/sv/anvandarvillkor";\n    } else {\n      enUrl = cleanPath.replace(/^\\/nl/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isIt) {', '      svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/nl/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isIt) {');

// 10. Add roUrl to IT, PT, FR, DE, ES, EN blocks using regex replaces
c = c.replace(/svUrl = "\/sv";\n    \} else if \(cleanPath\.startsWith\("\/it\/strumenti\/"\)\) \{/g, 'svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {');
c = c.replace(/svUrl = getSvUrlForItSlug\(itSlug\);\n    \} else if \(cleanPath === "\/it\/strumenti"\) \{/g, 'svUrl = getSvUrlForItSlug(itSlug);\n      roUrl = getRoUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {');
c = c.replace(/svUrl = "\/sv\/verktyg";\n    \} else if \(cleanPath === "\/it\/chi-siamo"\) \{/g, 'svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/it/chi-siamo") {');
c = c.replace(/svUrl = "\/sv\/om-oss";\n    \} else if \(cleanPath === "\/it\/privacy"\) \{/g, 'svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/it/privacy") {');
c = c.replace(/svUrl = "\/sv\/integritetspolicy";\n    \} else if \(cleanPath === "\/it\/termini"\) \{/g, 'svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/it/termini") {');
c = c.replace(/svUrl = "\/sv\/anvandarvillkor";\n    \} else \{\n      enUrl = cleanPath\.replace\(\/\^\\\/it\/, ""\) \|\| "\/";[\s\S]*?svUrl = "\/sv" \+ \(enUrl === "\/" \? "" : enUrl\);\n    \}\n  \} else if \(isPt\) \{/, 'svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/it/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isPt) {');

// PT block
c = c.replace(/svUrl = "\/sv";\n    \} else if \(cleanPath\.startsWith\("\/pt\/ferramentas\/"\)\) \{/g, 'svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace(/svUrl = getSvUrlForPtSlug\(ptSlug\);\n    \} else if \(cleanPath === "\/pt\/ferramentas"\) \{/g, 'svUrl = getSvUrlForPtSlug(ptSlug);\n      roUrl = getRoUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace(/svUrl = "\/sv\/verktyg";\n    \} else if \(cleanPath === "\/pt\/sobre-nos"\) \{/g, 'svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace(/svUrl = "\/sv\/om-oss";\n    \} else if \(cleanPath === "\/pt\/privacidade"\) \{/g, 'svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace(/svUrl = "\/sv\/integritetspolicy";\n    \} else if \(cleanPath === "\/pt\/termos"\) \{/g, 'svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace(/svUrl = "\/sv\/anvandarvillkor";\n    \} else \{\n      enUrl = cleanPath\.replace\(\/\^\\\/pt\/, ""\) \|\| "\/";[\s\S]*?svUrl = "\/sv" \+ \(enUrl === "\/" \? "" : enUrl\);\n    \}\n  \} else if \(isFr\) \{/, 'svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/pt/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isFr) {');

// FR block
c = c.replace(/svUrl = "\/sv";\n    \} else if \(cleanPath\.startsWith\("\/fr\/outils\/"\)\) \{/g, 'svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace(/svUrl = getSvUrlForFrSlug\(frSlug\);\n    \} else if \(cleanPath === "\/fr\/outils"\) \{/g, 'svUrl = getSvUrlForFrSlug(frSlug);\n      roUrl = getRoUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace(/svUrl = "\/sv\/verktyg";\n    \} else if \(cleanPath === "\/fr\/a-propos"\) \{/g, 'svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace(/svUrl = "\/sv\/om-oss";\n    \} else if \(cleanPath === "\/fr\/confidentialite"\) \{/g, 'svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace(/svUrl = "\/sv\/integritetspolicy";\n    \} else if \(cleanPath === "\/fr\/conditions"\) \{/g, 'svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace(/svUrl = "\/sv\/anvandarvillkor";\n    \} else \{\n      enUrl = cleanPath\.replace\(\/\^\\\/fr\/, ""\) \|\| "\/";[\s\S]*?svUrl = "\/sv" \+ \(enUrl === "\/" \? "" : enUrl\);\n    \}\n  \} else if \(isDe\) \{/, 'svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/fr/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isDe) {');

// DE block
c = c.replace(/svUrl = "\/sv";\n    \} else if \(cleanPath\.startsWith\("\/de\/werkzeuge\/"\)\) \{/g, 'svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace(/svUrl = getSvUrlForDeSlug\(deSlug\);\n    \} else if \(cleanPath === "\/de\/werkzeuge"\) \{/g, 'svUrl = getSvUrlForDeSlug(deSlug);\n      roUrl = getRoUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace(/svUrl = "\/sv\/verktyg";\n    \} else if \(cleanPath === "\/de\/ueber-uns"\) \{/g, 'svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace(/svUrl = "\/sv\/om-oss";\n    \} else if \(cleanPath === "\/de\/datenschutz"\) \{/g, 'svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace(/svUrl = "\/sv\/integritetspolicy";\n    \} else if \(cleanPath === "\/de\/nutzungsbedingungen"\) \{/g, 'svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace(/svUrl = "\/sv\/anvandarvillkor";\n    \} else \{\n      enUrl = cleanPath\.replace\(\/\^\\\/de\/, ""\) \|\| "\/";[\s\S]*?svUrl = "\/sv" \+ \(enUrl === "\/" \? "" : enUrl\);\n    \}\n  \} else if \(isEs\) \{/, 'svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/de/, "") || "/";\n      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isEs) {');

// ES block
c = c.replace(/svUrl = "\/sv";\n    \} else if \(cleanPath\.startsWith\("\/es\/herramientas\/"\)\) \{/g, 'svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace(/svUrl = getSvUrlForEsSlug\(esSlug\);\n    \} else if \(cleanPath === "\/es\/herramientas"\) \{/g, 'svUrl = getSvUrlForEsSlug(esSlug);\n      roUrl = getRoUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace(/svUrl = "\/sv\/verktyg";\n    \} else if \(cleanPath === "\/es\/sobre-nosotros"\) \{/g, 'svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace(/svUrl = "\/sv\/om-oss";\n    \} else if \(cleanPath === "\/es\/privacidad"\) \{/g, 'svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace(/svUrl = "\/sv\/integritetspolicy";\n    \} else if \(cleanPath === "\/es\/terminos"\) \{/g, 'svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace(/svUrl = "\/sv\/anvandarvillkor";\n    \} else \{\n      enUrl = cleanPath\.replace\(\/\^\\\/es\/, ""\) \|\| "\/";[\s\S]*?svUrl = "\/sv" \+ \(enUrl === "\/" \? "" : enUrl\);\n    \}\n  \} else \{/, 'svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath.replace(/^\\/es/, "") || "/";\n      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);\n      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);\n      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);\n      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);\n      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);\n      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);\n      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);\n      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);\n      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else {');

// EN block
c = c.replace(/svUrl = "\/sv";\n    \} else if \(cleanPath\.startsWith\("\/tools\/"\)\) \{/g, 'svUrl = "/sv";\n      roUrl = "/ro";\n    } else if (cleanPath.startsWith("/tools/")) {');
c = c.replace(/svUrl = getSvUrlForEnSlug\(enSlug\);\n    \} else if \(cleanPath === "\/tools"\) \{/g, 'svUrl = getSvUrlForEnSlug(enSlug);\n      roUrl = getRoUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace(/svUrl = "\/sv\/verktyg";\n    \} else if \(cleanPath === "\/about"\) \{/g, 'svUrl = "/sv/verktyg";\n      roUrl = "/ro/instrumente";\n    } else if (cleanPath === "/about") {');
c = c.replace(/svUrl = "\/sv\/om-oss";\n    \} else if \(cleanPath === "\/privacy"\) \{/g, 'svUrl = "/sv/om-oss";\n      roUrl = "/ro/despre-noi";\n    } else if (cleanPath === "/privacy") {');
c = c.replace(/svUrl = "\/sv\/integritetspolicy";\n    \} else if \(cleanPath === "\/terms"\) \{/g, 'svUrl = "/sv/integritetspolicy";\n      roUrl = "/ro/politica-de-confidentialitate";\n    } else if (cleanPath === "/terms") {');
c = c.replace(/svUrl = "\/sv\/anvandarvillkor";\n    \} else \{\n      enUrl = cleanPath;\n      esUrl = `\/es\$\{cleanPath\}`;\n      deUrl = `\/de\$\{cleanPath\}`;\n      frUrl = `\/fr\$\{cleanPath\}`;\n      ptUrl = `\/pt\$\{cleanPath\}`;\n      itUrl = `\/it\$\{cleanPath\}`;\n      nlUrl = `\/nl\$\{cleanPath\}`;\n      plUrl = `\/pl\$\{cleanPath\}`;\n      trUrl = `\/tr\$\{cleanPath\}`;\n      svUrl = `\/sv\$\{cleanPath\}`;\n    \}/, 'svUrl = "/sv/anvandarvillkor";\n      roUrl = "/ro/termeni-si-conditii";\n    } else {\n      enUrl = cleanPath;\n      esUrl = `/es${cleanPath}`;\n      deUrl = `/de${cleanPath}`;\n      frUrl = `/fr${cleanPath}`;\n      ptUrl = `/pt${cleanPath}`;\n      itUrl = `/it${cleanPath}`;\n      nlUrl = `/nl${cleanPath}`;\n      plUrl = `/pl${cleanPath}`;\n      trUrl = `/tr${cleanPath}`;\n      svUrl = `/sv${cleanPath}`;\n      roUrl = `/ro${cleanPath}`;\n    }');

// 11. Labels and Hrefs
c = c.replace('const homeHref = isSv ? "/sv"', 'const homeHref = isRo ? "/ro" : isSv ? "/sv"');
c = c.replace('const toolsHref = isSv ? "/sv/verktyg"', 'const toolsHref = isRo ? "/ro/instrumente" : isSv ? "/sv/verktyg"');
c = c.replace('const homeLabel = isSv ? "Hem"', 'const homeLabel = isRo ? "Acasă" : isSv ? "Hem"');
c = c.replace('const toolsLabel = isSv ? "Verktyg"', 'const toolsLabel = isRo ? "Instrumente" : isSv ? "Verktyg"');
c = c.replace('const langLabel = isSv ? "🇸🇪 SV"', 'const langLabel = isRo ? "🇷🇴 RO" : isSv ? "🇸🇪 SV"');

// 12. Dropdown condition for EN
c = c.replace('&& !isSv ?', '&& !isSv && !isRo ?');
c = c.replace('&& !isSv && <span', '&& !isSv && !isRo && <span');

// 13. Dropdown Romanian item
const roDropdown = `                <a
                  href={roUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isRo ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇷🇴</span>
                    <span>Română</span>
                  </span>
                  {isRo && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={svUrl}', roDropdown + '\n                <a\n                  href={svUrl}');

// 14. Mobile Drawer
c = c.replace('isSv ? "Språk / Language" :', 'isRo ? "Limbă / Language" : isSv ? "Språk / Language" :');
c = c.replace('&& !isSv\n', '&& !isSv && !isRo\n');

const roMobile = `                <a
                  href={roUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isRo
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇷🇴</span>
                  <span>RO</span>
                </a>`;

c = c.replace('                <a\n                  href={svUrl}', roMobile + '\n                <a\n                  href={svUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Successfully updated Header.tsx with 11-way language switcher!");
