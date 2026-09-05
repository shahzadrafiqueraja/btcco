const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports
c = c.replace(
  '  getPlUrlForTrSlug,\n',
  '  getPlUrlForTrSlug,\n  getSvUrlForEnSlug,\n  getSvUrlForEsSlug,\n  getSvUrlForDeSlug,\n  getSvUrlForFrSlug,\n  getSvUrlForPtSlug,\n  getSvUrlForItSlug,\n  getSvUrlForNlSlug,\n  getSvUrlForPlSlug,\n  getSvUrlForTrSlug,\n  getEnUrlForSvSlug,\n  getEsUrlForSvSlug,\n  getDeUrlForSvSlug,\n  getFrUrlForSvSlug,\n  getPtUrlForSvSlug,\n  getItUrlForSvSlug,\n  getNlUrlForSvSlug,\n  getPlUrlForSvSlug,\n  getTrUrlForSvSlug,\n'
);

// 2. isSv
c = c.replace('const isTr = cleanPath.startsWith("/tr");', 'const isTr = cleanPath.startsWith("/tr");\n  const isSv = cleanPath.startsWith("/sv");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isTr ? "tr" : isPl ? "pl" : isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";',
  'document.documentElement.lang = isSv ? "sv" : isTr ? "tr" : isPl ? "pl" : isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";'
);
c = c.replace('}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr]);', '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv]);');

// 4. let svUrl
c = c.replace('let trUrl = "/tr";', 'let trUrl = "/tr";\n  let svUrl = "/sv";');

// 5. Swedish routing block
const svBlock = `  if (isSv) {
    svUrl = cleanPath;

    if (cleanPath === "/sv") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
    } else if (cleanPath.startsWith("/sv/verktyg/")) {
      const svSlug = cleanPath.replace("/sv/verktyg/", "");
      enUrl = getEnUrlForSvSlug(svSlug);
      esUrl = getEsUrlForSvSlug(svSlug);
      deUrl = getDeUrlForSvSlug(svSlug);
      frUrl = getFrUrlForSvSlug(svSlug);
      ptUrl = getPtUrlForSvSlug(svSlug);
      itUrl = getItUrlForSvSlug(svSlug);
      nlUrl = getNlUrlForSvSlug(svSlug);
      plUrl = getPlUrlForSvSlug(svSlug);
      trUrl = getTrUrlForSvSlug(svSlug);
    } else if (cleanPath === "/sv/verktyg") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
    } else if (cleanPath === "/sv/om-oss") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
    } else if (cleanPath === "/sv/integritetspolicy") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
    } else if (cleanPath === "/sv/anvandarvillkor") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
    } else {
      enUrl = cleanPath.replace(/^\\/sv/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isTr) {', svBlock + 'if (isTr) {');

// 6. Add svUrl to TR block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {', '      plUrl = "/pl";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/tr/araclar/")) {');
c = c.replace('      plUrl = getPlUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {', '      plUrl = getPlUrlForTrSlug(trSlug);\n      svUrl = getSvUrlForTrSlug(trSlug);\n    } else if (cleanPath === "/tr/araclar") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/tr/hakkimizda") {', '      plUrl = "/pl/narzedzia";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/tr/hakkimizda") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/tr/gizlilik") {', '      plUrl = "/pl/o-nas";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/tr/gizlilik") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/tr/kosullar") {', '      plUrl = "/pl/prywatnosc";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/tr/kosullar") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {', '      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPl) {');

// 7. Add svUrl to PL block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {');
c = c.replace('      trUrl = getTrUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {', '      trUrl = getTrUrlForPlSlug(plSlug);\n      svUrl = getSvUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/pl/o-nas") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/pl/o-nas") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/pl/prywatnosc") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/pl/prywatnosc") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/pl/regulamin") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/pl/regulamin") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {');

// 8. Add svUrl to NL block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/nl/tools/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/nl/tools/")) {');
c = c.replace('      trUrl = getTrUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {', '      trUrl = getTrUrlForNlSlug(nlSlug);\n      svUrl = getSvUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/nl/over-ons") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/nl/over-ons") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/nl/privacy") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/nl/privacy") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/nl/voorwaarden") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/nl/voorwaarden") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {');

// 9. Add svUrl to IT block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {');
c = c.replace('      trUrl = getTrUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {', '      trUrl = getTrUrlForItSlug(itSlug);\n      svUrl = getSvUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/it/chi-siamo") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/it/chi-siamo") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/it/privacy") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/it/privacy") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/it/termini") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/it/termini") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {');

// 10. Add svUrl to PT block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace('      trUrl = getTrUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {', '      trUrl = getTrUrlForPtSlug(ptSlug);\n      svUrl = getSvUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/pt/sobre-nos") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/pt/privacidade") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/pt/termos") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {');

// 11. Add svUrl to FR block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      trUrl = getTrUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      trUrl = getTrUrlForFrSlug(frSlug);\n      svUrl = getSvUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/fr/a-propos") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/fr/confidentialite") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/fr/conditions") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 12. Add svUrl to DE block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      trUrl = getTrUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      trUrl = getTrUrlForDeSlug(deSlug);\n      svUrl = getSvUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/de/ueber-uns") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/de/datenschutz") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 13. Add svUrl to ES block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      trUrl = getTrUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      trUrl = getTrUrlForEsSlug(esSlug);\n      svUrl = getSvUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/es/privacidad") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/es/terminos") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 14. Add svUrl to EN block
c = c.replace('      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/tools/")) {', '      trUrl = "/tr";\n      svUrl = "/sv";\n    } else if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      trUrl = getTrUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      trUrl = getTrUrlForEnSlug(enSlug);\n      svUrl = getSvUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/about") {', '      trUrl = "/tr/araclar";\n      svUrl = "/sv/verktyg";\n    } else if (cleanPath === "/about") {');
c = c.replace('      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/privacy") {', '      trUrl = "/tr/hakkimizda";\n      svUrl = "/sv/om-oss";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/terms") {', '      trUrl = "/tr/gizlilik";\n      svUrl = "/sv/integritetspolicy";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      trUrl = "/tr/kosullar";\n    } else {', '      trUrl = "/tr/kosullar";\n      svUrl = "/sv/anvandarvillkor";\n    } else {');
c = c.replace('      trUrl = `/tr${cleanPath}`;\n    }', '      trUrl = `/tr${cleanPath}`;\n      svUrl = `/sv${cleanPath}`;\n    }');

// 15. Labels and Hrefs
c = c.replace('const homeHref = isTr ? "/tr" : isPl ? "/pl" : isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";', 'const homeHref = isSv ? "/sv" : isTr ? "/tr" : isPl ? "/pl" : isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";');
c = c.replace('const toolsHref = isTr ? "/tr/araclar" : isPl ? "/pl/narzedzia" : isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";', 'const toolsHref = isSv ? "/sv/verktyg" : isTr ? "/tr/araclar" : isPl ? "/pl/narzedzia" : isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";');
c = c.replace('const homeLabel = isTr ? "Ana Sayfa" : isPl ? "Strona główna" : isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";', 'const homeLabel = isSv ? "Hem" : isTr ? "Ana Sayfa" : isPl ? "Strona główna" : isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";');
c = c.replace('const toolsLabel = isTr ? "Araçlar" : isPl ? "Narzędzia" : isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";', 'const toolsLabel = isSv ? "Verktyg" : isTr ? "Araçlar" : isPl ? "Narzędzia" : isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";');
c = c.replace('const langLabel = isTr ? "🇹🇷 TR" : isPl ? "🇵🇱 PL" : isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";', 'const langLabel = isSv ? "🇸🇪 SV" : isTr ? "🇹🇷 TR" : isPl ? "🇵🇱 PL" : isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";');

// 16. Dropdown condition for EN
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr ?', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv ?');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && <span', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv && <span');

// 17. Dropdown Swedish item
const svDropdown = `                <a
                  href={svUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isSv ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇸🇪</span>
                    <span>Svenska</span>
                  </span>
                  {isSv && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={trUrl}', svDropdown + '\n                <a\n                  href={trUrl}');

// 18. Mobile Drawer
c = c.replace('isTr ? "Dil / Language" :', 'isSv ? "Språk / Language" : isTr ? "Dil / Language" :');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr\n', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv\n');

const svMobile = `                <a
                  href={svUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isSv
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇸🇪</span>
                  <span>SV</span>
                </a>`;

c = c.replace('                <a\n                  href={trUrl}', svMobile + '\n                <a\n                  href={trUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Updated Header.tsx with 10-way language switching!");